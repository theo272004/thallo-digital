'use client';

import React, { useEffect, useRef } from 'react';

/**
 * The branch from "how it works", growing up from the floor of the hero on
 * either side of the headline.
 *
 * The drawing is HowItWorks's own, turned over so its root is at the foot and
 * its flower at the top. It draws itself once as the page opens, then sways a
 * degree or so on its root, each leaf a little out of step, and leans slightly
 * after the pointer. All of it is CSS (styles/home-next.css, "The hero's
 * branches"), so it plays before the page hydrates; only the lean needs script.
 *
 * From lg up: below that there is no room beside the headline.
 */
export const STEM =
  'M74.39.27c-8.42,46.33-6.81,86.54,2.17,125.7,5.2,22.69,12.87,45.02,22.49,67.99,11.48,27.4,21.16,56.21,26.98,85.35,9.76,48.81-2.9,99.26-19.4,146.23-16.5,46.96-37.71,79.51-41.62,131.95-3.7,49.64,12.1,118.92,35.02,149.58';

/* `at` is when each part starts, in seconds: as the stem goes past it. The
   second was drawn towards the stem (`inward`), so it is played backwards. */
const SHOOTS: { at: number; d: string; inward?: boolean }[] = [
  { at: 0.9, d: 'M76.56,125.97s9.48,11.6,34.08,11.01' },
  { at: 1.45, inward: true, d: 'M89.52,254.75s14.74-32.61,13.7-51.13' },
  { at: 1.6, d: 'M127.32,286.21s11.35,26.8,40.11,47.74' },
  { at: 2.1, d: 'M109.9,415.15s2.93,29.64,7.92,38.84' },
];

/* `joint` is where each one meets the stem: what it opens from and sways on. */
export const LEAVES = [
  { at: 1.15, joint: '111px 137px', d: 'M122.55,146.42c24.25,16.32,43.4,10.61,69.27-.86-.95-4.58-4.43-5.55-7.14-7.81-7.13-5.94-13.43-12.75-21.95-16.7-14.57-6.75-30.05-2.32-42.87,6.71-5.86,4.85-12.64,7.23-19.25,7.24,3.36,1.72,6.71,3.54,10.07,5.61,3.82,1.27,7.73,3.03,11.88,5.82Z' },
  { at: 1.7, joint: '91px 250px', d: 'M92.08,245.41c-6.88,9.51-16.51,15.92-27.74,19.54-27.9,9-41.83,30.25-52.64,58.76,36.22,6.55,64.9-9.73,76.33-44.81l5.83-28.52c.13-.64.28-1.28.42-1.92-.12-2.48-.01-4.9-.39-7.12-.57,1.36-1.16,2.72-1.81,4.07Z' },
  { at: 1.85, joint: '167px 334px', d: 'M204.92,335.83c-4.69-7.65-19.6-7.52-27.32-6.44-5.96.83-11.1.62-15.73-1.9-1.99-.48-3.95-1.07-5.9-1.72,4.03,3.82,7.68,8.7,6.85,14.57-1.88,13.3-2.68,29.05,4.52,30.68,4.93,1.12,8.61-5.35,8.66-14.86,2.45,2.91,5,5.42,7.27,7.18,1.8,1.39,6.85.3,8.35-1.86,4-5.78.77-10.77-3.18-16.8,6.49,2.52,20.21-2.75,16.48-8.84Z' },
  { at: 2.35, joint: '118px 454px', d: 'M112.81,460.49c-2.36,36.82,17.35,59.21,53.61,67.03,3.75-31.9-6.62-54.23-33.97-68.65-8.64-4.55-14.17-11.13-17.17-18.84-1.14,2.67-1.8,5.47-2.19,8.33.11,3.95-.02,7.99-.28,12.13Z' },
  { at: 2.6, joint: '70px 548px', d: 'M62.87,559.11c-.02.17-.05.35-.08.52-1.46,10.26-15.31,15.51-23.35,18.29-28.36,9.81-41.19,31.76-39.25,61.66,25.63-2.28,47.55-18.3,54.61-42.8l7.39-25.62.02.27c1.13-4.1,1.08-8.21.65-12.31Z' },
  { at: 2.9, joint: '95px 703px', d: 'M94.99,701.83c1.06,6.27-.84,14.33,2.68,20.89-14.13,11.85-21.69,32.65-12.66,36.6,6.25,2.73,9.21-5.1,14.42-9.52,1.11,8.79,3.26,15.17,9.28,15.03,6.3-.16,6.79-8.29,7.55-18.28,6.58,6.7,13.53,12.33,18.45,8.5,5.71-4.44,1.86-15.78-7.91-24.39,7.58,1.82,14.52,3.34,20.04-1.53,2.13-1.88,1.84-5.55.45-7.73-4.77-7.45-21.48-9.31-35.02-5.96-2.92-6.04-9.61-9.73-14.2-13.87-.04-.07-.07-.15-.11-.22-1.14-.09-2.28-.23-3.42-.45.16.32.31.64.46.95Z' },
];

const part = (at: number, joint?: string) =>
  ({ '--at': `${at}s`, ...(joint && { transformOrigin: joint }) }) as React.CSSProperties;

function Branch({ className, mirrored = false }: { className: string; mirrored?: boolean }) {
  return (
    <div className={`hb-lean absolute bottom-0 origin-bottom ${className}`}>
      <div className="hb-sway h-full origin-bottom" style={mirrored ? { animationDelay: '-4s' } : undefined}>
        <svg
          viewBox="0 0 205.56 764.83"
          className="block h-full w-auto overflow-visible"
          style={{ transform: mirrored ? 'scale(-1, -1)' : 'scaleY(-1)' }}
        >
          <g fill="none" stroke="#39471D" strokeWidth="3" strokeMiterlimit="10">
            <path className="hb-stem" d={STEM} pathLength={1} />
            {SHOOTS.map(({ at, d, inward }) => (
              <path key={d} className={`hb-shoot ${inward ? 'hb-inward' : ''}`} style={part(at)} d={d} pathLength={1} />
            ))}
          </g>
          {LEAVES.map(({ at, joint, d }) => (
            <g key={d} className="hb-leaf" style={part(at, joint)}>
              <path className="hb-flutter" style={part(at, joint)} d={d} fill="#39471D" />
            </g>
          ))}
        </svg>
      </div>
    </div>
  );
}

export default function HeroBranches() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!window.matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)').matches) return;
    let frame = 0;
    const onMove = (e: PointerEvent) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const x = (e.clientX / window.innerWidth) * 2 - 1;
        ref.current?.style.setProperty('--lean', `${(x * 2).toFixed(2)}deg`);
      });
    };
    const hero = ref.current?.parentElement;
    hero?.addEventListener('pointermove', onMove, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      hero?.removeEventListener('pointermove', onMove);
    };
  }, []);

  return (
    <div ref={ref} aria-hidden="true" className="pointer-events-none absolute inset-0 hidden lg:block">
      <Branch className="left-[4.5vw] h-[54%] xl:h-[min(68%,42rem)]" />
      <Branch mirrored className="right-[4.5vw] h-[44%] xl:h-[min(56%,35rem)]" />
    </div>
  );
}
