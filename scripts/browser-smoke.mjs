import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { mkdirSync } from 'node:fs';
import { createServer } from 'node:net';
import { chromium } from 'playwright-core';
import { base as folder, pagePath } from '../site-url.mjs';

/** A port the system reports as free, so other local servers are left alone. */
const port = await new Promise((resolve, reject) => {
  const probe = createServer();
  probe.once('error', reject);
  probe.listen(0, '127.0.0.1', () => {
    const { port: free } = probe.address();
    probe.close(() => resolve(free));
  });
});
const origin = `http://127.0.0.1:${port}`;
const home = `${origin}${folder}/`;

// Run the CLI through node: spawning npm.cmd fails on current Node for Windows.
const server = spawn(
  process.execPath,
  ['node_modules/astro/bin/astro.mjs', 'preview', '--host', '127.0.0.1', '--port', String(port)],
  { stdio: ['ignore', 'pipe', 'pipe'] },
);
let serverOutput = '';
server.stdout.on('data', (chunk) => { serverOutput += chunk; });
server.stderr.on('data', (chunk) => { serverOutput += chunk; });

async function ready() {
  for (let i = 0; i < 120; i++) {
    if (server.exitCode !== null) throw new Error('Preview exited early: ' + serverOutput);
    try {
      const response = await fetch(home, { signal: AbortSignal.timeout(1200) });
      if (response.ok) return;
    } catch {
      // Preview is still starting.
    }
    await new Promise((resolve) => setTimeout(resolve, 250));
  }
  throw new Error('Preview did not become ready: ' + serverOutput);
}

const failures = [];
let browser;

async function open(route, { width, height = 900, reducedMotion = 'reduce' }) {
  const page = await browser.newPage({ viewport: { width, height }, reducedMotion });
  page.on('pageerror', (error) => failures.push(`${route} at ${width}px: ${error.message}`));
  page.on('response', (response) => {
    if (response.url().startsWith(origin) && response.status() >= 400) {
      failures.push(`${route} at ${width}px: HTTP ${response.status()} ${response.url()}`);
    }
  });
  const response = await page.goto(origin + pagePath(route), { waitUntil: 'load' });
  assert.equal(response?.status(), 200, `${route} must respond successfully`);
  return page;
}

async function scrollThrough(page) {
  await page.evaluate(async () => {
    for (let y = 0; y < document.documentElement.scrollHeight; y += innerHeight * 0.6) {
      window.scrollTo({ top: y, behavior: 'instant' });
      await new Promise((resolve) => setTimeout(resolve, 60));
    }
  });
}

async function checkHome(width) {
  const page = await open('/', { width });
  await page.evaluate(() => document.fonts.ready);
  assert.equal(await page.locator('h1').count(), 1, 'homepage needs one H1');
  assert.equal(await page.locator('main > section').count(), 11, 'homepage section count changed');
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
  assert.ok(overflow <= 1, `homepage overflow at ${width}px: ${overflow}px`);

  const credit = page.locator('footer');
  assert.equal(await credit.locator('a[href="https://github.com/PradnyaPrameswara"]').count(), 1);
  assert.equal(await credit.locator('a[href="https://www.linkedin.com/in/pradnyaprameswara/"]').count(), 1);

  if (width === 390) {
    await page.locator('[data-menu-open]').click();
    const menu = page.locator('[data-menu]');
    assert.equal(await menu.isVisible(), true, 'menu should open');
    assert.equal(await menu.evaluate((el) => el.contains(document.activeElement)), true, 'menu should take focus');
    await page.keyboard.press('Escape');
    await menu.waitFor({ state: 'hidden' });
    assert.equal(await page.locator('[data-menu-open]').evaluate((el) => el === document.activeElement), true);
    await page.locator('main a[href*="/faq/can-"]').first().click();
    await page.waitForURL(/\/faq\/.+/);
    assert.equal(await page.locator(`[aria-label="Breadcrumb"] a[href="${pagePath('/faq')}"]`).count(), 1, 'question page needs a way back');
    await page.goto(home);
  }

  if (width === 1440) {
    await page.locator('[data-service="space-planning"]').hover();
    assert.equal(await page.locator('[data-service-photo="space-planning"]').isVisible(), true);
    assert.equal(await page.locator('[data-service-photo="decoration"]').isVisible(), false);
    await page.locator('[data-review-step="1"]').click();
    assert.ok(await page.locator('[data-review-track]').evaluate((el) => el.scrollLeft) > 0, 'reviews should scroll');
  }

  await page.locator('#newsletter-email').scrollIntoViewIfNeeded();
  await page.locator('astro-island:not([ssr])').first().waitFor({ state: 'attached' });
  await page.locator('#newsletter-email').fill('nope');
  await page.getByRole('button', { name: 'Subscribe' }).click();
  assert.equal(await page.locator('#newsletter-email').getAttribute('aria-invalid'), 'true');
  await page.locator('#newsletter-email').fill('name@example.com');
  await page.getByRole('button', { name: 'Subscribe' }).click();
  assert.match(await page.locator('#newsletter-status').innerText(), /not sent or stored/);

  await scrollThrough(page);
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
  await page.screenshot({ path: `artifacts/screenshots/home-${width}.png`, fullPage: true, timeout: 90000 });
  await page.close();
}

