'use client';

import React from 'react';
import ArrowUpRight from '@/components/ui/ArrowUpRight';
import { scrollToEl } from '@/components/motion';

const LOOK = {
  olive: 'border-[#39471D] bg-[#39471D] text-white hover:border-[#55672E] hover:bg-[#55672E]',
  outline: 'border-gray-200 bg-white text-gray-900 hover:border-[#39471D] hover:text-[#39471D]',
  white: 'border-white bg-white text-[#39471D] hover:text-[#171A10]',
} as const;

/**
 * The section button: the pill the home already uses ("Discuss Your
 * Situation"), in its three grounds. An in-page anchor scrolls, the rest are
 * plain links; `onClick` takes over when a button does more than navigate.
 */
export default function Cta({
  href,
  look = 'olive',
  className = '',
  onClick,
  children,
}: {
  href: string;
  look?: keyof typeof LOOK;
  className?: string;
  onClick?: () => void;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      onClick={(e) => {
        if (!href.startsWith('#')) return;
        e.preventDefault();
        if (onClick) onClick();
        else scrollToEl(href);
      }}
      className={`group inline-flex items-center justify-center gap-2 rounded-full border px-6 py-3.5 text-center text-sm font-bold transition-colors ${LOOK[look]} ${className}`}
    >
      {children}
      <ArrowUpRight className="text-xs transition-transform group-hover:translate-x-0.5" />
    </a>
  );
}
