'use client';

import React from 'react';
import ArrowUpRight from '@/components/ui/ArrowUpRight';
import IndustryTicker from '@/components/ui/IndustryTicker';
import BackgroundGrid from '@/components/Hero/BackgroundGrid';
import HeroBranches from './HeroBranches';
import { Magnetic, scrollToEl } from '@/components/motion';

/**
 * The current hero (HomeHero) with the new lede, the new pair of buttons and
 * the industries going by in the site's own ticker, between two
 * branches (HeroBranches). Centred, as the Loom asked.
 *
 * It opens empty and comes in by whole pieces, title first (`hn-enter`, in
 * styles/home-next.css). CSS, so nothing shows and then hides as it hydrates.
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
      <HeroBranches />

      <div className="relative z-10 mx-auto flex w-full max-w-[90rem] flex-col items-center px-6 text-center xl:max-w-[min(90rem,80vw)]">
        <h1
          className="hn-enter mb-8 max-w-[30ch] text-gray-900 text-balance"
          /* Larger than the current hero's 4.6rem on paper: this face is
             narrower, so it takes about the same width. */
          style={{ fontSize: 'clamp(2.75rem, 5.6vw, 5.5rem)', lineHeight: '1.06', letterSpacing: '-0.025em' }}
        >
          <span className="block">Build Authority That Helps</span>{' '}
          <span className="mt-1 block italic text-[#39471D]">The Right Customers Choose You.</span>
        </h1>

        <p className="hn-enter mb-10 max-w-[56ch] text-base font-medium leading-relaxed text-gray-500">
          We turn one 60-minute interview a month with your experts into dominant visibility across search, AI
          recommendations, and industry&nbsp;media.
        </p>

        <div className="hn-enter flex flex-wrap items-center justify-center gap-4">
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

        <div className="hn-enter mt-14 w-full">
          <p className="mb-4 text-sm font-medium text-gray-500">Built for companies in</p>
          <IndustryTicker names={INDUSTRIES} width={640} />
        </div>
      </div>
    </section>
  );
}
