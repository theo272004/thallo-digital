'use client';

import React from 'react';
import { Mic, Search, TrendingUp } from 'lucide-react';
import { SplitReveal } from '@/components/motion';
import { BASE } from '@/lib/site';
import Cta from './Cta';
import Draw from './Draw';

/**
 * Six outcomes, each with a small drawing of what it looks like, in the manner
 * of the steps on /services/ (EngagementSteps): shapes and the site's own
 * marks, no words added to the copy.
 *
 * The whole section fits one laptop screen, like the blog under it.
 *
 * All six are the same grey card with white pieces on it. The first and last
 * were a wide photograph with the logos wired to a hub and an olive panel with
 * a climbing line; both read as stock AI art (15 December) and went.
 *
 * Each keeps one slow movement going, in the manner of the microphone's: the
 * `hn-` classes, in styles/home-next.css.
 */
const Isotipo = ({ className = '' }: { className?: string }) => (
  <img
    src={`${BASE}/isotipo.png`}
    alt=""
    className={`object-contain ${className}`}
    style={{ filter: 'brightness(0) invert(1)' }}
  />
);

const at = (i: number) => ({ '--i': i }) as React.CSSProperties;

/* Where in its loop a movement starts, in seconds. */
const from = (s: number) => ({ animationDelay: `${s}s` });

/* ── 1 · Three assistants answering, each with your name in the answer ────── */
const ANSWERS = [
  { src: 'chatgpt.svg', before: '22%', name: '34%' },
  { src: 'perplexity.png', before: '38%', name: '34%' },
  { src: 'google.svg', before: '12%', name: '34%' },
];

function ArtRecommended() {
  return (
    <Draw className="mx-auto flex h-full w-full max-w-[18rem] flex-col justify-center gap-2.5">
      {ANSWERS.map(({ src, before, name }, i) => (
        <div key={src} data-in style={at(i * 3)} className="flex items-center gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-gray-200 bg-white p-2.5">
            <img src={`${BASE}/logos/${src}`} alt="" className="h-full w-full object-contain" />
          </span>
          <span className="flex h-12 flex-1 items-center gap-2 rounded-2xl rounded-tl-md border border-gray-200 bg-white px-3.5">
            <span className="h-1.5 rounded-full bg-gray-200" style={{ width: before }} />
            <span
              className="hn-beat flex h-7 items-center gap-2 rounded-full bg-[#39471D] px-2.5"
              style={{ width: name, ...from(i * 1.6) }}
            >
              <Isotipo className="h-3.5 w-3.5 shrink-0" />
              <span className="h-1.5 flex-1 rounded-full bg-white" />
            </span>
            <span className="hn-line h-1.5 flex-1 rounded-full bg-gray-200" style={from(i * -1.1)} />
          </span>
        </div>
      ))}
    </Draw>
  );
}

/* ── 2 · A search, and the first result ───────────────────────────────────── */
function ArtFound() {
  return (
    <Draw className="mx-auto flex h-full w-full max-w-[18rem] flex-col justify-center gap-2.5">
      <div className="flex h-11 items-center gap-3 rounded-full border border-gray-200 bg-white px-4">
        <Search className="h-4 w-4 shrink-0 text-[#39471D]" strokeWidth={2.25} />
        <span data-bar className="flex h-1.5 w-3/5">
          <span className="hn-type w-full rounded-full bg-gray-400" />
        </span>
      </div>
      <div data-in style={at(5)}>
        {/* Answers the query: it rises as the line above finishes typing. */}
        <div className="hn-rise flex items-center gap-3 rounded-2xl bg-[#39471D] p-3.5">
          <Isotipo className="h-5 w-5 shrink-0" />
          <span className="flex flex-1 flex-col gap-2">
            <span className="h-1.5 w-4/5 rounded-full bg-white" />
            <span className="h-1.5 w-1/2 rounded-full bg-white/50" />
          </span>
        </div>
      </div>
      {[70, 55].map((w, i) => (
        <div key={w} data-in style={at(7 + i)} className="flex items-center gap-3 px-3.5 py-1.5">
          <span className="h-5 w-5 shrink-0 rounded-md bg-gray-200" />
          <span className="h-1.5 rounded-full bg-gray-200" style={{ width: `${w}%` }} />
        </div>
      ))}
    </Draw>
  );
}

