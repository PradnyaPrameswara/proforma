/**
 * All scroll and entrance motion for the site.
 *
 * Everything is created inside one gsap.matchMedia() context, so GSAP reverts
 * every tween, inline style and ScrollTrigger by itself when the visitor turns
 * on reduced motion. Markup opts in with data attributes and is complete
 * without this file:
 *
 *   data-enter="plane|photo|text"  entrance of the first screen
 *   data-reveal                    rises into place once when scrolled to
 *   data-unveil                    image wipes open once when scrolled to
 *   data-drift                     image drifts slowly inside its frame
 */
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const find = (selector: string) => gsap.utils.toArray<HTMLElement>(selector);
/** Content already on screen at load must not disappear and come back. */
const belowFold = (element: HTMLElement) => element.getBoundingClientRect().top > window.innerHeight * 0.9;

function playEntrance() {
  const planes = find('[data-enter="plane"]');
  const photos = find('[data-enter="photo"]');
  const text = find('[data-enter="text"]');
  const all = [...planes, ...photos, ...text];
  if (all.length === 0) return;

  // Lift the CSS gate first, so the tweens below read the finished state as their end.
  gsap.set(all, { opacity: 1, animation: 'none' });
  const timeline = gsap.timeline({ defaults: { duration: 0.9, ease: 'expo.out' } });
  if (photos.length) {
    timeline.from(photos, { clipPath: 'inset(100% 0% 0% 0%)', duration: 1.1 }, 0);
    timeline.from(photos.flatMap((photo) => [...photo.querySelectorAll('img')]), { scale: 1.2, duration: 1.5 }, 0);
  }
  if (planes.length) timeline.from(planes, { clipPath: 'inset(0% 100% 0% 0%)', stagger: 0.12 }, 0.1);
  if (text.length) timeline.from(text, { y: 36, opacity: 0, duration: 0.7, stagger: 0.07 }, 0.4);
}

function revealOnScroll() {
  const items = find('[data-reveal]').filter(belowFold);
  gsap.set(items, { y: 32, opacity: 0 });
  ScrollTrigger.batch(items, {
    start: 'top 88%',
    once: true,
    onEnter: (batch) => gsap.to(batch, { y: 0, opacity: 1, duration: 0.7, ease: 'power3.out', stagger: 0.08 }),
  });
}

function unveilImages() {
  find('[data-unveil]')
    .filter(belowFold)
    .forEach((frame) => {
      const image = frame.querySelector('img');
      const timeline = gsap.timeline({
        defaults: { duration: 1, ease: 'expo.out' },
        scrollTrigger: { trigger: frame, start: 'top 85%', once: true },
      });
      timeline.from(frame, { clipPath: 'inset(0% 0% 100% 0%)' });
      if (image) timeline.from(image, { scale: 1.15, duration: 1.3, clearProps: 'scale' }, 0);
    });
}

function driftImages() {
  find('[data-drift]').forEach((frame) => {
    const image = frame.querySelector('img');
    if (!image) return;
    gsap.fromTo(
      image,
      { yPercent: -6, scale: 1.14 },
      {
        yPercent: 6,
        ease: 'none',
        scrollTrigger: { trigger: frame, start: 'top bottom', end: 'bottom top', scrub: true },
      },
    );
  });
}

gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
  playEntrance();
  revealOnScroll();
  unveilImages();
  driftImages();
});

// The web font changes line breaks, which moves every trigger position.
void document.fonts.ready.then(() => ScrollTrigger.refresh());
