'use client';

import { gsap, useGSAP, ScrollTrigger, EASE, DUR, STAGGER, prefersReducedMotion, paintedOnLoad } from '@/lib/gsap';

/**
 * Batches every [data-reveal] element on the page into a staggered fade+rise,
 * once, as it enters the viewport. Call once from the page root; pass a `dep`
 * (e.g. the current view) so it re-runs and re-scans when the view swaps.
 * `data-reveal="fade"` fades in place, without the rise.
 * Reduced-motion → everything shown instantly.
 */
export function useRevealBatch(dep?: unknown) {
  useGSAP(
    () => {
      const all = gsap.utils.toArray<HTMLElement>('[data-reveal]');
      if (!all.length) return;

      if (prefersReducedMotion()) {
        gsap.set(all, { autoAlpha: 1, y: 0 });
        return;
      }

      // What the visitor is already looking at stays put (see paintedOnLoad).
      const items = all.filter((el) => !paintedOnLoad(el));
      if (!items.length) return;

      // Pre-hide so items don't flash before their batch fires.
      gsap.set(items, { autoAlpha: 0, y: (_, el: HTMLElement) => (el.dataset.reveal === 'fade' ? 0 : 26) });

      ScrollTrigger.batch(items, {
        start: 'top 88%',
        once: true,
        onEnter: (els) =>
          gsap.to(els, {
            autoAlpha: 1,
            y: 0,
            duration: DUR.reveal,
            ease: EASE.out,
            stagger: STAGGER,
            overwrite: true,
          }),
      });

      // A jump past an item skips its batch (see `whenPassed`). When the
      // scroll comes to rest, anything still hidden that is no longer below
      // the fold is shown — quickly, since the reader is already there.
      const sweep = () => {
        const missed = items.filter(
          (el) => el.style.visibility === 'hidden' && el.getBoundingClientRect().top < window.innerHeight
        );
        if (missed.length) gsap.to(missed, { autoAlpha: 1, y: 0, duration: 0.4, ease: EASE.out, overwrite: true });
      };
      ScrollTrigger.addEventListener('scrollEnd', sweep);

      // Recalculate after fonts settle.
      document.fonts?.ready.then(() => ScrollTrigger.refresh());

      return () => ScrollTrigger.removeEventListener('scrollEnd', sweep);
    },
    { dependencies: [dep], revertOnUpdate: true }
  );
}
