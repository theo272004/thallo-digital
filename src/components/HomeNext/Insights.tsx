import React from 'react';
import { SplitReveal } from '@/components/motion';
import { focusOf, PHOTO_TINT, pictures, usePosts } from '@/components/Testimonials';
import { BLOG_URL } from '@/lib/site';
import Cta from './Cta';

/**
 * The three newest notes on the blog, in words: the title, a line or two, how
 * long it takes. Of the cover only a strip stays, behind the topic: whole, the
 * covers took the eye off the titles (16 December).
 */
export default function Insights() {
  const posts = usePosts().slice(0, 3);
  const pics = pictures(posts);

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
              className="lift group flex flex-col rounded-3xl border border-gray-200 bg-white p-3 shadow-[0_6px_20px_-8px_rgba(23,26,16,0.14)] transition-all duration-300"
            >
              <span className="relative flex h-20 items-end justify-end overflow-hidden rounded-2xl bg-[#39471D] p-3">
                <img
                  src={pics[i]}
                  alt=""
                  aria-hidden="true"
                  loading="lazy"
                  decoding="async"
                  style={{ objectPosition: focusOf(pics[i]) }}
                  className="absolute inset-0 h-full w-full select-none object-cover"
                />
                <span aria-hidden="true" className="absolute inset-0 opacity-25" style={{ background: PHOTO_TINT }} />
                <span className="relative rounded-full bg-white px-3 py-1 text-xs font-bold text-[#39471D]">
                  {a.badge}
                </span>
              </span>
              <span className="flex flex-1 flex-col px-4 pb-3 pt-5">
                <h3 className="mb-2.5 tracking-tight text-gray-900 text-balance transition-colors duration-300 group-hover:text-[#39471D]">
                  {a.title}
                </h3>
                <span className="mb-5 line-clamp-2 text-base font-medium leading-relaxed text-gray-500">{a.desc}</span>
                <span className="mt-auto text-sm font-medium text-gray-500">{a.read} read</span>
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
