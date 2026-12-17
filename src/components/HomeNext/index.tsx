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
 *   what to expect  six titles, one card always olive
 *   insights        three text cards, fed by WordPress like the live blog's
 *   contact         the closing photograph panel (AuditCTA)
 *   questions       the accordion (HomeFaq)
 *
 * The navbar and footer are today's: the draft's menu is not the final one.
 * The draft's "placeholder cards" note is an instruction, not copy, so it is
 * not on the page.
 *
 * The boss rewrote every section under the hero on 17 December; her text is
 * the one to follow now, not the first draft.
 *
 * Second review (16 December): the words lead. No italics, a sturdier serif,
 * and whatever drew the eye away from the text went or got smaller.
 */

const STEPS: HowItWorksStep[] = [
  {
    title: 'Research & Interview',
    body: 'We study the questions your buyers really ask and prepare a focused interview to capture your experts’ insights, examples and perspectives.',
  },
  {
    title: 'Build Multi-Channel Assets',
    body: 'We complement your team’s insights with focused research to create original content optimized for the audience and channels most relevant to your business.',
  },
  {
    title: 'Distribute & Track Results',
    body: 'We publish and distribute. Then track search visibility, your Share of Answer in AI responses and website inquiries. Those findings, alongside your feedback on lead quality, guide the next month’s priorities.',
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
          heading='One Hour With Your Experts. <span class="block text-[#39471D]">A Month of Content and Outreach.</span>'
          intro="Your team shares its expertise and reviews the content for accuracy, while we handle research, writing, editing, optimization and distribution."
          steps={STEPS}
          compact
          branchTo="column"
          grow="arrives"
          cta={<Cta href="#programs">Explore Our Programs</Cta>}
        />
        <Programs onStart={startWith} />
        <Expect />
        <Insights />
        <AuditCTA
          id="contact"
          headingSlot={
            <SplitReveal
              as="h2"
              className="mb-6 font-sans text-4xl tracking-tight text-white text-balance sm:text-5xl lg:text-4xl xl:text-5xl"
              html='Let’s Get Your Business <span class="block text-[#CBD0AC]">in Front of the Right&nbsp;Buyers</span>'
            />
          }
          copy="Tell us who you want to reach and what you want to be known for. We’ll discuss what’s holding your visibility back, where to focus first and which Thallo program makes sense for your business."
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
