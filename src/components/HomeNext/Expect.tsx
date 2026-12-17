import React from 'react';
import { SplitReveal } from '@/components/motion';
import Cta from './Cta';

/**
 * Six outcomes on six plain cards. The title is all each one has to say, so it
 * is the large thing; behind it, cut by the card's edge, the leaf and the flower
 * of the site's own branch in the card's own colour. No icons: they read as
 * generated (17 December), and the animated drawings before them took the eye
 * off the words. Those are in the history (e0a91cd), for the service pages.
 */
const LEAF =
  'M11.55,9.42c24.25,16.32,43.4,10.61,69.27-.86-.95-4.58-4.43-5.55-7.14-7.81-7.13-5.94-13.43-12.75-21.95-16.7-14.57-6.75-30.05-2.32-42.87,6.71-5.86,4.85-12.64,7.23-19.25,7.24,3.36,1.72,6.71,3.54,10.07,5.61,3.82,1.27,7.73,3.03,11.88,5.82Z';
const FLOWER =
  'M-.01-1.17c1.06,6.27-.84,14.33,2.68,20.89-14.13,11.85-21.69,32.65-12.66,36.6,6.25,2.73,9.21-5.1,14.42-9.52,1.11,8.79,3.26,15.17,9.28,15.03,6.3-.16,6.79-8.29,7.55-18.28,6.58,6.7,13.53,12.33,18.45,8.5,5.71-4.44,1.86-15.78-7.91-24.39,7.58,1.82,14.52,3.34,20.04-1.53,2.13-1.88,1.84-5.55.45-7.73-4.77-7.45-21.48-9.31-35.02-5.96-2.92-6.04-9.61-9.73-14.2-13.87-.04-.07-.07-.15-.11-.22-1.14-.09-2.28-.23-3.42-.45.16.32.31.64.46.95Z';

/* Each is drawn in the card's top right corner, where 0,0 is the corner. */
const OUTCOMES = [
  { title: 'Recommended by AI Tools', d: LEAF, at: 'translate(-150 112) rotate(-36) scale(2.4)' },
  { title: 'Found for High-\u2060Intent Searches', d: FLOWER, at: 'translate(-104 -34) rotate(16) scale(2.5)' },
  { title: 'Leaders Recognized as Experts', d: LEAF, at: 'translate(-176 62) rotate(-8) scale(2.5)' },
  { title: 'Cited by Sources Buyers Trust', d: LEAF, at: 'translate(-128 132) rotate(-50) scale(2.4)' },
  { title: 'Warmer Sales Conversations', d: LEAF, at: 'translate(-166 84) rotate(-22) scale(2.4)' },
  { title: 'Clear Visibility Into Progress', d: FLOWER, at: 'translate(-78 -38) rotate(-6) scale(2.5)' },
];

export default function Expect() {
  return (
    <section id="what-to-expect" className="border-b border-gray-100 bg-white">
      <div className="mx-auto max-w-[90rem] px-6 xl:max-w-[min(90rem,80vw)]">
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <SplitReveal
            as="h2"
            className="mb-6 font-sans text-4xl tracking-tight text-gray-900 text-balance sm:text-5xl"
            html='What Can You <span class="text-[#39471D]">Expect?</span>'
          />
          <p className="mx-auto max-w-[56ch] text-base font-medium leading-relaxed text-gray-500">
            When your expertise is visible in the right places, the results show up where your buyers make&nbsp;decisions.
          </p>
        </div>

        <ul data-reveal="fade" className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {OUTCOMES.map(({ title, d, at }, i) => {
            /* Green and grey take turns: across from lg, down on one column,
               and in a check of two from sm. */
            const olive = i % 2 === 1;
            return (
              <li
                key={title}
                className={`hn-outcome relative isolate flex min-h-[9.5rem] items-end overflow-hidden rounded-3xl p-7 sm:min-h-[13.5rem] sm:p-8 ${
                  olive ? 'bg-[#39471D]' : 'bg-[#F3F4F2]'
                }`}
              >
                <svg
                  viewBox="-200 0 200 200"
                  aria-hidden="true"
                  className="absolute right-0 top-0 -z-10 h-[12.5rem] w-[12.5rem] overflow-visible"
                >
                  <path d={d} transform={at} fill={olive ? '#4B5B2A' : '#E4E6E0'} />
                </svg>
                <h3 className={`hn-large max-w-[12ch] text-balance ${olive ? 'text-white' : 'text-gray-900'}`}>{title}</h3>
              </li>
            );
          })}
        </ul>

        <div className="mt-12 flex justify-center">
          <Cta href="#contact">I Want These Results</Cta>
        </div>
      </div>
    </section>
  );
}
