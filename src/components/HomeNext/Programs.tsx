'use client';

import React from 'react';
import { ShieldCheck } from 'lucide-react';
import { SplitReveal } from '@/components/motion';
import { BASE } from '@/lib/site';
import Cta from './Cta';
import type { ProgramId } from './ContactForm';

/**
 * The three programs on the plan cards from /services/, the integrated one on
 * that page's olive card with the flower in its corner, and the guarantee.
 *
 * Each button scrolls to the form with its program already chosen.
 */
type Program = { id: ProgramId; title: string; tagline: string; desc: string; items: string[] };

const PROGRAMS: Program[] = [
  {
    id: 'seo-aeo',
    title: 'SEO & AEO',
    tagline: 'Get Found When Buyers Search and Ask AI',
    desc: 'For companies that want to appear when buyers search services, compare vendors, or ask AI tools for recommendations.',
    items: [
      'SEO & AEO Strategy',
      'High-Intent Authority Pages',
      'Blog Articles & Content Refreshes',
      'Technical SEO & Link Building',
      'AI Visibility Tracking',
    ],
  },
  {
    id: 'expert-voice',
    title: 'Expert Voice',
    tagline: 'Grow Your Experts’ Visibility and Influence',
    desc: 'For companies that want their leaders and experts recognized for their insights. We turn their ideas into content and distribute them.',
    items: [
      'LinkedIn Ghostwriting & Management',
      'Social Posts & Short Video Clips',
      'Expert Articles & Deep Essays',
      'Original Research Reports',
      'Podcast & Speaking Opportunities',
    ],
  },
  {
    id: 'external-signals',
    title: 'External Signals',
    tagline: 'Build Credibility Beyond Your Own Channels',
    desc: 'For companies looking to strengthen their presence in the third-party sources buyers consult and AI tools cite most.',
    items: [
      'Bylined Articles & Press Releases',
      'Targeted Media Outreach',
      'Brand Mentions & Link Building',
      'Industry Listings & Directories',
      'AI Citation & Mention Monitoring',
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
            html='Our <span class="italic text-[#39471D]">Authority Programs</span>'
          />
          <p className="mx-auto max-w-[56ch] text-base font-medium leading-relaxed text-gray-500">
            Start with the bottleneck holding your growth back, or combine programs to build authority across every
            channel.
          </p>
        </div>

        {/* From lg the cards share their rows, so titles, lists and buttons
            line up across the three. `data-reveal` is on the wrapper and the
            hover lift on the card inside: on one element GSAP's transform
            would pin the card. */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-3 lg:grid-rows-[repeat(5,auto)] lg:gap-y-0">
          {PROGRAMS.map((p) => (
            <div key={p.id} data-reveal className="lg:row-span-5 lg:grid lg:grid-rows-subgrid">
              <article className="lift flex flex-col rounded-3xl border border-gray-200 bg-white p-8 shadow-[0_6px_20px_-8px_rgba(23,26,16,0.14)] transition-all duration-300 lg:row-span-5 lg:grid lg:grid-rows-subgrid lg:gap-0">
                <h3 className="mb-2 text-2xl tracking-tight text-gray-900">{p.title}</h3>
                <p className="mb-4 text-base font-semibold leading-snug text-[#39471D] text-balance!">{p.tagline}</p>
                <p className="border-b border-gray-200/70 pb-6 text-base font-medium leading-relaxed text-gray-500">
                  {p.desc}
                </p>
                <div className="pt-6">
                  <p className="mb-4 text-xs font-bold uppercase tracking-[0.12em] text-gray-500">What&rsquo;s Included</p>
                  <ul className="flex flex-col gap-3">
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
                <Cta href="#contact" look="outline" onClick={() => onStart(p.id)} className="mt-8 w-full">
                  Start With This Program
                </Cta>
              </article>
            </div>
          ))}
        </div>

        {/* ── The three together ─────────────────────────────────────────── */}
        <div
          data-reveal
          className="relative mt-5 flex flex-col items-start gap-8 overflow-hidden rounded-3xl bg-[#39471D] p-8 sm:p-10 lg:flex-row lg:items-center lg:justify-between lg:gap-16"
        >
          <img
            loading="lazy"
            decoding="async"
            src={`${BASE}/isotipo.png`}
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-40 w-[26rem] rotate-[18deg] select-none opacity-[0.08]"
            style={{ filter: 'brightness(0) invert(1)' }}
          />
          <div className="relative max-w-[62ch]">
            <h3 className="mb-3 text-2xl tracking-tight text-white">Looking for full-funnel authority?</h3>
            <p className="text-base font-medium leading-relaxed text-[#CBD0AC]">
              Ask about <strong className="font-semibold text-white">The Authority Engine</strong>, our integrated
              program that combines SEO&nbsp;&amp;&nbsp;AEO, Expert Voice, and External&nbsp;Signals.
            </p>
          </div>
          <Cta
            href="#contact"
            look="white"
            onClick={() => onStart('authority-engine')}
            className="relative w-full shrink-0 px-3! sm:w-auto sm:px-6!"
          >
            I&rsquo;m Interested in the Full Engine
          </Cta>
        </div>

        {/* ── The guarantee ──────────────────────────────────────────────── */}
        <div data-reveal className="mx-auto mt-16 flex max-w-[46rem] flex-col items-center text-center">
          <span className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-[#39471D] text-white">
            <ShieldCheck className="h-6 w-6" strokeWidth={1.75} aria-hidden="true" />
          </span>
          <h3 className="mb-4 text-2xl tracking-tight text-gray-900">Our 30-Day Walk-Away Guarantee</h3>
          <p className="text-base font-medium leading-relaxed text-gray-500">
            Our programs require a 3-month minimum commitment because authority takes time to build. But if after your
            first 30 days you don&rsquo;t feel we&rsquo;ve truly captured your expertise, you can end the engagement, no
            questions asked. Either way, you keep everything we&nbsp;create.
          </p>
        </div>
      </div>
    </section>
  );
}
