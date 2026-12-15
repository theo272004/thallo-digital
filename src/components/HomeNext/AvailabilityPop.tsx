'use client';

import React, { useEffect, useState } from 'react';
import ArrowUpRight from '@/components/ui/ArrowUpRight';
import { scrollToEl } from '@/components/motion';

/**
 * The draft's availability note: slides in once the reader is 40% down, and
 * stays closed for the visit after being closed. It steps aside while the form
 * is on screen, which is where it sends people and, on a phone, what it would
 * cover.
 */
const KEY = 'thalloPopClosed';

export default function AvailabilityPop() {
  const [reached, setReached] = useState(false);
  const [atForm, setAtForm] = useState(false);
  const [closed, setClosed] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const depth = (window.scrollY + window.innerHeight) / document.documentElement.scrollHeight;
      if (depth <= 0.4) return;
      let was = false;
      try {
        was = sessionStorage.getItem(KEY) === '1';
      } catch {}
      if (was) setClosed(true);
      else setReached(true);
      window.removeEventListener('scroll', onScroll);
    };
    window.addEventListener('scroll', onScroll, { passive: true });

    const form = document.getElementById('contact');
    const io = new IntersectionObserver(([entry]) => setAtForm(entry.isIntersecting));
    if (form) io.observe(form);
    return () => {
      window.removeEventListener('scroll', onScroll);
      io.disconnect();
    };
  }, []);

  const close = () => {
    setClosed(true);
    try {
      sessionStorage.setItem(KEY, '1');
    } catch {}
  };

  const on = reached && !atForm && !closed;

  return (
    <aside
      aria-label="Client availability"
      aria-hidden={!on}
      className={`fixed bottom-4 right-4 z-40 w-[min(21.5rem,calc(100vw-2rem))] rounded-3xl border border-gray-200 bg-white p-6 shadow-[0_12px_40px_-12px_rgba(23,26,16,0.28)] transition-[opacity,transform,visibility] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] sm:bottom-6 sm:right-6 ${
        on ? 'visible translate-y-0 opacity-100' : 'invisible translate-y-4 opacity-0'
      }`}
    >
      <button
        type="button"
        onClick={close}
        aria-label="Close"
        className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full border border-gray-200 text-gray-500 transition-colors hover:border-[#39471D] hover:text-[#39471D]"
      >
        <svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true">
          <path d="M18 6 6 18M6 6l12 12" />
        </svg>
      </button>
      <p className="mb-2 pr-10 text-lg font-bold leading-snug tracking-tight text-gray-900">
        Thinking about working together?
      </p>
      <p className="text-sm font-medium leading-relaxed text-gray-500">
        To protect the quality of our work, we only open a few spots for new clients each month. If we feel like a good
        fit, reaching out early is the best way to secure your place.
      </p>
      <a
        href="#contact"
        onClick={(e) => {
          e.preventDefault();
          close();
          scrollToEl('#contact');
        }}
        className="group mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-[#39471D]"
      >
        Save my spot
        <ArrowUpRight className="text-xs transition-transform group-hover:translate-x-0.5" />
      </a>
    </aside>
  );
}
