import React from 'react';
import { SplitReveal } from '@/components/motion';
import Cta from './Cta';

/**
 * Six outcomes on six plain white cards. The title is all each one has to say,
 * and nothing sits behind it.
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

export default function Expect() {
  return (
    <section id="what-to-expect" className="border-b border-gray-100 bg-white">
      <div className="mx-auto max-w-[90rem] px-6 xl:max-w-[min(90rem,80vw)]">
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <SplitReveal
            as="h2"
            className="mb-6 font-sans text-4xl tracking-tight text-gray-900 text-balance sm:text-5xl"
            html='What Can You <span class="text-[#39471D]">Expect?</span>'
          />
          <p className="mx-auto max-w-[56ch] text-base font-medium leading-relaxed text-gray-500">
            When your expertise is visible in the right places, the results show up where your buyers
            make&nbsp;decisions.
          </p>
        </div>

        <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
          {OUTCOMES.map((title) => (
            <li
              key={title}
              className="lift flex min-h-[7.5rem] items-center rounded-3xl border border-gray-200 bg-white p-7 shadow-[0_6px_20px_-8px_rgba(23,26,16,0.14)] transition-all duration-300 sm:min-h-[11rem] sm:p-9"
            >
              <h3 className="hn-large max-w-[12ch] text-balance text-gray-900">{title}</h3>
            </li>
          ))}
        </ul>

        <div className="mt-12 flex justify-center">
          <Cta href="#contact">I Want These Results</Cta>
        </div>
      </div>
    </section>
  );
}