/* ── 3 · The expert, speaking ─────────────────────────────────────────────── */
const WAVE = [30, 52, 78, 46, 92, 64, 100, 72, 48, 84, 58, 36, 66, 40];

function ArtExpert() {
  return (
    <Draw className="mx-auto flex h-full w-full max-w-[18rem] flex-col items-center justify-center gap-6">
      <span className="relative flex h-[4.5rem] w-[4.5rem] items-center justify-center rounded-full bg-[#39471D] text-white">
        <span className="hn-halo absolute inset-0 rounded-full border-2 border-[#39471D]/50 opacity-0" />
        <Mic className="h-7 w-7" strokeWidth={1.75} />
      </span>
      <span className="flex h-14 items-center gap-1.5">
        {WAVE.map((h, i) => (
          <span
            key={i}
            className={`hn-wave w-1.5 rounded-full ${i % 4 === 2 ? 'bg-[#39471D]' : 'bg-gray-300'}`}
            style={{ height: `${h}%`, ...at(i) }}
          />
        ))}
      </span>
    </Draw>
  );
}

/* ── 4 · An article, with your line quoted in it ──────────────────────────── */
function ArtCited() {
  return (
    <Draw className="relative mx-auto flex h-full w-full max-w-[18rem] items-center justify-center">
      <div className="hn-tilt absolute h-[9.5rem] w-[70%] translate-x-5 translate-y-1 rotate-[5deg] rounded-2xl border border-gray-200 bg-white" />
      <div className="relative flex w-[78%] flex-col gap-2.5 rounded-2xl border border-gray-200 bg-white p-5 shadow-[0_14px_30px_-18px_rgba(23,26,16,0.35)]">
        <span className="mb-1 h-2.5 w-3/4 rounded-full bg-gray-900" />
        <span data-bar style={at(0)} className="h-1.5 w-full rounded-full bg-gray-200" />
        <span data-bar style={at(1)} className="h-1.5 w-5/6 rounded-full bg-gray-200" />
        <span data-in style={at(5)} className="-mx-2 my-0.5 flex items-center gap-2.5 rounded-lg bg-[#39471D] px-3 py-2.5">
          <Isotipo className="h-4 w-4 shrink-0" />
          <span className="hn-line h-1.5 w-3/4 rounded-full bg-white" />
        </span>
        <span data-bar style={at(3)} className="h-1.5 w-full rounded-full bg-gray-200" />
        <span data-bar style={at(4)} className="h-1.5 w-2/3 rounded-full bg-gray-200" />
      </div>
    </Draw>
  );
}

/* ── 5 · A conversation already under way ─────────────────────────────────── */
function ArtWarmer() {
  return (
    <Draw className="mx-auto flex h-full w-full max-w-[18rem] flex-col justify-center gap-3">
      <span data-in style={at(0)} className="flex w-[78%] flex-col gap-2 rounded-2xl rounded-bl-md border border-gray-200 bg-white p-4">
        <span className="h-1.5 w-full rounded-full bg-gray-300" />
        <span className="hn-line h-1.5 w-2/3 rounded-full bg-gray-300" style={from(-1.6)} />
      </span>
      <span data-in style={at(4)} className="flex w-[72%] flex-col gap-2 self-end rounded-2xl rounded-br-md bg-[#39471D] p-4">
        <span className="h-1.5 w-full rounded-full bg-white" />
        <span className="hn-line h-1.5 w-1/2 rounded-full bg-white/50" />
      </span>
      <span data-in style={at(8)} className="flex w-fit items-center gap-1.5 rounded-2xl rounded-bl-md border border-gray-200 bg-white px-4 py-3.5">
        {[0, 1, 2].map((i) => (
          <span key={i} className="hn-dot h-2 w-2 rounded-full bg-[#39471D]" style={at(i * 3)} />
        ))}
      </span>
    </Draw>
  );
}

