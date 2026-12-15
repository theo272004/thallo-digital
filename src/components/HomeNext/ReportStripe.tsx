'use client';

import React from 'react';
import { SplitReveal } from '@/components/motion';
import { BASE } from '@/lib/site';
import Cta from './Cta';

/**
 * PROVISIONAL. The report's own page does not exist yet; until it does the
 * button goes to the free scan, the closest thing the site has. Change this
 * one line when the page is up.
 */
const REPORT_URL = `${BASE}/thallo-ai/scan/`;

/** The free report, on the photograph the scan has always had. */
export default function ReportStripe() {
  return (
    <section id="free-audit" className="relative isolate overflow-hidden border-b border-gray-100 bg-[#171A10]">
      <img
        loading="lazy"
        decoding="async"
        src={`${BASE}/scanner-bg.webp`}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-20 h-full w-full select-none object-cover"
      />
      <div
        aria-hidden
        className="absolute inset-0 -z-10"
        style={{
          background: 'linear-gradient(to right, rgba(23,26,16,.92) 0%, rgba(23,26,16,.72) 50%, rgba(23,26,16,.45) 100%)',
        }}
      />
      {/* Everything on the left, so the stone flower and the vase stay clear. */}
      <div className="mx-auto max-w-[90rem] px-6 py-24 xl:max-w-[min(90rem,80vw)]">
        <div>
          <p className="mb-5 text-xs font-bold uppercase tracking-[0.18em] text-[#CBD0AC]">
            Request Your Free Diagnostic
          </p>
          <SplitReveal
            as="h2"
            className="mb-6 max-w-[22ch] font-sans text-4xl leading-[1.05] tracking-tight text-white text-balance sm:text-5xl"
            html='See What AI Tells Your Buyers <span class="italic text-[#CBD0AC]">About&nbsp;You</span>'
          />
          <p className="mb-10 max-w-[58ch] text-base font-medium leading-relaxed text-white/75">
            We test real buying questions across ChatGPT, Perplexity, and Google AI, and show you how often you&rsquo;re
            recommended next to your top&nbsp;competitors.
          </p>
          <Cta href={REPORT_URL} look="white">
            Get Your Free AI Visibility Report
          </Cta>
        </div>
      </div>
    </section>
  );
}
