'use client';

import React, { useState } from 'react';
import ArrowUpRight from '@/components/ui/ArrowUpRight';
import ConsentCheck from '@/components/ui/ConsentCheck';
import { Select } from '@/components/scan/Dropdown';
import { ENQUIRY_ENDPOINT, sendEnquiry } from '@/lib/scan/enquiry';

/**
 * The closing panel's form with the draft's fields.
 *
 * It posts where the other two forms do (lib/scan/enquiry.ts) and falls back to
 * the visitor's mail client when no endpoint is built in, as on the mirror. The
 * start date and the budget have no column of their own there, so they travel
 * at the top of the message.
 *
 * Two things the draft does not have: the consent tick every form on this site
 * carries, and the site's own dropdown (scan/Dropdown) instead of the
 * browser's. The three answers are required, so each has a real, invisible
 * input behind it and the browser blocks the send the way it does for the rest.
 */
const INBOX = 'contact@thallodigital.com';

export type ProgramId = 'seo-aeo' | 'expert-voice' | 'external-signals' | 'authority-system' | 'not-sure';

const PROGRAMS: { value: ProgramId | ''; label: string }[] = [
  { value: '', label: 'Select a program' },
  { value: 'seo-aeo', label: 'SEO & AEO' },
  { value: 'expert-voice', label: 'Expert Voice' },
  { value: 'external-signals', label: 'External Signals' },
  { value: 'authority-system', label: 'The Authority System' },
  { value: 'not-sure', label: 'Not sure yet' },
];

/* The first entry of each is the prompt, with no value of its own. */
const options = (list: string[]) => list.map((label, i) => ({ value: i ? label : '', label }));
const STARTS = options(['Select a timeframe', 'This month', 'Next month', 'In 2 to 3 months', 'Just exploring for now']);
const BUDGETS = options(['Select a range', 'Under $3,000', '$3,000 to $5,000', '$5,000 to $10,000', '$10,000+']);

const fieldBase =
  'w-full rounded-xl border border-gray-200 bg-white px-3.5 py-2.5 text-sm font-medium placeholder:text-gray-400 outline-none transition-colors duration-200 focus:border-[#55672E] hover:border-gray-300';
const fieldCls = `${fieldBase} text-gray-900`;
const labelCls = 'mb-1.5 block text-[0.6875rem] font-bold uppercase tracking-wider text-gray-500';

type Status = 'idle' | 'sending' | 'sent' | 'mail' | 'error';

function Choice({
  label,
  value,
  onChange,
  options: opts,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  options: { value: string; label: string }[];
}) {
  return (
    <div className="relative">
      <span aria-hidden="true" className={labelCls}>
        {label} *
      </span>
      <Select
        label={label}
        value={value}
        onChange={onChange}
        options={opts}
        className={`${fieldBase} ${value ? 'text-gray-900' : 'text-gray-400'}`}
      />
      <input
        required
        tabIndex={-1}
        aria-hidden="true"
        value={value}
        onChange={() => {}}
        className="pointer-events-none absolute bottom-0 left-1/2 h-px w-px opacity-0"
      />
    </div>
  );
}

