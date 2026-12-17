'use client';

import React from 'react';
import { ShieldCheck } from 'lucide-react';
import { SplitReveal } from '@/components/motion';
import { BASE } from '@/lib/site';
import Cta from './Cta';
import type { ProgramId } from './ContactForm';

/**
 * The three programs on the plan cards from /services/, taller than they are
 * wide; then the integrated one as plain text, and the guarantee beside the free
 * report.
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
      'Thought Leadership Articles & Research Reports',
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
      <div className="mx-auto max-w-[90rem] px-6 xl:max-w-[min(90rem,80vw)]">
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <SplitReveal
            as="h2"
            className="mb-6 font-sans text-4xl leading-[1.05] tracking-tight text-gray-900 text-balance sm:text-5xl"
            html='Our <span class="text-[#39471D]">Authority Programs</span>'
          />
          <p className="mx-auto max-w-[56ch] text-base font-medium leading-relaxed text-gray-500">
            Choose the program that fits your goals, or bring all three together through The Authority&nbsp;System.
          </p>
        </div>

        {/* From lg the cards share their rows, so titles, lists and buttons
            line up across the three. `data-reveal` is on the wrapper and the
            hover lift on the card inside: on one element GSAP's transform
            would pin the card. */}
        <div className="mx-auto grid max-w-[76rem] grid-cols-1 gap-5 lg:grid-cols-3 lg:grid-rows-[repeat(5,auto)] lg:gap-x-8 lg:gap-y-0">
          {PROGRAMS.map((p) => (
            <div key={p.id} data-reveal className="lg:row-span-5 lg:grid lg:grid-rows-subgrid">
              <article className="lift flex flex-col rounded-3xl border border-gray-200 bg-white p-7 sm:p-9 shadow-[0_6px_20px_-8px_rgba(23,26,16,0.14)] transition-all duration-300 lg:row-span-5 lg:grid lg:grid-rows-subgrid lg:gap-0">
                <h3 className="mb-2 text-2xl tracking-tight text-gray-900">{p.title}</h3>
                <p className="mb-5 text-base font-semibold leading-snug tracking-tight text-[#39471D] text-balance!">
                  {p.tagline}
                </p>
                <p className="border-b border-gray-200/70 pb-7 text-base font-medium leading-relaxed text-gray-500">
                  {p.desc}
                </p>
                <div className="pt-7">
                  <p className="mb-5 text-xs font-bold uppercase tracking-[0.12em] text-gray-500">What&rsquo;s Included</p>
                  <ul className="flex flex-col gap-3.5">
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
                <Cta href="#contact" onClick={() => onStart(p.id)} className="mt-10 w-full">
                  Start With This Program
                </Cta>
              </article>
            </div>
          ))}
        </div>

        {/* ── The three together, and the guarantee ──────────────────────
            Words on the ground, not another card: the section already has
            three (16 December, "too much cards"). */}
        <div data-reveal className="mx-auto mt-16 flex max-w-[60ch] flex-col items-center text-center">
          <p className="mb-7 text-base font-medium leading-relaxed text-gray-600 text-balance">
            <strong className="font-semibold text-gray-900">Looking for full-funnel authority?</strong>{' '}
            Ask about The Authority System, our integrated program that combines SEO&nbsp;&amp;&nbsp;AEO, Expert Voice, and
            External&nbsp;Signals.
          </p>
          <Cta href="#contact" onClick={() => onStart('authority-system')}>
            I&rsquo;m Interested in the Full System
          </Cta>
        </div>

        {/* Two boxes of one size: the guarantee, and the free report, which
            is a giveaway and leaves in a couple of months (then the guarantee
            can have the row). The report's own page does not exist yet, so its
            button opens the free scan, the nearest thing that runs today. */}
        <div data-reveal className="mx-auto mt-16 grid max-w-[76rem] grid-cols-1 gap-5 lg:grid-cols-2 lg:gap-8">
          <div className="flex flex-col items-start rounded-3xl border border-gray-300/80 p-7 sm:p-10">
            <ShieldCheck className="mb-5 h-9 w-9 text-[#39471D]" strokeWidth={1.5} aria-hidden="true" />
            <h3 className="mb-3 tracking-tight text-gray-900">Our 30-Day Walk-Away Guarantee</h3>
            <p className="text-base font-medium leading-relaxed text-gray-500">
              Our programs start with a three-month commitment because authority takes time to build. But if you
              don&rsquo;t feel we&rsquo;ve truly captured your expertise within your first 30 days, you can walk away, no
              questions asked, with no fees for the remaining two months. Either way, you keep everything we&rsquo;ve
              created for&nbsp;you.
            </p>
            {/* The guarantee has no terms of its own yet. Until it does, this
                opens the page that covers cancelling and refunds. */}
            <a
              href={`${BASE}/refund-policy/`}
              className="mt-5 text-sm font-semibold text-[#39471D] underline underline-offset-4 hover:text-[#55672E]"
            >
              View Guarantee Terms
            </a>
          </div>

          <div
            id="free-audit"
            className="flex scroll-mt-28 flex-col items-start rounded-3xl border border-[#39471D] bg-[#39471D] p-7 sm:p-10"
          >
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.18em] text-[#CBD0AC]">
              Request Your Free Diagnostic
            </p>
            <h3 className="mb-3 tracking-tight text-white text-balance">See What AI Tells Your Buyers About You</h3>
            <p className="mb-7 text-base font-medium leading-relaxed text-white/80">
              We test real buying questions across ChatGPT, Perplexity, and Google AI, and show you how often
              you&rsquo;re recommended next to your top&nbsp;competitors.
            </p>
            <Cta href={REPORT_URL} look="white" className="mt-auto w-full px-2! sm:w-auto sm:px-6!">
              Get Your Free AI Visibility Report
            </Cta>
          </div>
        </div>
      </div>
    </section>
  );
}
