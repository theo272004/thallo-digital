'use client';

import React from 'react';
import { Mic, Search } from 'lucide-react';
import { SplitReveal } from '@/components/motion';
import { BASE } from '@/lib/site';
import Cta from './Cta';
import Draw from './Draw';

/**
 * Six outcomes, each with a small drawing of what it looks like, in the manner
 * of the steps on /services/ (EngagementSteps): shapes and the site's own
 * marks, no words added to the copy.
 *
 * Two wide cards close the corners, the first and the last, on a photograph and
 * on the olive; the four between them are the house grey.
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

/* ── 1 · The assistants, all pointing at one name ─────────────────────────── */
const ASSISTANTS = [
  { src: 'chatgpt.svg', x: 12, y: 24 },
  { src: 'perplexity.png', x: 12, y: 80 },
  { src: 'google.svg', x: 88, y: 24 },
  { src: 'gemini.svg', x: 88, y: 80 },
];

function ArtRecommended() {
  return (
    <Draw className="relative mx-auto h-full w-full max-w-[34rem]">
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
        {ASSISTANTS.map(({ src, x, y }) => {
          const mid = x < 50 ? 34 : 66;
          return (
            <path
              key={src}
              d={`M${x} ${y} C ${mid} ${y}, ${mid} 52, 50 52`}
              fill="none"
              stroke="#CBD0AC"
              strokeWidth="1.5"
              strokeDasharray="4 8"
              vectorEffect="non-scaling-stroke"
              className="hn-flow"
            />
          );
        })}
      </svg>
      {ASSISTANTS.map(({ src, x, y }, i) => (
        <span
          key={src}
          className="absolute flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-2xl bg-white p-3 sm:h-14 sm:w-14 sm:p-3.5"
          style={{ left: `${x}%`, top: `${y}%` }}
        >
          <img data-in style={at(i)} src={`${BASE}/logos/${src}`} alt="" className="h-full w-full object-contain" />
        </span>
      ))}
      <span className="absolute left-1/2 top-[52%] flex h-20 w-20 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-[#39471D] sm:h-24 sm:w-24">
        <span className="hn-halo absolute inset-0 rounded-full border border-[#CBD0AC]/60 opacity-0" />
        <Isotipo className="h-9 w-9 sm:h-11 sm:w-11" />
      </span>
    </Draw>
  );
}

/* ── 2 · A search, and the first result ───────────────────────────────────── */
function ArtFound() {
  return (
    <Draw className="mx-auto flex h-full w-full max-w-[17rem] flex-col justify-center gap-2.5">
      <div className="flex h-11 items-center gap-3 rounded-full border border-gray-200 bg-white px-4">
        <Search className="h-4 w-4 shrink-0 text-[#39471D]" strokeWidth={2.25} />
        <span data-bar className="h-1.5 w-3/5 rounded-full bg-gray-400" />
      </div>
      <div data-in style={at(5)} className="flex items-center gap-3 rounded-2xl bg-[#39471D] p-3.5">
        <Isotipo className="h-5 w-5 shrink-0" />
        <span className="flex flex-1 flex-col gap-2">
          <span className="h-1.5 w-4/5 rounded-full bg-white" />
          <span className="h-1.5 w-1/2 rounded-full bg-white/50" />
        </span>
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
    <Draw className="mx-auto flex h-full w-full max-w-[17rem] flex-col items-center justify-center gap-6">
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
    <Draw className="relative mx-auto flex h-full w-full max-w-[17rem] items-center justify-center">
      <div className="absolute h-[9.5rem] w-[70%] translate-x-5 translate-y-1 rotate-[5deg] rounded-2xl border border-gray-200 bg-white" />
      <div className="relative flex w-[78%] flex-col gap-2.5 rounded-2xl border border-gray-200 bg-white p-5 shadow-[0_14px_30px_-18px_rgba(23,26,16,0.35)]">
        <span className="mb-1 h-2.5 w-3/4 rounded-full bg-gray-900" />
        <span data-bar style={at(0)} className="h-1.5 w-full rounded-full bg-gray-200" />
        <span data-bar style={at(1)} className="h-1.5 w-5/6 rounded-full bg-gray-200" />
        <span data-in style={at(5)} className="-mx-2 my-0.5 flex items-center gap-2.5 rounded-lg bg-[#39471D] px-3 py-2.5">
          <Isotipo className="h-4 w-4 shrink-0" />
          <span className="h-1.5 w-3/4 rounded-full bg-white" />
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
    <Draw className="mx-auto flex h-full w-full max-w-[17rem] flex-col justify-center gap-3">
      <span data-in style={at(0)} className="flex w-[78%] flex-col gap-2 rounded-2xl rounded-bl-md border border-gray-200 bg-white p-4">
        <span className="h-1.5 w-full rounded-full bg-gray-300" />
        <span className="h-1.5 w-2/3 rounded-full bg-gray-300" />
      </span>
      <span data-in style={at(4)} className="flex w-[72%] flex-col gap-2 self-end rounded-2xl rounded-br-md bg-[#39471D] p-4">
        <span className="h-1.5 w-full rounded-full bg-white" />
        <span className="h-1.5 w-1/2 rounded-full bg-white/50" />
      </span>
      <span data-in style={at(8)} className="flex w-fit items-center gap-1.5 rounded-2xl rounded-bl-md border border-gray-200 bg-white px-4 py-3.5">
        {[0, 1, 2].map((i) => (
          <span key={i} className="hn-dot h-2 w-2 rounded-full bg-[#39471D]" style={at(i * 3)} />
        ))}
      </span>
    </Draw>
  );
}

