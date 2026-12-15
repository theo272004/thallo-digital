'use client';

import React from 'react';
import { SplitReveal } from '@/components/motion';
import { BASE } from '@/lib/site';
import Cta from './Cta';
import Draw from './Draw';

/**
 * The free report: the ask on the left, and on the right what it answers with.
 *
 * The console is the one from the results section (ResultsDashboard), with its
 * words and its sample figures, redrawn to show this section's sentence: the
 * three assistants it names, who each one recommends, and where you come out
 * next to the others. The others are bars, not names, and the strip says it is
 * a sample: nothing here is a measurement.
 *
 * The report's own page does not exist yet. Until it does the button opens the
 * free scan, which is the nearest thing to it that runs today.
 */
const REPORT_URL = `${BASE}/thallo-ai/scan/`;

/* `you` is your place in that assistant's list; the rest are bar widths. */
const ENGINES = [
  { name: 'ChatGPT', logo: 'chatgpt.svg', you: 0, others: [72, 54, 62] },
  { name: 'Perplexity', logo: 'perplexity.png', you: 2, others: [66, 78, 48] },
  { name: 'Google AI', logo: 'google.svg', you: 1, others: [74, 58, 66] },
];

const NAMED = 14;
const ASKED = 24;

const order = (i: number) => ({ '--i': i }) as React.CSSProperties;

export default function ReportStripe() {
  return (
    <section id="free-audit" className="relative isolate overflow-hidden bg-[#171A10]">
      <img
        src={`${BASE}/buyers-bg.webp`}
        alt=""
        aria-hidden="true"
        loading="lazy"
        decoding="async"
        className="pointer-events-none absolute inset-0 -z-20 h-full w-full select-none object-cover"
      />
      <div aria-hidden className="absolute inset-0 -z-10 bg-[#171A10]/35" />

      <div className="mx-auto grid max-w-[90rem] grid-cols-1 items-center gap-12 px-6 py-24 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16 xl:max-w-[min(90rem,80vw)] 2xl:py-28">
        <div>
          <p className="mb-5 text-xs font-bold uppercase tracking-[0.18em] text-[#CBD0AC]">
            Request Your Free Diagnostic
          </p>
          <SplitReveal
            as="h2"
            className="mb-6 max-w-[20ch] font-sans text-4xl leading-[1.05] tracking-tight text-white text-balance sm:text-5xl"
            html='See What AI Tells Your Buyers <span class="italic text-[#CBD0AC]">About&nbsp;You</span>'
          />
          <p className="mb-10 max-w-[46ch] text-base font-medium leading-relaxed text-white/75">
            We test real buying questions across ChatGPT, Perplexity, and Google AI, and show you how often you&rsquo;re
            recommended next to your top&nbsp;competitors.
          </p>
          <Cta href={REPORT_URL} look="white">
            Get Your Free AI Visibility Report
          </Cta>
        </div>

        <Draw
          label="Sample readout: where ChatGPT, Perplexity and Google AI place you next to your competitors"
          className="rounded-[1.75rem] border border-white/15 bg-white/10 p-3 sm:p-4"
        >
          <div className="flex items-center justify-between gap-3 px-3 pb-3 pt-1 text-xs font-semibold text-white/80 sm:pb-4">
            <span className="flex items-center gap-2.5">
              <span className="h-1.5 w-1.5 rounded-full bg-[#CBD0AC]" />
              Visibility console
            </span>
            <span>Sample readout</span>
          </div>

          <div className="rounded-2xl bg-white p-5 sm:p-7">
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-3 sm:gap-5">
              {ENGINES.map((engine, e) => {
                const rows: (number | 'you')[] = [...engine.others];
                rows.splice(engine.you, 0, 'you');
                return (
                  <div key={engine.name}>
                    <p className="mb-3.5 flex items-center gap-2.5 text-sm font-bold text-gray-900">
                      <img
                        src={`${BASE}/logos/${engine.logo}`}
                        alt=""
                        width={20}
                        height={20}
                        className="h-5 w-5 object-contain"
                      />
                      {engine.name}
                    </p>
                    <div className="flex flex-col gap-2">
                      {rows.map((row, i) => (
                        <div
                          key={i}
                          data-in
                          style={order(e * 2 + i)}
                          /* Phones stack the three lists, so each stops at three. */
                          className={`h-11 items-center gap-3 rounded-xl px-3.5 ${i === 3 ? 'hidden sm:flex' : 'flex'} ${
                            row === 'you' ? 'bg-[#39471D] text-white' : 'border border-gray-200'
                          }`}
                        >
                          <span
                            className={`w-3 text-xs font-bold tabular-nums ${row === 'you' ? 'text-white/70' : 'text-gray-400'}`}
                          >
                            {i + 1}
                          </span>
                          {row === 'you' ? (
                            <>
                              <span className="text-sm font-bold">You</span>
                              <img
                                src={`${BASE}/isotipo.png`}
                                alt=""
                                className="ml-auto h-4 w-4 object-contain"
                                style={{ filter: 'brightness(0) invert(1)' }}
                              />
                            </>
                          ) : (
                            <span className="h-1.5 rounded-full bg-gray-200" style={{ width: `${row}%` }} />
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-6 flex flex-col gap-x-8 gap-y-4 border-t border-gray-100 pt-6 sm:flex-row sm:items-center">
              <p className="flex shrink-0 items-center gap-3">
                <span className="font-serif text-4xl leading-none text-[#39471D]">
                  {NAMED}
                  <span className="text-gray-400">/{ASKED}</span>
                </span>
                <span className="text-sm font-medium text-gray-500">Answers naming you</span>
              </p>
              <div className="flex h-7 gap-1 sm:flex-1">
                {Array.from({ length: ASKED }, (_, i) => (
                  <span
                    key={i}
                    data-in
                    style={order(6 + i * 0.4)}
                    className={`flex-1 rounded-[3px] ${i < NAMED ? 'bg-[#39471D]' : 'bg-gray-200'}`}
                  />
                ))}
              </div>
            </div>
          </div>
        </Draw>
      </div>
    </section>
  );
}
