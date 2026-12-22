'use client';

import React from 'react';
import { SplitReveal } from '@/components/motion';
import { BASE } from '@/lib/site';
import Cta from './Cta';
import type { ProgramId } from './ContactForm';

/**
 * The three programs on the plan cards from /services/, taller than they are
 * wide but short enough to be read whole on one screen; then the three together
 * on one olive band.
 *
 * Each button scrolls to the form with its program already chosen.
 */
type Program = { id: ProgramId; title: string; tagline: string; desc: string; items: string[] };

const REPORT_URL = `${BASE}/thallo-ai/scan/`;

const PROGRAMS: Program[] = [
  {
    id: 'seo-aeo',
    title: 'SEO & AEO',
    tagline: 'Get Found When Buyers Search and Ask AI',
    desc: 'For companies that want to appear when buyers search services, compare vendors, or ask AI tools for recommendations.',
    items: [
      'Buyer-Focused SEO & AEO Strategy',
      'High-Intent Authority Pages',
      'Expert-Led Content',
      'Original Research & Industry Insights',
      'Search & AI Content Refreshes',
      'Technical SEO & Conversion Improvements',
      'Targeted Link Building & Citation Outreach',
      'AI Visibility & Competitor Tracking',
    ],
  },
  {
    id: 'expert-voice',
    title: 'Expert Voice',
    tagline: 'Grow Your Experts’ Visibility and Influence',
    desc: 'For companies that want their leaders and experts recognized for their insights. We turn their ideas into content and distribute them.',
    items: [
      'Authority-Focused LinkedIn Profiles',
      'Expert-Led LinkedIn Ghostwriting',
      'LinkedIn Management & Engagement',
      'Short Expert Video Clips',
      'Thought Leadership Articles & Research\u00a0Reports',
      'Targeted Podcast Outreach',
      'Industry Speaking Outreach',
    ],
  },
  {
    id: 'external-signals',
    title: 'External Signals',
    tagline: 'Build Credibility Beyond Your Own Channels',
    desc: 'For companies looking to strengthen their presence in the third-party sources buyers consult and AI tools cite most.',
    items: [
      'Expert Bylines & Commentary',
      'Newsworthy Press Releases',
      'Targeted Industry Media Outreach',
      'Relevant Brand Mentions',
      'Authority-Building Backlinks',
      'Industry Listings & Directories',
      'AI Citation & Brand Mention Tracking',
    ],
  },
];

export default function Programs({ onStart }: { onStart: (id: ProgramId) => void }) {
  return (
    <section id="programs" className="border-b border-gray-100 bg-[#F7F8F9] py-24 2xl:py-28">
      <div id="programs-top" className="scroll-mt-20 mx-auto max-w-[90rem] px-6 xl:max-w-[min(90rem,80vw)]">
        <div className="mx-auto mb-9 max-w-3xl text-center">
          <SplitReveal
            as="h2"
            className="mb-4 font-sans text-4xl leading-[1.05] tracking-tight text-gray-900 text-balance sm:text-5xl"
            html='Our <span class="text-[#39471D]">Authority Programs</span>'
          />
          <p className="mx-auto max-w-[64ch] text-balance text-base font-medium leading-relaxed text-gray-500">
            Choose the program that fits your goals, or turn on all three together with the Authority&nbsp;Engine.
          </p>
        </div>

        {/* From lg the cards share their rows, so titles, lists and buttons
            line up across the three. `data-reveal` is on the wrapper and the
            hover lift on the card inside: on one element GSAP's transform
            would pin the card. */}
        <div className="mx-auto grid max-w-[88rem] grid-cols-1 gap-5 lg:grid-cols-3 lg:grid-rows-[repeat(5,auto)] lg:gap-x-6 lg:gap-y-0">
          {PROGRAMS.map((p) => (
            <div key={p.id} data-reveal className="lg:row-span-5 lg:grid lg:grid-rows-subgrid">
              <article className="lift flex flex-col rounded-3xl border border-gray-200 bg-white p-7 sm:p-8 lg:py-7 shadow-[0_6px_20px_-8px_rgba(23,26,16,0.14)] transition-all duration-300 lg:row-span-5 lg:grid lg:grid-rows-subgrid lg:gap-0">
                <h3 className="mb-1.5 text-2xl tracking-tight text-gray-900">{p.title}</h3>
                <p className="mb-3.5 text-base font-semibold leading-snug tracking-tight text-[#39471D] text-balance!">
                  {p.tagline}
                </p>
                <p className="border-b border-gray-200/70 pb-5 text-base font-medium leading-normal text-gray-500">
                  {p.desc}
                </p>
                <div className="pt-5">
                  <p className="mb-3.5 text-xs font-bold uppercase tracking-[0.12em] text-gray-500">What&rsquo;s Included</p>
                  <ul className="flex flex-col gap-2">
                    {p.items.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-base font-medium leading-snug text-gray-700">
                        <svg
                          viewBox="0 0 24 24"
                          width="15"
                          height="15"
                          fill="none"
                          stroke="#55672E"
                          strokeWidth="2.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          aria-hidden="true"
                          className="mt-1 shrink-0"
                        >
                          <path d="M20 6 9 17l-5-5" />
                        </svg>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
                <Cta href="#contact" onClick={() => onStart(p.id)} className="mt-6 w-full">
                  Start With This Program
                </Cta>
              </article>
            </div>
          ))}
        </div>

        {/* ── The three together ──────────────────────────────────────────
            One band in place of the plain note and the two boxes under it,
            the guarantee and the free report (21 December, "podríamos
            quitarlas"). The report's button opens the free scan, which is what
            runs today. */}
        <div
          data-reveal
          className="mx-auto mt-6 flex max-w-[88rem] flex-col gap-8 rounded-3xl bg-[#39471D] p-7 sm:p-10 lg:mt-8 lg:flex-row lg:items-center lg:justify-between lg:gap-16 lg:px-12"
        >
          <div>
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.12em] text-[#CBD0AC]">
              Looking for full-funnel authority?
            </p>
            <h3 className="mb-3 tracking-tight text-white">Turn on the Authority Engine</h3>
            <p className="max-w-[60ch] text-base font-medium leading-relaxed text-white/85 text-balance">
              All three programs working as one. One hour a month with your experts becomes a month of content,
              distribution and outreach, run by a small team that stays close to&nbsp;you.
            </p>
          </div>
          <div className="flex shrink-0 flex-col gap-3 lg:w-72">
            <Cta href={`${BASE}/services/`} look="white" arrow={false}>
              See how the engine works
            </Cta>
            <Cta href={REPORT_URL} look="ghost" arrow={false}>
              Get your AI visibility snapshot
            </Cta>
          </div>
        </div>
      </div>
    </section>
  );
}
