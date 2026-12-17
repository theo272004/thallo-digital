import React from 'react';
import { SplitReveal } from '@/components/motion';
import { usePosts } from '@/components/Testimonials';
import { BLOG_URL } from '@/lib/site';
import Cta from './Cta';

/**
 * The three newest notes on the blog, in words only: what it is about, the
 * title, a line or two, how long it takes. The covers went on 16 December; they
 * said nothing about the notes and took the eye off the titles.
 */
export default function Insights() {
  const posts = usePosts().slice(0, 3);

  return (
    <section id="blog" className="border-b border-gray-100 bg-[#F7F8F9]">
      <div className="mx-auto max-w-[90rem] px-6 xl:max-w-[min(90rem,80vw)]">
        <div className="mb-10 flex flex-wrap items-center justify-between gap-x-8 gap-y-5">
          <SplitReveal
            as="h2"
            className="font-sans text-4xl tracking-tight text-gray-900 sm:text-5xl"
            html="Latest Insights"
          />
          <Cta href={BLOG_URL} look="outline">
            View All Articles
          </Cta>
        </div>

        <div data-reveal="fade" className="grid grid-cols-1 gap-5 lg:grid-cols-3 lg:gap-6">
          {posts.map((a, i) => (
            <a
              key={i}
              href={a.href}
              className="lift group flex flex-col rounded-3xl border border-gray-200 bg-white p-7 transition-all duration-300 sm:p-8"
            >
              <span className="mb-5 self-start rounded-full border border-gray-200 px-3 py-1 text-xs font-bold text-[#39471D]">
                {a.badge}
              </span>
              <h3 className="mb-3 tracking-tight text-gray-900 text-balance transition-colors duration-300 group-hover:text-[#39471D]">
                {a.title}
              </h3>
              <span className="mb-6 line-clamp-2 text-base font-medium leading-relaxed text-gray-500">{a.desc}</span>
              <span className="mt-auto text-sm font-medium text-gray-500">{a.read} read</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
