'use client';

import React, { useState } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import HowItWorks, { type HowItWorksStep } from '@/components/HowItWorks';
import AuditCTA from '@/components/AuditCTA';
import HomeFaq from '@/components/HomeFaq';
import { SplitReveal, scrollToEl, useRevealBatch } from '@/components/motion';
import Cta from './Cta';
import Hero from './Hero';
import Comparison from './Comparison';
import Programs from './Programs';
import Expect from './Expect';
import Insights from './Insights';
import { heading } from './font';
import ContactForm, { type ProgramId } from './ContactForm';
import AvailabilityPop from './AvailabilityPop';
import '@/styles/home-next.css';

/**
 * The next home page, under review (December 2026).
 *
 * The copy is the approved draft's, word for word and in its order; the look is
 * the site's own. Each section is one the site already has, with new words:
 *
 *   hero            the current hero, centred, with the industries ticker
 *   why Thallo      the playbook's two panels (PlaybookContrast)
 *   how it works    the branch (HowItWorks), three steps
 *   programs        the plan cards from /services/, then two plain notes
 *   report          a box beside the guarantee, in the same section (Programs)
 *   what to expect  six titles on a growing branch
 *   insights        three text cards, fed by WordPress like the live blog's
 *   contact         the closing photograph panel (AuditCTA)
 *   questions       the accordion (HomeFaq)
 *
 * The navbar and footer are today's: the draft's menu is not the final one.
 * The draft's "placeholder cards" note is an instruction, not copy, so it is
 * not on the page.
 *
 * Second review (16 December): the words lead. No italics, a sturdier serif,
 * and whatever drew the eye away from the text went or got smaller.
 */

const STEPS: HowItWorksStep[] = [
  {
    title: 'Prepare & Interview',
    body: 'We study the questions your buyers really ask, then interview your experts for one focused hour. There’s no homework or outline needed on your side.',
  },
  {
    title: 'Build Multi-Channel Assets',
    body: 'Our strategists and editors turn that expertise into content for your website, your leaders’ channels, and the third-party sources your buyers trust, all built for human buyers and AI engines.',
  },
  {
    title: 'Distribute & Track Results',
    body: 'We publish and distribute every piece, then track your Share of Answer across search, AI tools, and industry media. Those insights shape the next cycle, so your authority keeps compounding.',
  },
];

const FAQS = [
  {
    q: 'Can you guarantee we’ll be recommended by ChatGPT or Google AI?',
    a: 'No one can honestly promise that, because AI tools decide what to recommend on their own. What we can do is give them every reason to choose you, with original content from your experts and mentions in the sources they trust. We also track your Share of Answer, so you can see how often you’re recommended over time.',
  },
  {
    q: 'What’s the difference between SEO and AEO?',
    a: 'SEO helps you rank when buyers search on Google, while AEO helps you appear when they ask AI tools like ChatGPT or Perplexity for an answer. Both reward the same thing, which is clear and credible expertise, so we build every piece to work for both.',
  },
  {
    q: 'How long does it take to see results?',
    a: 'Authority builds over time, which is why our programs start with a 3-month minimum. You’ll see your first pieces live and your visibility tracked from the start, and the impact grows each month as your content, mentions, and citations add up.',
  },
  {
    q: 'Do you work with companies outside the industries you list?',
    a: 'Our deepest experience is in fintech, healthcare, legal, tech, and professional services. If your business is technical and expertise-driven, though, we’d be happy to talk and see if we’re the right fit.',
  },
  {
    q: 'Can you work alongside our existing marketing team?',
    a: 'Yes. We take full ownership of authority content, AEO, and external citations, so your team can stay focused on launches, campaigns, and paid acquisition.',
  },
];

export default function HomeNext() {
  useRevealBatch('home-next');

  /* A program card's button carries its program into the form's dropdown. */
  const [program, setProgram] = useState<ProgramId | ''>('');
  const startWith = (id: ProgramId) => {
    setProgram(id);
    scrollToEl('#contact');
  };

  return (
    <div className={`home-next-page flex min-h-screen flex-col bg-white ${heading.variable}`}>
      <Navbar />
      <main data-soft-headings className="home-next flex-grow">
        <Hero />
        <Comparison />
        <HowItWorks
          id="how-it-works"
          heading='One Hour From Your Team. <span class="block text-[#39471D]">A Full Month of Market Authority.</span>'
          intro="Your team brings the expertise, and we take care of everything else, from research and writing to optimization and distribution."
          steps={STEPS}
          compact
          branchTo="column"
          grow="arrives"
          cta={<Cta href="#contact">I&rsquo;m Ready for My First Interview</Cta>}
        />
        <Programs onStart={startWith} />
        <Expect />
        <Insights />
        <AuditCTA
          id="contact"
          headingSlot={
            <SplitReveal
              as="h2"
              className="mb-6 whitespace-nowrap font-sans text-[clamp(1.7rem,8.2vw,3.5rem)] tracking-tight text-white lg:text-[2.3rem] xl:text-[min(3.9vw,3.9rem)]"
              html='Tell Us Where <span class="block text-[#CBD0AC]">You Want to Grow</span>'
            />
          }
          copy="We’ll look at where your company stands today and recommend the program that will move you forward fastest."
          actions={false}
          form={<ContactForm program={program} onProgram={setProgram} />}
        />
        <HomeFaq
          heading='Frequently Asked <span class="text-[#39471D]">Questions</span>'
          items={FAQS}
          intro={
            <>
              Still have questions?{' '}
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToEl('#contact');
                }}
                className="font-semibold text-[#39471D] underline underline-offset-4 hover:text-[#55672E]"
              >
                Let&rsquo;s talk.
              </a>
            </>
          }
        />
      </main>
      <Footer />
      <AvailabilityPop />
    </div>
  );
}
