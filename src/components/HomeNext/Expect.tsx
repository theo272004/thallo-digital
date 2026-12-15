'use client';

import React from 'react';
import { ChartLine, Handshake, MessageSquareQuote, Mic, Search, Sparkles, type LucideIcon } from 'lucide-react';
import { SplitReveal } from '@/components/motion';
import Cta from './Cta';

/** Six outcomes on the icon cards of the Show Buyers deck (ShowBuyersPanel). */
const OUTCOMES: { title: string; nowrap?: string; Icon: LucideIcon }[] = [
  { title: 'Recommended by AI Tools', Icon: Sparkles },
  { title: 'Found for High-Intent Searches', nowrap: 'High-Intent', Icon: Search },
  { title: 'Leaders Recognized as Experts', Icon: Mic },
  { title: 'Cited by Sources Buyers Trust', Icon: MessageSquareQuote },
  { title: 'Warmer Sales Conversations', Icon: Handshake },
  { title: 'Clear Visibility Into Progress', Icon: ChartLine },
];

export default function Expect() {
  return (
    <section id="what-to-expect" className="border-b border-gray-100 bg-white py-24 2xl:py-28">
      <div className="mx-auto max-w-[90rem] px-6 xl:max-w-[min(90rem,80vw)]">
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <SplitReveal
            as="h2"
            className="mb-6 font-sans text-4xl leading-[1.05] tracking-tight text-gray-900 text-balance sm:text-5xl"
            html='What Can You <span class="italic text-[#39471D]">Expect?</span>'
          />
          <p className="mx-auto max-w-[56ch] text-base font-medium leading-relaxed text-gray-500">
            When your expertise is visible in the right places, the results show up where your buyers make&nbsp;decisions.
          </p>
        </div>

        <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
          {OUTCOMES.map(({ title, nowrap, Icon }) => (
            <li
              key={title}
              data-reveal
              className="flex min-h-[7rem] items-center gap-4 rounded-2xl border border-gray-200 bg-white px-6 py-5 shadow-[0_6px_20px_-8px_rgba(23,26,16,0.14)]"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#39471D] text-white">
                <Icon className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
              </span>
              <h3 className="text-lg leading-snug tracking-tight text-gray-900 text-balance">
                {/* A phrase that must not break at its hyphen. */}
                {nowrap ? (
                  <>
                    {title.split(nowrap)[0]}
                    <span className="whitespace-nowrap">{nowrap}</span>
                    {title.split(nowrap)[1]}
                  </>
                ) : (
                  title
                )}
              </h3>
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
