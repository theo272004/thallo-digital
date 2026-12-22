'use client';

import { useRef, type ElementType, type CSSProperties } from 'react';
import { gsap, useGSAP, SplitText, EASE, prefersReducedMotion, whenPassed, paintedOnLoad } from '@/lib/gsap';

type Props = {
  as?: ElementType;
  /** Heading HTML — inline markup (spans/em) is preserved. */
  html: string;
  scroll?: boolean;
  /** Animate opacity too. Leave FALSE for the LCP hero H1 (masked, transform-only). */
  fade?: boolean;
  id?: string;
  className?: string;
  style?: CSSProperties;
};

/**
 * Masked, line-by-line slide-up for headings — the signature reveal.
 * GSAP 3.13 SplitText: built-in line masks, autoSplit re-splitting on font
 * load / resize, aria:'auto' so screen readers & SEO keep intact text.
 *
 * Inside `data-soft-headings` the heading fades in whole instead: the mask shows
 * the letters cut in half on their way up (Cami, 15 December).
 */
export function SplitReveal({ as: Tag = 'h2', html, scroll = true, fade = true, id, className, style }: Props) {
  const ref = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      const el = ref.current!;
      if (prefersReducedMotion()) return; // stays visible
      if (paintedOnLoad(el)) return; // already seen: no split, no re-entrance

      if (el.closest('[data-soft-headings]')) {
        const soft = gsap.from(el, {
          opacity: 0,
          y: 14,
          duration: 0.8,
          ease: 'power2.out',
          clearProps: 'opacity,transform',
          // As it enters, so it is never behind the paragraph under it.
          scrollTrigger: scroll ? { trigger: el, start: 'top 99%', once: true } : undefined,
        });
        return scroll ? whenPassed(el, () => soft.play()) : undefined;
      }

      // autoSplit re-splits on resize and font load and builds a new tween
      // each time; the jump fallback below plays whichever one is current.
      let entrance: gsap.core.Tween | undefined;

      SplitText.create(el, {
        type: 'lines',
        mask: 'lines',
        autoSplit: true,
        aria: 'auto',
        onSplit: (self) => {
          // The masks clip to the line box, which is tighter than the glyphs
          // themselves — an italic serif cap leans past it and gets sliced
          // mid-animation, which is what cut the "A" of "AI recommends" on the
          // home page. A clip margin gives the ink room on every side; it is far
          // smaller than the 110% the line travels, so nothing leaks early.
          (self as unknown as { masks?: HTMLElement[] }).masks?.forEach((m) => {
            m.style.overflowClipMargin = '0.22em';
          });
          entrance = gsap.from(self.lines, {
            yPercent: 110,
            ...(fade ? { opacity: 0 } : {}),
            duration: 1,
            ease: EASE.quint,
            stagger: 0.12,
            scrollTrigger: scroll ? { trigger: el, start: 'top 85%', once: true } : undefined,
            // Once the entrance finishes, revert the split so the resting heading
            // is the original element again. The line masks use overflow:clip
            // sized to the (tight) line-height, which otherwise permanently clips
            // glyph descenders (g, y, p, j). Reverting removes the masks so
            // descenders render fully — across every heading on the page.
            onComplete: () => self.revert(),
          });
          return entrance;
        },
      });

      // A heading a jump skipped would otherwise sit below its own mask —
      // there, but invisible. See `whenPassed`.
      if (scroll) return whenPassed(el, () => entrance?.play());
    },
    { scope: ref }
  );
  return <Tag ref={ref as never} id={id} className={className} style={style} dangerouslySetInnerHTML={{ __html: html }} />;
}