/* ── 6 · The line that keeps climbing ─────────────────────────────────────── */
const CLIMB = 'M0 84 C 12 80, 18 70, 28 71 S 44 60, 52 54 S 68 46, 76 33 S 90 18, 96 14';

function ArtProgress() {
  return (
    <Draw className="relative h-full w-full">
      <svg data-wipe viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
        {[20, 46, 72, 98].map((y) => (
          <path key={y} d={`M0 ${y}H100`} stroke="#fff" strokeOpacity=".14" vectorEffect="non-scaling-stroke" />
        ))}
        <path d={`${CLIMB} V98 H0 Z`} fill="#fff" fillOpacity=".08" />
        <path
          d={CLIMB}
          fill="none"
          stroke="#fff"
          strokeWidth="2.5"
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
      <span data-in style={at(12)} className="absolute left-[96%] top-[14%]">
        <span className="absolute -left-2 -top-2 h-4 w-4 rounded-full bg-white" />
        <span className="hn-halo absolute -left-2 -top-2 h-4 w-4 rounded-full bg-white/60 opacity-0" />
      </span>
    </Draw>
  );
}

const OUTCOMES: { title: string; Art: () => React.ReactElement; look?: 'photo' | 'olive' }[] = [
  { title: 'Recommended by AI Tools', Art: ArtRecommended, look: 'photo' },
  { title: 'Found for High-Intent Searches', Art: ArtFound },
  { title: 'Leaders Recognized as Experts', Art: ArtExpert },
  { title: 'Cited by Sources Buyers Trust', Art: ArtCited },
  { title: 'Warmer Sales Conversations', Art: ArtWarmer },
  { title: 'Clear Visibility Into Progress', Art: ArtProgress, look: 'olive' },
];

const GROUND = {
  photo: 'border-transparent bg-[#171A10]',
  olive: 'border-transparent bg-[#39471D]',
  plain: 'border-gray-200 bg-[#F7F8F9]',
};

export default function Expect() {
  return (
    <section id="what-to-expect" className="border-b border-gray-100 bg-white py-24 2xl:py-28">
      <div className="mx-auto max-w-[90rem] px-6 xl:max-w-[min(90rem,80vw)]">
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <SplitReveal
            as="h2"
            className="mb-6 font-sans text-4xl leading-[1.05] tracking-tight text-gray-900 text-balance sm:text-5xl"
            html='What Can You <span class="italic text-[#39471D]">Expect?</span>'
          />
          <p className="mx-auto max-w-[56ch] text-base font-medium leading-relaxed text-gray-500">
            When your expertise is visible in the right places, the results show up where your buyers make&nbsp;decisions.
          </p>
        </div>

        <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {OUTCOMES.map(({ title, Art, look }) => (
            <li key={title} data-reveal className={`flex ${look ? 'sm:col-span-2' : ''}`}>
              <div
                className={`lift relative isolate flex w-full flex-col overflow-hidden rounded-3xl border transition-all duration-300 ${GROUND[look ?? 'plain']}`}
              >
                {look === 'photo' && (
                  <>
                    <img
                      src={`${BASE}/case-film-bg.webp`}
                      alt=""
                      aria-hidden="true"
                      loading="lazy"
                      decoding="async"
                      className="pointer-events-none absolute inset-0 -z-20 h-full w-full select-none object-cover"
                    />
                    <div aria-hidden className="absolute inset-0 -z-10 bg-[#171A10]/60" />
                  </>
                )}
                <div className="h-[13rem] px-6 pt-6 lg:h-[14.5rem]">
                  <Art />
                </div>
                <h3 className={`px-6 pb-6 pt-5 text-lg tracking-tight text-balance ${look ? 'text-white' : 'text-gray-900'}`}>
                  {title}
                </h3>
              </div>
            </li>
          ))}
        </ul>

        <div className="mt-12 flex justify-center">
          <Cta href="#contact">I Want These Results</Cta>
        </div>
      </div>
    </section>
  );
}
