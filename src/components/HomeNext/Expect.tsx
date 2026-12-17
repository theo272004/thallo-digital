import React from 'react';
import { SplitReveal } from '@/components/motion';
import Cta from './Cta';
import { LEAVES, STEM } from './HeroBranches';

/**
 * Six outcomes on six cards of white glass: the glass cards of /industries/,
 * on white instead of over a photograph. The title is all each one has to say.
 * Behind them, the shade of the site's own branch, which is what makes the
 * glass read as glass.
 *
 * No icons: they read as generated (17 December). The animated drawings before
 * them took the eye off the words; those are in the history (e0a91cd), for the
 * service pages.
 */
const OUTCOMES = [
  'Recommended by AI Tools',
  'Found for High-\u2060Intent Searches',
  'Leaders Recognized as Experts',
  'Cited by Sources Buyers Trust',
  'Warmer Sales Conversations',
  'Clear Visibility Into Progress',
];

function Shade({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 205.56 764.83" aria-hidden="true" className={`absolute max-w-none overflow-visible ${className}`}>
      <path d={STEM} fill="none" stroke="#39471D" strokeWidth="3" />
      {LEAVES.map(({ d }) => (
        <path key={d} d={d} fill="#39471D" />
      ))}
    </svg>
  );
}

export default function Expect() {
  return (
    <section id="what-to-expect" className="relative isolate overflow-hidden border-b border-gray-100 bg-white">
      <div className="mx-auto max-w-[90rem] px-6 xl:max-w-[min(90rem,80vw)]">
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <SplitReveal
            as="h2"
            className="mb-6 font-sans text-4xl tracking-tight text-gray-900 text-balance sm:text-5xl"
            html='What Can You <span class="text-[#39471D]">Expect?</span>'
          />
          <p className="mx-auto max-w-[56ch] text-base font-medium leading-relaxed text-gray-500">
            When your expertise is visible in the right places, the results show up where your buyers make&nbsp;decisions.
          </p>
        </div>

        <div className="relative">
          <div className="hn-shade pointer-events-none absolute inset-0 -z-10">
            {/* One branch: down the column on phones, along the rows from lg. */}
            <Shade className="left-1/2 top-1/2 h-[104%] -translate-x-1/2 -translate-y-1/2 lg:h-[min(94vw,108rem)] lg:-rotate-90" />
          </div>
          <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
            {OUTCOMES.map((title) => (
              <li
                key={title}
                className="hn-glass flex min-h-[7.5rem] items-center rounded-3xl p-7 sm:min-h-[11rem] sm:p-9"
              >
                <h3 className="hn-large max-w-[12ch] text-balance text-gray-900">{title}</h3>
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