/** With motion on, every animated element must end fully visible. */
async function checkMotion() {
  const page = await open('/', { width: 1440, reducedMotion: 'no-preference' });
  await scrollThrough(page);
  await page.waitForTimeout(1500);
  const stuck = await page.evaluate(() =>
    [...document.querySelectorAll('[data-enter], [data-reveal], [data-unveil]')]
      .filter((el) => {
        const style = getComputedStyle(el);
        return style.opacity !== '1' || /[1-9]/.test(style.clipPath.replace('none', ''));
      })
      .map((el) => `${el.tagName} ${el.textContent.trim().slice(0, 40)}`),
  );
  assert.deepEqual(stuck, [], 'animated elements left hidden');

  await page.emulateMedia({ reducedMotion: 'reduce' });
  // The page hears about the change on a later frame. This times out if GSAP never reverts.
  await page.waitForFunction(
    () => [...document.querySelectorAll('[data-drift] img')].every((image) => getComputedStyle(image).transform === 'none'),
    undefined,
    { timeout: 5000 },
  );
  await page.close();
}

async function checkFilter(reducedMotion) {
  const page = await open('/projects', { width: 1280, reducedMotion });
  const cards = page.locator('[data-category]');
  const all = await cards.count();
  await page.locator('[data-filter="Architecture"]').click();
  await page.locator('[data-filter="Interior"]').click();
  await page.waitForTimeout(800);
  const shown = await cards.evaluateAll((els) =>
    els.filter((el) => el.checkVisibility({ opacityProperty: true })).map((el) => el.dataset.category));
  assert.ok(shown.length > 0 && shown.length < all && shown.every((category) => category === 'Interior'), `filter shows ${shown}`);
  assert.equal(await page.locator('[data-filter="Interior"]').getAttribute('aria-pressed'), 'true');
  await page.close();
}

const routes = [
  '/about-us', '/services', '/projects', '/team', '/reviews', '/blog', '/faq', '/contact',
  '/licenses', '/licenses/archivo', '/privacy-policy', '/style-guide',
  '/services/decoration', '/projects/the-garden-initiative', '/team/interior-director', '/reviews/brendan',
  '/blog/innovative-materials-in-architecture',
  '/faq/can-i-cancel-a-project', '/faq/do-you-work-without-prepayment', '/faq/where-to-leave-feedback',
  '/faq/what-to-do-about-technical-problems', '/faq/how-to-contact-technical-support',
  '/faq/what-is-included-in-each-service', '/faq/how-does-a-project-run',
];

async function checkRoute(route, width) {
  const page = await open(route, { width });
  assert.equal(await page.locator('h1').count(), 1, `${route} needs one H1`);
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
  assert.ok(overflow <= 1, `horizontal overflow on ${route} at ${width}px: ${overflow}px`);
  await page.close();
}

try {
  await ready();
  // CHROMIUM_PATH points at an existing browser when Playwright's own is not installed.
  browser = await chromium.launch({ headless: true, executablePath: process.env.CHROMIUM_PATH || undefined });
  mkdirSync('artifacts/screenshots', { recursive: true });

  const robots = await fetch(`${home}robots.txt`);
  assert.equal(robots.status, 200, 'robots.txt must be served');
  assert.equal((await fetch(`${home}no-such-page/`)).status, 404, 'unknown pages must return 404');

  await Promise.all([390, 768, 1440].map(checkHome));
  await Promise.all([checkMotion(), checkFilter('reduce'), checkFilter('no-preference')]);
  for (const width of [390, 768, 1440]) await Promise.all(routes.map((route) => checkRoute(route, width)));

  assert.deepEqual(failures, [], 'browser errors or failed same-origin requests');
  console.log(`Browser smoke passed: 3 home widths, motion, filters and ${routes.length} routes at 3 widths.`);
} finally {
  await browser?.close();
  server.kill();
}
