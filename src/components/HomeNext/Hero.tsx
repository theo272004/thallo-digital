'use client';

import React from 'react';
import ArrowUpRight from '@/components/ui/ArrowUpRight';
import BackgroundGrid from '@/components/Hero/BackgroundGrid';
import { SplitReveal, Magnetic, scrollToEl } from '@/components/motion';

/**
 * The current hero (HomeHero) with the new lede, the new pair of buttons and
 * the row of industries under them. Centred, as the Loom asked.
 *
 * Both buttons are meant for pages that do not exist yet. Until they do, each
 * goes to the section of this page that covers the same thing.
 */
const INDUSTRIES = ['Fintech', 'Healthcare', 'Legal', 'Tech & Software', 'Professional Services'];

const BUTTON =
  'px-6 py-4 sm:px-8 sm:py-[1.1rem] rounded-full text-sm sm:text-base font-bold border transition-all flex items-center gap-2 group';

export default function Hero() {
  const go = (target: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    scrollToEl(target);
  };

  return (
    <section className="relative flex min-h-[100svh] w-full items-center overflow-hidden border-b border-gray-100 bg-white pb-16 pt-28">
      <BackgroundGrid />

      <div className="relative z-10 mx-auto flex w-full max-w-[90rem] flex-col items-center px-6 text-center xl:max-w-[min(90rem,80vw)]">
        <SplitReveal
          as="h1"
          scroll={false}
          fade={false}
          className="mb-8 max-w-[26ch] text-gray-900 text-balance"
          /* A step under the current hero's 4.6rem, and a weight lighter. */
          style={{ fontSize: 'clamp(2.25rem, 4.5vw, 4.15rem)', lineHeight: '1.1', letterSpacing: '-0.03em' }}
          html={
            '<span class="block">Build Authority That Helps</span> ' +
            '<span class="mt-1 block italic text-[#39471D]">The Right Customers Choose You.</span>'
          }
        />

        <p className="mb-10 max-w-[56ch] text-base font-medium leading-relaxed text-gray-500">
          We turn one 60-minute interview a month with your experts into dominant visibility across search, AI
          recommendations, and industry&nbsp;media.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4">
          <Magnetic>
            <a
              href="#free-audit"
              onClick={go('#free-audit')}
              className={`${BUTTON} border-[#39471D] bg-[#39471D] text-white shadow-sm shadow-[#55672E]/10 hover:border-[#55672E] hover:bg-[#55672E]`}
            >
              Get Your Free AI Visibility Report
              <ArrowUpRight className="text-sm transition-transform group-hover:translate-x-0.5" />
            </a>
          </Magnetic>
          <a
            href="#programs"
            onClick={go('#programs')}
            className={`${BUTTON} border-gray-200 bg-white text-gray-800 hover:border-gray-400`}
          >
            Explore Our Programs
            <ArrowUpRight className="text-sm text-gray-500 transition-transform group-hover:translate-x-0.5" />
          </a>
        </div>

        <div className="mt-16 flex flex-wrap items-center justify-center gap-x-5 gap-y-3">
          <p className="text-sm font-medium text-gray-500">Built for companies in</p>
          <ul className="flex flex-wrap justify-center gap-2">
            {INDUSTRIES.map((name) => (
              <li
                key={name}
                className="rounded-full border border-gray-200 bg-white px-3.5 py-1.5 text-sm font-semibold text-gray-800"
              >
                {name}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
