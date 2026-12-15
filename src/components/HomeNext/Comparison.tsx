'use client';

import React from 'react';
import { SplitReveal } from '@/components/motion';
import { BASE } from '@/lib/site';
import Cta from './Cta';

/**
 * Other agencies against Thallo: the playbook's frame (PlaybookContrast) with
 * the new rows. The marks are that section's too, the hollow ring for what is
 * left behind and the white isotipo for what we do, instead of the draft's red
 * cross and bright green tick, which are not in the palette.
 *
 * From lg the rows are shared by both panels, so each pair reads across even
 * when one side wraps and the other does not.
 */
/* \u2060 after a hyphen keeps the two halves on one line. */
const ROWS: [string, string][] = [
  [
    'Generic articles written by AI or junior generalists',
    'Original insights, data, and frameworks drawn from your experts',
  ],
  [
    'Content nobody cites because it adds nothing new',
    'Citable content that AI tools, journalists, and buyers can reference',
  ],
  ['Endless review rounds for your team', 'One structured 60-\u2060minute interview a month'],
  [
    'Press releases that never get picked up',
    'Placements in the third-\u2060party sources buyers and AI tools rely on',
  ],
];

const PANEL =
  'relative isolate flex flex-col overflow-hidden rounded-[1.5rem] border p-7 sm:p-10 transition-transform duration-300 hover:-translate-y-1 lg:row-span-5 lg:grid lg:grid-rows-subgrid lg:gap-0';

export default function Comparison() {
  return (
    <section id="why-thallo" className="border-b border-gray-100 bg-[#F7F8F9] py-24 2xl:py-28">
      <div className="mx-auto max-w-[90rem] px-6 xl:max-w-[min(90rem,80vw)]">
        <div className="mx-auto mb-12 max-w-[60rem] text-center">
          <p className="mb-5 text-xs font-bold uppercase tracking-[0.18em] text-[#55672E]">How Buyers Choose Today</p>
          <SplitReveal
            as="h2"
            className="mb-6 font-sans text-4xl leading-[1.08] tracking-tight text-gray-900 text-balance sm:text-5xl"
            html='Buyers Trust Real Expertise, <span class="italic lg:block text-[#39471D]">and That’s What Gets You Recommended.</span>'
          />
          <p className="mx-auto max-w-[68ch] text-base font-medium leading-relaxed text-gray-500">
            Today, buyers research across search engines, AI tools, and other platforms they already trust. But before
            they reach out, they want to see real expertise from your team, backed by trusted{' '}
            <span className="whitespace-nowrap">third-party sources.</span>
          </p>
        </div>

        <div data-reveal className="grid grid-cols-1 gap-4 lg:grid-cols-2 lg:grid-rows-[repeat(5,auto)] lg:gap-x-5 lg:gap-y-0">
          <div className={`${PANEL} border-gray-200/80 bg-white`}>
            <h3 className="mb-4 text-2xl tracking-tight text-gray-900">Other Agencies</h3>
            {ROWS.map(([before]) => (
              <p
                key={before}
                className="flex items-start gap-3.5 border-b border-gray-200/70 py-4 text-base font-medium leading-relaxed text-gray-500 last:border-0 last:pb-0"
              >
                <span
                  aria-hidden
                  className="mt-[0.25rem] flex h-[1.125rem] w-[1.125rem] shrink-0 items-center justify-center rounded-full border border-gray-300"
                >
                  <span className="block h-[1.5px] w-[0.45rem] rounded-full bg-gray-400" />
                </span>
                <span className="text-balance">{before}</span>
              </p>
            ))}
          </div>

          <div className={`${PANEL} border-transparent bg-[#171A10]`}>
            <img
              src={`${BASE}/notebook-desk.webp`}
              alt=""
              aria-hidden="true"
              loading="lazy"
              decoding="async"
              className="pointer-events-none absolute inset-0 -z-10 h-full w-full select-none object-cover"
            />
            <div
              aria-hidden
              className="absolute inset-0 -z-10"
              style={{
                background:
                  'linear-gradient(to right, rgba(23,26,16,.94) 0%, rgba(23,26,16,.84) 45%, rgba(23,26,16,.66) 100%)',
              }}
            />
            <h3 className="mb-4 text-2xl tracking-tight text-white">Thallo Authority Programs</h3>
            {ROWS.map(([, after]) => (
              <p
                key={after}
                className="flex items-start gap-3.5 border-b border-white/15 py-4 text-base font-medium leading-relaxed text-white last:border-0 last:pb-0"
              >
                <img
                  src={`${BASE}/isotipo.png`}
                  alt=""
                  aria-hidden="true"
                  loading="lazy"
                  decoding="async"
                  className="mt-[0.3rem] block h-4 w-4 shrink-0 select-none object-contain"
                  style={{ filter: 'brightness(0) invert(1)' }}
                />
                <span className="text-balance">{after}</span>
              </p>
            ))}
          </div>
        </div>

        <div className="mt-12 flex justify-center">
          <Cta href="#free-audit">Show Me Where I Stand</Cta>
        </div>
      </div>
    </section>
  );
}
