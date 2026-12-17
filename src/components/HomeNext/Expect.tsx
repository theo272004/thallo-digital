'use client';

import React, { useEffect, useRef, useState } from 'react';
import { SplitReveal } from '@/components/motion';
import Cta from './Cta';

/**
 * Six outcomes on six plain cards. The title is all each one has to say, and
 * nothing sits behind it. One card is always olive: the one under the cursor,
 * and the last one it was on once it leaves. Where there is no cursor, the one
 * crossing the middle of the screen.
 *
 * No icons: they read as generated (17 December). The animated drawings before
 * them took the eye off the words; those are in the history (e0a91cd), for the
 * service pages.
 */
const OUTCOMES = [
  'Your Business Showing Up in AI Answers',
  'The Right Buyers Finding Your Services',
  'Your Experts Becoming Recognized Voices',
  'Your Expertise Cited by Trusted Sources',
  'Better-Informed Prospects Reaching Out',
  'Your Team Seeing the Work and Progress',
];

export default function Expect() {
  const [active, setActive] = useState(0);
  const list = useRef<HTMLUListElement>(null);

  useEffect(() => {
    if (!list.current || window.matchMedia('(hover: hover)').matches) return;
    const cards = Array.from(list.current.children);
    const io = new IntersectionObserver(
      (entries) => {
        const hit = entries.find((e) => e.isIntersecting);
        if (hit) setActive(cards.indexOf(hit.target));
      },
      { rootMargin: '-50% 0px -50% 0px' }
    );
    cards.forEach((card) => io.observe(card));
    return () => io.disconnect();
  }, []);

  return (
    <section id="what-to-expect" className="border-b border-gray-100 bg-white">
      <div className="mx-auto max-w-[90rem] px-6 xl:max-w-[min(90rem,80vw)]">
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <SplitReveal
            as="h2"
            className="mb-6 font-sans text-4xl tracking-tight text-gray-900 text-balance sm:text-5xl"
            html='What Stronger Authority <span class="block text-[#39471D]">Means for Your Business</span>'
          />
          <p className="mx-auto max-w-[56ch] text-base font-medium leading-relaxed text-gray-500">
            Stronger authority helps the right buyers find your business, understand your value and feel confident getting
            in&nbsp;touch.
          </p>
        </div>

        <ul ref={list} className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
          {OUTCOMES.map((title, i) => (
            <li
              key={title}
              onMouseEnter={() => setActive(i)}
              className={`lift flex min-h-[6rem] items-center rounded-3xl border p-7 shadow-[0_6px_20px_-8px_rgba(23,26,16,0.14)] transition-all duration-300 sm:min-h-[8.5rem] sm:p-8 ${
                active === i ? 'border-[#39471D] bg-[#39471D]' : 'border-gray-200 bg-white'
              }`}
            >
              <h3
                className={`max-w-[20ch] text-balance transition-colors duration-300 ${
                  active === i ? 'text-white' : 'text-gray-900'
                }`}
              >
                {title}
              </h3>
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
