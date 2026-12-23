import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { extname, join, relative } from 'node:path';
import { base } from '../site-url.mjs';

const sourceExtensions = new Set(['.astro', '.css', '.html', '.js', '.jsx', '.json', '.md', '.ts', '.tsx']);
const buildExtensions = new Set(['.css', '.html', '.js']);
const sourceRules = [
  ['Webflow runtime or hosted assets', /(?:webflow(?:\.js|\.schunk|\.io)|cdn\.prod\.website-files\.com)/i],
  ['Webflow generated markup', /(?:data-w-id|data-wf-|w-richtext-|w-commerce-|w-dyn-|w-node-)/i],
  ['jQuery', /(?:\bjquery\b|\$\s*\(\s*document\s*\))/i],
  ['Webflow class name', /class(?:Name|:list)?=[^>]*["' ](?:w-(?:nav|dropdown|layout|inline|slider|tab|form|button|container|row|col)\b|div-block|collection-item|text-block-\d)/i],
  ['Radix UI or Base UI', /@(?:radix-ui|base-ui)\//i],
  ['placeholder text', /\blorem\b|\bipsum\b/i],
  ['React effects', /\b(?:useEffect|useLayoutEffect)\b/],
];

// React itself may export useEffect in its vendor bundle even when application code never calls it.
// Scan effects in source only. The built output still must contain no Webflow, Radix, Base UI or placeholder text.
const buildRules = sourceRules.filter(([label]) => label !== 'React effects' && label !== 'jQuery');

let failed = false;
function scan(dir, extensions, rules) {
  if (!existsSync(dir)) {
    console.error(`Missing directory: ${dir}`);
    failed = true;
    return;
  }
  for (const item of readdirSync(dir, { withFileTypes: true })) {
    const path = join(dir, item.name);
    if (item.isDirectory()) {
      scan(path, extensions, rules);
      continue;
    }
    if (!item.isFile() || !extensions.has(extname(item.name))) continue;
    const content = readFileSync(path, 'utf8');
    for (const [label, pattern] of rules) {
      if (!pattern.test(content)) continue;
      console.error(`${relative(process.cwd(), path)}: prohibited ${label}`);
      failed = true;
    }
  }
}

/** The only other websites this site links to: the developer credit in the footer. */
const allowedExternal = new Set([
  'https://github.com/PradnyaPrameswara',
  'https://www.linkedin.com/in/pradnyaprameswara/',
]);

function pages(dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap((item) => {
    const path = join(dir, item.name);
    if (item.isDirectory()) return pages(path);
    return item.name.endsWith('.html') ? [path] : [];
  });
}

/** Every link in the built site must reach a built page, file or anchor, or an allowed website. */
function checkLinks(dir) {
  const report = (page, href, reason) => {
    console.error(`${relative(dir, page)}: ${href} ${reason}`);
    failed = true;
  };
  const linked = new Set();
  const html = new Map(pages(dir).map((path) => [path, readFileSync(path, 'utf8')]));
  for (const [page, content] of html) {
    for (const [, href] of content.matchAll(/<a\b[^>]*?\shref="([^"]*)"/g)) {
      if (/^(?:mailto|tel):./.test(href) || allowedExternal.has(href)) continue;
      if (!href.startsWith('#') && !href.startsWith(`${base}/`)) {
        report(page, href, base ? `is outside ${base}/` : 'leaves the site');
        continue;
      }
      const [path, anchor] = href.split('#');
      const target = path ? join(dir, decodeURIComponent(path.slice(base.length)), 'index.html') : page;
      if (!html.has(target)) report(page, href, 'has no page');
      else if (path && !path.endsWith('/')) report(page, href, 'needs a trailing slash');
      else if (anchor && !html.get(target).includes(`id="${anchor}"`)) report(page, href, 'has no such anchor');
      if (target !== page) linked.add(target);
    }
    for (const [, url] of content.matchAll(/(?:\ssrc|<link\b[^>]*?\shref|component-url|renderer-url)="(\/[^"]*)"/g)) {
      if (!url.startsWith(`${base}/`) || !existsSync(join(dir, decodeURIComponent(url.slice(base.length))))) {
        report(page, url, 'is not a built file');
      }
    }
  }
  const unlisted = ['index.html', '404.html', join('style-guide', 'index.html')].map((path) => join(dir, path));
  for (const page of html.keys()) {
    if (!linked.has(page) && !unlisted.includes(page)) report(page, 'page', 'is not linked from anywhere');
  }
}

scan('src', sourceExtensions, sourceRules);
if (process.argv.includes('--dist')) {
  scan('dist', buildExtensions, buildRules);
  if (existsSync('dist')) checkLinks('dist');
}
if (failed) process.exit(1);
console.log(process.argv.includes('--dist')
  ? 'Source and built output guards passed.'
  : 'Source guard passed.');
