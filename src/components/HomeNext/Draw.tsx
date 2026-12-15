'use client';

import React, { useEffect, useRef } from 'react';

/**
 * The box a drawing sits in. Marks itself `data-seen` the first time it is on
 * screen, which is what plays the entrances in styles/home-next.css.
 *
 * Scenery by default; `label` gives it one spoken description instead.
 */
export default function Draw({
  className = '',
  label,
  children,
}: {
  className?: string;
  label?: string;
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        /* Seen, or already scrolled past by a jump. */
        if (!entry.isIntersecting && entry.boundingClientRect.top > 0) return;
        el.setAttribute('data-seen', '');
        io.disconnect();
      },
      { threshold: 0.35 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`hn-draw ${className}`}
      {...(label ? { role: 'img', 'aria-label': label } : { 'aria-hidden': true })}
    >
      {children}
    </div>
  );
}
