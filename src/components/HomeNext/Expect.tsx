import React from 'react';
import { MessageSquareQuote, MessagesSquare, Mic, Search, Sparkles, TrendingUp } from 'lucide-react';
import { SplitReveal } from '@/components/motion';
import Cta from './Cta';

/**
 * Six outcomes. The title is the message, so it is the large thing here; the
 * mark over it is small and barely moves. Until 16 December each had an
 * animated drawing in a card, and the drawings were all anyone saw. They are in
 * the history (e0a91cd), meant for the service pages.
 */
const OUTCOMES = [
  { title: 'Recommended by AI Tools', Icon: Sparkles },
  { title: 'Found for High-Intent Searches', Icon: Search },
  { title: 'Leaders Recognized as Experts', Icon: Mic },
  { title: 'Cited by Sources Buyers Trust', Icon: MessageSquareQuote },
  { title: 'Warmer Sales Conversations', Icon: MessagesSquare },
  { title: 'Clear Visibility Into Progress', Icon: TrendingUp },
];

export default function Expect() {
  return (
    <section id="what-to-expect" className="border-b border-gray-100 bg-white">
      <div className="mx-auto max-w-[90rem] px-6 xl:max-w-[min(90rem,80vw)]">
        <div className="mx-auto mb-14 max-w-3xl text-center">
          <SplitReveal
            as="h2"
            className="mb-6 font-sans text-4xl tracking-tight text-gray-900 text-balance sm:text-5xl"
            html='What Can You <span class="text-[#39471D]">Expect?</span>'
          />
          <p className="mx-auto max-w-[56ch] text-base font-medium leading-relaxed text-gray-500">
            When your expertise is visible in the right places, the results show up where your buyers make&nbsp;decisions.
          </p>
        </div>

        <ul data-reveal="fade" className="mx-auto grid max-w-[76rem] grid-cols-1 gap-x-8 gap-y-7 sm:grid-cols-2 sm:gap-y-14 lg:grid-cols-3">
          {OUTCOMES.map(({ title, Icon }, i) => (
            <li key={title} className="flex items-center gap-4 sm:flex-col sm:gap-0 sm:text-center">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#39471D] text-white sm:mb-5">
                <Icon
                  aria-hidden="true"
                  strokeWidth={1.75}
                  className="hn-breathe h-5 w-5"
                  style={{ animationDelay: `${i * -0.8}s` }}
                />
              </span>
              <h3 className="tracking-tight text-gray-900 text-balance">{title}</h3>
            </li>
          ))}
        </ul>

        <div className="mt-14 flex justify-center">
          <Cta href="#contact">I Want These Results</Cta>
        </div>
      </div>
    </section>
  );
}