/* ── 6 · The monthly report, a little fuller each time ────────────────────── */
const MONTHS = [3, 6, 9];
const SEGMENTS = 10;

function ArtProgress() {
  return (
    <Draw className="mx-auto flex h-full w-full max-w-[18rem] items-center">
      <div className="w-full rounded-2xl border border-gray-200 bg-white p-5 shadow-[0_14px_30px_-18px_rgba(23,26,16,0.35)]">
        <div className="mb-4 flex items-center justify-between">
          <span className="h-2.5 w-2/5 rounded-full bg-gray-900" />
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#39471D] text-white">
            <TrendingUp className="hn-nudge h-4 w-4" strokeWidth={2} />
          </span>
        </div>
        <div className="flex flex-col gap-3">
          {MONTHS.map((filled, m) => (
            <div key={filled} className="flex items-center gap-3">
              <span className="h-1.5 w-8 shrink-0 rounded-full bg-gray-200" />
              <span className="flex h-5 flex-1 gap-1">
                {Array.from({ length: SEGMENTS }, (_, i) => (
                  <span key={i} className="flex-1 overflow-hidden rounded-[3px] bg-gray-200">
                    {i < filled && (
                      <span data-bar style={{ ...at(m * 4 + i * 0.7), ...from((m + i) * 0.22) }} className="hn-tick block h-full bg-[#39471D]" />
                    )}
                  </span>
                ))}
              </span>
            </div>
          ))}
        </div>
      </div>
    </Draw>
  );
}

const OUTCOMES: { title: string; Art: () => React.ReactElement }[] = [
  { title: 'Recommended by AI Tools', Art: ArtRecommended },
  { title: 'Found for High-Intent Searches', Art: ArtFound },
  { title: 'Leaders Recognized as Experts', Art: ArtExpert },
  { title: 'Cited by Sources Buyers Trust', Art: ArtCited },
  { title: 'Warmer Sales Conversations', Art: ArtWarmer },
  { title: 'Clear Visibility Into Progress', Art: ArtProgress },
];

export default function Expect() {
  return (
    <section id="what-to-expect" className="border-b border-gray-100 bg-white py-16 2xl:py-20">
      <div className="mx-auto max-w-[90rem] px-6 xl:max-w-[min(90rem,80vw)]">
        <div className="mx-auto mb-8 max-w-3xl text-center">
          <SplitReveal
            as="h2"
            className="mb-4 font-sans text-4xl leading-[1.05] tracking-tight text-gray-900 text-balance sm:text-5xl"
            html='What Can You <span class="italic text-[#39471D]">Expect?</span>'
          />
          <p className="mx-auto max-w-[56ch] text-base font-medium leading-relaxed text-gray-500">
            When your expertise is visible in the right places, the results show up where your buyers make&nbsp;decisions.
          </p>
        </div>

        <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {OUTCOMES.map(({ title, Art }) => (
            <li key={title} data-reveal className="flex">
              <div className="lift flex w-full flex-col overflow-hidden rounded-3xl border border-gray-200 bg-[#F7F8F9] transition-all duration-300">
                {/* The drawings are laid out full size and shown at four
                    fifths, so the two rows fit one screen. */}
                <div className="h-[10.25rem] px-6 pt-5">
                  <div className="h-full [zoom:0.8]">
                    <Art />
                  </div>
                </div>
                <h3 className="px-6 pb-5 pt-3.5 text-center text-lg tracking-tight text-gray-900 text-balance">{title}</h3>
              </div>
            </li>
          ))}
        </ul>

        <div className="mt-8 flex justify-center">
          <Cta href="#contact">I Want These Results</Cta>
        </div>
      </div>
    </section>
  );
}