export default function ContactForm({
  program,
  onProgram,
}: {
  program: ProgramId | '';
  onProgram: (p: ProgramId | '') => void;
}) {
  const [start, setStart] = useState('');
  const [budget, setBudget] = useState('');
  const [status, setStatus] = useState<Status>('idle');

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const text = (k: string) => String(data.get(k) ?? '').trim();

    /* Honeypot: bots fill every field they find. */
    if (data.get('referrer_url')) {
      setStatus('sent');
      return;
    }

    const plan = PROGRAMS.find((p) => p.value === program)?.label ?? '';
    const message = [`Ideal start date: ${start}`, `Monthly budget: ${budget}`, '', text('goals')].join('\n').trim();

    if (!ENQUIRY_ENDPOINT) {
      const body = [
        `Name: ${text('name')}`,
        `Company: ${text('company')}`,
        `Email: ${text('email')}`,
        `Program of interest: ${plan}`,
        `Consent given: ${data.get('consent') === 'on' ? 'yes' : 'no'}`,
        message,
      ].join('\n');
      window.location.href =
        `mailto:${INBOX}?subject=${encodeURIComponent(`Program enquiry: ${text('company')}`)}` +
        `&body=${encodeURIComponent(body)}`;
      setStatus('mail');
      return;
    }

    setStatus('sending');
    try {
      await sendEnquiry({
        name: text('name'),
        company: text('company'),
        email: text('email'),
        message,
        plans: [plan],
        consent: data.get('consent') === 'on',
        page: window.location.href,
      });
      form.reset();
      onProgram('');
      setStart('');
      setBudget('');
      setStatus('sent');
    } catch {
      setStatus('error');
    }
  };

  const card = 'rounded-2xl bg-white p-6 shadow-[0_24px_60px_-30px_rgba(23,26,16,0.6)]';

  /* The same two messages PlanEnquiryForm answers with. */
  if (status === 'sent' || status === 'mail') {
    return (
      <div role="status" aria-live="polite" className={`${card} text-center`}>
        <p className="mb-2 text-lg font-bold tracking-tight text-gray-900">
          {status === 'mail' ? 'Your email is ready to send.' : 'Thank you — that reached us.'}
        </p>
        <p className="mb-5 text-sm font-medium leading-relaxed text-gray-500">
          {status === 'mail'
            ? 'We opened a draft in your mail app with your selection filled in.'
            : 'We read every enquiry ourselves and will reply within one working day.'}
        </p>
        <button
          type="button"
          onClick={() => setStatus('idle')}
          className="text-xs font-bold text-[#39471D] underline underline-offset-4"
        >
          Send another
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className={card}>
      <div className="mb-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label className={labelCls} htmlFor="hn-name">Full Name *</label>
          <input id="hn-name" name="name" type="text" required autoComplete="name" className={fieldCls} placeholder="Alex Rivera" />
        </div>
        <div>
          <label className={labelCls} htmlFor="hn-email">Work Email *</label>
          <input id="hn-email" name="email" type="email" required autoComplete="email" className={fieldCls} placeholder="alex@company.com" />
        </div>
        <div>
          <label className={labelCls} htmlFor="hn-company">Company *</label>
          <input id="hn-company" name="company" type="text" required autoComplete="organization" className={fieldCls} placeholder="Company name" />
        </div>
        <Choice label="Program of Interest" value={program} onChange={(v) => onProgram(v as ProgramId | '')} options={PROGRAMS} />
        <Choice label="Ideal Start Date" value={start} onChange={setStart} options={STARTS} />
        <Choice label="Monthly Budget" value={budget} onChange={setBudget} options={BUDGETS} />
      </div>

      <div className="mb-4">
        <label className={labelCls} htmlFor="hn-goals">What would you like to achieve? (Optional)</label>
        <textarea
          id="hn-goals"
          name="goals"
          rows={3}
          className={fieldCls}
          placeholder="e.g., Get recommended by AI tools for our core product"
        />
      </div>

      <input type="text" name="referrer_url" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />

      <div className="mb-4">
        <ConsentCheck id="hn-consent" policy="Privacy Policy">
          I agree to be contacted by Thallo about my inquiry.
        </ConsentCheck>
      </div>

      <button
        type="submit"
        disabled={status === 'sending'}
        className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#39471D] bg-[#39471D] px-3 py-3.5 text-sm font-bold text-white transition-all hover:border-[#55672E] hover:bg-[#55672E] disabled:opacity-60"
      >
        {status === 'sending' ? (
          'Sending…'
        ) : (
          <>
            Get My Program Recommendation <ArrowUpRight className="text-xs" />
          </>
        )}
      </button>

      {status === 'error' && (
        <p role="alert" className="mt-3 text-xs font-medium text-[#8A2B12]">
          That did not go through. Please email{' '}
          <a className="underline" href={`mailto:${INBOX}`}>{INBOX}</a>.
        </p>
      )}
    </form>
  );
}
