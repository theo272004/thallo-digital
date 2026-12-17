'use client';

import React, { useEffect, useState } from 'react';

/**
 * For the review only: changes the heading face in place, so the options are
 * compared on the real page. The choice goes in the address (?letra=2), so a
 * link can open on one of them.
 */
const OPTIONS = [
  ['1', '1'],
  ['2', '2'],
  ['3', '3'],
  ['4', 'La de antes'],
] as const;

export default function FontSwitch() {
  const [font, setFont] = useState('1');

  useEffect(() => {
    const asked = new URLSearchParams(window.location.search).get('letra');
    // eslint-disable-next-line react-hooks/set-state-in-effect -- the address is only known in the browser
    if (asked && OPTIONS.some(([id]) => id === asked)) setFont(asked);
  }, []);

  useEffect(() => {
    document.querySelector('.home-next-page')?.setAttribute('data-letra', font);
  }, [font]);

  const pick = (id: string) => {
    setFont(id);
    window.history.replaceState(null, '', `?letra=${id}${window.location.hash}`);
  };

  return (
    <div className="fixed bottom-4 left-4 z-30 flex items-center gap-1 rounded-full border border-gray-200 bg-white p-1.5 pl-4 text-sm font-medium text-gray-500 shadow-[0_6px_20px_-8px_rgba(23,26,16,0.3)]">
      <span className="mr-1.5">Letra</span>
      {OPTIONS.map(([id, label]) => (
        <button
          key={id}
          type="button"
          aria-pressed={font === id}
          onClick={() => pick(id)}
          className={`h-8 min-w-8 cursor-pointer rounded-full px-2.5 font-bold transition-colors ${
            font === id ? 'bg-[#39471D] text-white' : 'text-gray-700 hover:bg-gray-100'
          }`}
        >
          {label}
        </button>
      ))}
    </div>
  );
}
