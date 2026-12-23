/** Shows one category of project cards and lets the rest of the grid slide into place. */
import { gsap } from 'gsap';
import { Flip } from 'gsap/Flip';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

/** Pass no category to show every project. */
export function showCategory(category?: string) {
  const cards = gsap.utils.toArray<HTMLElement>('[data-category]');
  const apply = () =>
    cards.forEach((card) => {
      card.hidden = category !== undefined && card.dataset.category !== category;
    });

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    apply();
    return;
  }

  gsap.registerPlugin(Flip, ScrollTrigger);
  // Finish a running transition so the measured positions are real ones.
  Flip.killFlipsOf(cards, true);
  gsap.killTweensOf(cards);
  gsap.set(cards, { clearProps: 'all' });
  const state = Flip.getState(cards);
  apply();
  Flip.from(state, {
    duration: 0.5,
    ease: 'power3.inOut',
    onEnter: (entering) =>
      gsap.fromTo(entering, { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.4, clearProps: 'all' }),
    onComplete: () => ScrollTrigger.refresh(),
  });
}
