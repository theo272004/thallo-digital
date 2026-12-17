import React from 'react';
import { BASE } from '@/lib/site';
import Cta from './Cta';

/**
 * The free report, as a thin band. A giveaway that runs for a couple of months
 * and then goes, so it stays out of the page's way (16 December).
 *
 * The report's own page does not exist yet. Until it does the button opens the
 * free scan, which is the nearest thing to it that runs today.
 */
const REPORT_URL = `${BASE}/thallo-ai/scan/`;

export default function ReportStripe() {
  return (
    <section id="free-audit" className="bg-[#39471D]">
      <div className="mx-auto flex max-w-[90rem] flex-col items-start gap-6 px-6 py-9 lg:flex-row lg:items-center lg:justify-between lg:gap-12 xl:max-w-[min(90rem,80vw)]">
        <div>
          <p className="mb-2.5 text-xs font-bold uppercase tracking-[0.18em] text-[#CBD0AC]">
            Request Your Free Diagnostic
          </p>
          <h2 className="hn-small mb-2 tracking-tight text-white">See What AI Tells Your Buyers About You</h2>
          <p className="max-w-[78ch] text-base font-medium leading-relaxed text-white/80">
            We test real buying questions across ChatGPT, Perplexity, and Google AI, and show you how often you&rsquo;re
            recommended next to your top&nbsp;competitors.
          </p>
        </div>
        <Cta href={REPORT_URL} look="white" className="shrink-0">
          Get Your Free AI Visibility Report
        </Cta>
      </div>
    </section>
  );
}
