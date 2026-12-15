'use client';

import React from 'react';
import ArrowUpRight from '@/components/ui/ArrowUpRight';
import PlanEnquiryForm from '@/components/PlanEnquiryForm';
import { BASE } from '@/lib/site';

/**
 * The closing photograph panel, with the enquiry form inside it.
 *
 * Every page used to end on the same photograph and then send you somewhere
 * else to write to us. The form belongs in the panel that does the asking, and
 * since that panel is the last thing on five different pages, it is one
 * component rather than five copies that drift apart.
 *
 * The panel keeps its original generosity — px-20 py-28 at desktop, a 6xl
 * heading. Squeezing those to make room for the form is what made the form
 * look cramped: the fix is a taller panel, not a smaller headline.
 */

/**
 * The plans a visitor can ask about from anywhere on the site.
 *
 * These three strings have to be the three titles on /services/, verbatim: the
 * enquiry arrives naming a plan, and a plan named here that is priced nowhere
 * is a lead nobody can quote. The third was "Flagship Projects", which
 * /services/ has always called "Standalone Projects".
 */
export const ENQUIRY_PLANS = [
  'AI Visibility Audit',
  'The Authority Engine',
  'Standalone Projects',
];

type Props = {
  id?: string;
  image?: string;
  /** Plain heading; accepts JSX so a page can force its own line breaks. */
  heading?: React.ReactNode;
  /** For a heading that carries emphasis or its own reveal animation. */
  headingSlot?: React.ReactNode;
  copy: React.ReactNode;
  plans?: string[];
  /** Anything already selected elsewhere on the page, pre-ticked in the form. */
  activePlans?: string[];
  /** For photographs whose left side is lit, where white type needs holding down. */
  scrim?: boolean;
  /** Small label over the heading. */
  eyebrow?: string;
  /** Numbered steps under the copy — what happens after the form is sent. */
  steps?: string[];
  /** A line under everything else on the left; replaces nothing. */
  footnote?: React.ReactNode;
  /** The two navigating buttons. Off where the copy already offers the way out. */
  actions?: boolean;
  formVariant?: 'enquiry' | 'conversation';
  /** A form of the page's own, in place of the shared one. */
  form?: React.ReactNode;
};

export default function AuditCTA({
  id = 'enquiry',
  image = `${BASE}/cta-bg.webp`,
  heading,
  headingSlot,
  copy,
  plans = ENQUIRY_PLANS,
  activePlans,
  scrim = false,
  eyebrow,
  steps,
  footnote,
  actions = true,
  formVariant = 'enquiry',
  form,
}: Props) {
  return (
    <section className="bg-white py-20 2xl:py-24 border-b border-gray-100" id={id}>
      <div className="max-w-[90rem] xl:max-w-[min(90rem,80vw)] mx-auto px-6 w-full">
        {/* The form sets this panel's height now, so the padding only has to
            frame it. At py-28 — right for the text-only panel this used to be —
            it added 112px of dead ground above and below a card that was
            already tall. Sides stay generous; the top and bottom do not. */}
        <div className="relative overflow-hidden rounded-[1.75rem] px-8 py-10 sm:px-12 sm:py-12 lg:px-16 lg:py-14">
          <img loading="lazy" decoding="async"
            src={image}
            alt=""
            aria-hidden="true"
            className="absolute inset-0 w-full h-full object-cover pointer-events-none select-none"
            style={{ zIndex: 0 }}
          />

          {scrim && (
            <div
              aria-hidden="true"
              className="absolute inset-0 z-[1] bg-gradient-to-r from-[#171A10]/55 via-[#171A10]/20 to-transparent"
            />
          )}

          {/* The form sits in the empty half of the photograph. Every one of
              these shots was composed with its subject to one side, which is
              the room this uses. */}
          {/* 520px rather than 460: at the narrower width the consent sentence
              wrapped to a third line carrying a single word. */}
          <div className="relative z-[2] grid grid-cols-1 items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,520px)] lg:gap-14">
            <div>
              {eyebrow && (
                <p className="mb-5 text-xs font-bold uppercase tracking-[0.18em] text-[#CBD0AC]">{eyebrow}</p>
              )}
              {headingSlot ?? (
                <h2 className="text-4xl sm:text-5xl font-bold tracking-tight text-white leading-[1.05] mb-8 font-sans">
                  {heading}
                </h2>
              )}
              {/* The site's body size (text-base), medium, relaxed, the same as
                  the FAQ answers. The panel's body copy, its steps and its
                  footnote all share it: Cami, 5 October, one size, and on 2
                  November that size unified with every other paragraph
                  (it was 15.5px). */}
              <p className="text-[#CBD0AC] font-medium text-base leading-relaxed max-w-[44ch]">
                {copy}
              </p>

              {/* These two navigate; the form beside them submits. Keeping them
                  here is what lets the form's own button say "Send message"
                  rather than borrowing this one's label. */}
              {steps && (
                <ol className="mt-8 flex flex-col gap-3.5">
                  {steps.map((step, i) => (
                    /* The number fills white under the cursor, the way the
                       other hover states on the site answer (Cami, 5 October). */
                    <li key={step} className="group flex cursor-default items-center gap-3.5 text-base font-medium text-white">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/40 text-xs font-semibold text-white/90 transition-colors duration-300 group-hover:border-white group-hover:bg-white group-hover:text-[#171A10]">
                        {i + 1}
                      </span>
                      {step}
                    </li>
                  ))}
                </ol>
              )}

              {actions && (
              <div className="mt-8 flex flex-col sm:flex-row gap-3 sm:items-center">
                <a
                  href={`${BASE}/contact/`}
                  /* Hover darkens the type. This button sits on a photograph,
                     so a tint behind it would have to clear the same contrast
                     white does — and the tint it used is out of use anyway. */
                  className="inline-block w-full sm:w-auto text-center px-7 py-3.5 bg-white rounded-full text-sm font-semibold text-[#39471D] hover:text-[#171A10] transition-colors"
                >
                  Book an audit <ArrowUpRight className="ml-0.5" />
                </a>
                <a
                  href={`${BASE}/thallo-ai/scan/`}
                  className="inline-block w-full sm:w-auto text-center px-7 py-3.5 border border-white/30 rounded-full text-sm font-semibold text-white hover:bg-white/10 transition-colors"
                >
                  Check my visibility <ArrowUpRight className="ml-0.5" />
                </a>
              </div>
              )}

              {footnote && (
                <p className="mt-8 max-w-[44ch] text-base font-medium leading-relaxed text-[#CBD0AC]">{footnote}</p>
              )}
            </div>

            {form ?? <PlanEnquiryForm plans={plans} activePlans={activePlans} variant={formVariant} />}
          </div>
        </div>
      </div>
    </section>
  );
}
