'use client';

import React from 'react';
import { Check, X } from 'lucide-react';
import { SplitReveal } from '@/components/motion';
import { BASE } from '@/lib/site';
import Cta from './Cta';

/**
 * What hides the expertise against what Thallo does with it: the playbook's frame (PlaybookContrast) with
 * the new rows. A cross and a tick, as in the
 * draft, in a brick red and a pale olive that sit with the palette (16 December:
 * they say it faster than the brand's own marks did).
 *
 * From lg the rows are shared by both panels, so each pair reads across even
 * when one side wraps and the other does not.
 */
const ROWS: [string, string][] = [
  ['Generic content that sounds like everyone else', 'Original insights and perspectives drawn from your experts'],
  [
    'Broad claims without examples or evidence',
    'Focused research and practical examples that give buyers reasons to trust you',
  ],
  [
    'Your experts writing drafts and briefing every piece',
    'Expert interviews turned into finished content, with research, writing and editing taken care of',
  ],
  [
    'Content published without a distribution plan',
    'Search and AI optimization, supported by targeted distribution and outreach',
  ],
];

const PANEL =
  'relative isolate flex flex-col overflow-hidden rounded-[1.5rem] border p-7 sm:p-10 transition-transform duration-300 hover:-translate-y-1 lg:row-span-5 lg:grid lg:grid-rows-subgrid lg:gap-0';

export default function Comparison() {
  return (
    <section id="why-thallo" className="border-b border-gray-100 bg-[#F7F8F9] py-24 2xl:py-28">
      <div className="mx-auto max-w-[90rem] px-6 xl:max-w-[min(90rem,80vw)]">
        <div className="mx-auto mb-12 max-w-[60rem] text-center">
          <SplitReveal
            as="h2"
            className="mb-6 font-sans text-4xl leading-[1.08] tracking-tight text-gray-900 text-balance sm:text-5xl"
            html='Your Expertise Is Your Advantage <span class="lg:block text-[#39471D]">in Search and&nbsp;AI</span>'
          />
          <p className="mx-auto max-w-[68ch] text-base font-medium leading-relaxed text-gray-500">
            When buyers compare providers, they look for clear explanations, relevant examples and evidence they can
            trust. We draw those from your experts, then develop and distribute the content across the channels most
            relevant to your&nbsp;business.
          </p>
        </div>

        <div data-reveal className="grid grid-cols-1 gap-4 lg:grid-cols-2 lg:grid-rows-[repeat(5,auto)] lg:gap-x-5 lg:gap-y-0">
          <div className={`${PANEL} border-gray-200/80 bg-white`}>
            <h3 className="mb-4 text-2xl tracking-tight text-gray-900">What Keeps Your Expertise Hidden</h3>
            {ROWS.map(([before]) => (
              <p
                key={before}
                className="flex items-start gap-3.5 border-b border-gray-200/70 py-4 text-base font-medium leading-relaxed text-gray-500 last:border-0 last:pb-0"
              >
                <X aria-hidden="true" strokeWidth={2.5} className="mt-[0.2rem] h-5 w-5 shrink-0 text-[#B4483A]" />
                <span className="text-balance">{before}</span>
              </p>
            ))}
          </div>

          <div className={`${PANEL} border-transparent bg-[#55672E]`}>
            <img
              src={`${BASE}/notebook-desk-light.webp`}
              alt=""
              aria-hidden="true"
              loading="lazy"
              decoding="async"
              className="pointer-events-none absolute inset-0 -z-10 h-full w-full select-none object-cover"
            />
            {/* Only as much olive as the words need, and less of it where there
                are none: the photograph stays light. */}
            <div
              aria-hidden
              className="absolute inset-0 -z-10"
              style={{
                background:
                  'linear-gradient(to right, rgba(74,90,40,.88) 0%, rgba(74,90,40,.76) 50%, rgba(74,90,40,.42) 100%)',
              }}
            />
            <h3 className="mb-4 text-2xl tracking-tight text-white">What You Get With Thallo</h3>
            {ROWS.map(([, after]) => (
              <p
                key={after}
                className="flex items-start gap-3.5 border-b border-white/20 py-4 text-base font-medium leading-relaxed text-white last:border-0 last:pb-0"
              >
                <Check aria-hidden="true" strokeWidth={2.75} className="mt-[0.2rem] h-5 w-5 shrink-0 text-[#DDE3BC]" />
                <span className="text-balance">{after}</span>
              </p>
            ))}
          </div>
        </div>

        <div className="mt-12 flex justify-center">
          <Cta href="#how-it-works">See How We Work</Cta>
        </div>
      </div>
    </section>
  );
}
