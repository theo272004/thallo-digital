'use client';

import React, { useEffect, useRef } from 'react';
import { SplitReveal } from '@/components/motion';
import Cta from './Cta';

/**
 * Six outcomes, each at the end of a leaf. The titles are the message, so they
 * are the large thing here and are there from the start; the branch grows up
 * between them once, as the section arrives, and then barely sways.
 *
 * Until 16 December each had an animated drawing in a card, and the drawings
 * were all anyone saw. They are in the history (e0a91cd), meant for the service
 * pages.
 */
const OUTCOMES = [
  'Recommended by AI Tools',
  'Found for High-Intent Searches',
  'Leaders Recognized as Experts',
  'Cited by Sources Buyers Trust',
  'Warmer Sales Conversations',
  'Clear Visibility Into Progress',
];

/* The branch's own leaf, from HowItWorks, moved so that it opens from 0,0. */
const LEAF =
  'M11.55,9.42c24.25,16.32,43.4,10.61,69.27-.86-.95-4.58-4.43-5.55-7.14-7.81-7.13-5.94-13.43-12.75-21.95-16.7-14.57-6.75-30.05-2.32-42.87,6.71-5.86,4.85-12.64,7.23-19.25,7.24,3.36,1.72,6.71,3.54,10.07,5.61,3.82,1.27,7.73,3.03,11.88,5.82Z';
/* And its last flower, the same way. */
const FLOWER =
  'M-.01-1.17c1.06,6.27-.84,14.33,2.68,20.89-14.13,11.85-21.69,32.65-12.66,36.6,6.25,2.73,9.21-5.1,14.42-9.52,1.11,8.79,3.26,15.17,9.28,15.03,6.3-.16,6.79-8.29,7.55-18.28,6.58,6.7,13.53,12.33,18.45,8.5,5.71-4.44,1.86-15.78-7.91-24.39,7.58,1.82,14.52,3.34,20.04-1.53,2.13-1.88,1.84-5.55.45-7.73-4.77-7.45-21.48-9.31-35.02-5.96-2.92-6.04-9.61-9.73-14.2-13.87-.04-.07-.07-.15-.11-.22-1.14-.09-2.28-.23-3.42-.45.16.32.31.64.46.95Z';

/* Rows are 72 apart on a drawing 480 tall, one title to a row, sides taking
   turns. `x` is where the stem is at that height. */
const ROWS = OUTCOMES.map((title, i) => ({ title, left: i % 2 === 0, y: 72 + i * 72, x: [104, 97, 94, 99, 105, 102][i] }));
const HEIGHT = 480;

const part = (at: number) => ({ '--at': `${at}s` }) as React.CSSProperties;

export default function Expect() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        el.setAttribute('data-seen', '');
        io.disconnect();
      },
      { rootMargin: '0px 0px -20% 0px' }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section id="what-to-expect" className="overflow-hidden border-b border-gray-100 bg-white">
      <div className="mx-auto max-w-[90rem] px-6 xl:max-w-[min(90rem,80vw)]">
        <div className="mx-auto mb-10 max-w-3xl text-center">
          <SplitReveal
            as="h2"
            className="mb-6 font-sans text-4xl tracking-tight text-gray-900 text-balance sm:text-5xl"
            html='What Can You <span class="text-[#39471D]">Expect?</span>'
          />
          <p className="mx-auto max-w-[56ch] text-base font-medium leading-relaxed text-gray-500">
            When your expertise is visible in the right places, the results show up where your buyers make&nbsp;decisions.
          </p>
        </div>

        <div ref={ref} className="hx relative mx-auto lg:h-[30rem]">
          <svg
            viewBox={`0 0 200 ${HEIGHT}`}
            aria-hidden="true"
            className="absolute left-1/2 top-0 hidden h-full -translate-x-1/2 overflow-visible lg:block"
          >
            <path
              className="hb-stem"
              pathLength={1}
              d="M98,480 C108,440 108,400 103,356 S92,262 95,210 S110,120 103,62 S98,34 100,24"
              fill="none"
              stroke="#39471D"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            <g className="hb-leaf" style={{ ...part(2.5), transformOrigin: '100px 26px' }}>
              <path d={FLOWER} transform="translate(100 26) rotate(200) scale(.8)" fill="#39471D" />
            </g>
            {ROWS.map(({ title, left, x, y }) => (
              <g key={title} className="hb-leaf" style={{ ...part(0.5 + (1 - y / HEIGHT) * 2), transformOrigin: `${x}px ${y + 14}px` }}>
                <g transform={`translate(${x} ${y + 14}) scale(${left ? -1 : 1} 1) rotate(-14)`}>
                  <path d={LEAF} fill="#39471D" />
                </g>
              </g>
            ))}
          </svg>

          <ul className="flex flex-col gap-5 lg:block">
            {ROWS.map(({ title, left, y }) => (
              <li
                key={title}
                style={{ '--y': `${(y / HEIGHT) * 100}%` } as React.CSSProperties}
                className={`flex items-center gap-4 lg:absolute lg:top-[var(--y)] lg:w-[calc(50%-7rem)] lg:-translate-y-1/2 ${
                  left ? 'lg:left-0 lg:justify-end lg:text-right' : 'lg:right-0'
                }`}
              >
                <svg viewBox="-8 -18 92 40" aria-hidden="true" className="w-11 shrink-0 lg:hidden">
                  <path d={LEAF} fill="#39471D" />
                </svg>
                <h3 className="hn-large tracking-tight text-gray-900 text-balance">{title}</h3>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-12 flex justify-center">
          <Cta href="#contact">I Want These Results</Cta>
        </div>
      </div>
    </section>
  );
}
