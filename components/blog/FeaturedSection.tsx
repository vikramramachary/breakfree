'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import type { Post } from '@/lib/posts';
import CategoryTag from './CategoryTag';
import AuthorByline from './AuthorByline';

type FeaturedSectionProps = {
  featured: Post[];
  categories: readonly string[];
};

// Featured post (with prev/next paging) + sidebar (search + categories).
export default function FeaturedSection({ featured, categories }: FeaturedSectionProps) {
  const [index, setIndex] = useState(0);
  const post = featured[index];

  const go = (dir: number) => {
    setIndex((i) => (i + dir + featured.length) % featured.length);
  };

  return (
    <section className="mx-auto max-w-shell px-4 py-12 md:px-6" aria-label="Featured story">
      <div className="grid gap-10 lg:grid-cols-[1fr_320px]">
        {/* Featured post */}
        <article>
          <Link
            href={`/blog/${post.slug}`}
            className="relative block aspect-[16/9] overflow-hidden rounded-card"
          >
            <Image
              src={post.coverImage}
              alt={post.title}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 66vw"
              className="object-cover"
            />
          </Link>

          <div className="mt-5">
            <CategoryTag className="mb-3">{post.category}</CategoryTag>
            <h2 className="font-heading text-[28px] font-bold leading-tight text-ink md:text-[32px]">
              <Link href={`/blog/${post.slug}`} className="hover:text-coral">
                {post.title}
              </Link>
            </h2>
            <p className="mt-3 text-[16px] leading-relaxed text-bodyGray">{post.excerpt}</p>

            <div className="mt-5 flex items-center justify-between">
              <AuthorByline
                name={post.author.name}
                date={post.date}
                avatar={post.author.avatar}
                size="md"
              />
              <div className="flex gap-2">
                <button
                  onClick={() => go(-1)}
                  aria-label="Previous featured story"
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-hairline text-charcoal transition hover:border-coral hover:text-coral"
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path d="M15 6l-6 6 6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </button>
                <button
                  onClick={() => go(1)}
                  aria-label="Next featured story"
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-hairline text-charcoal transition hover:border-coral hover:text-coral"
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path d="M9 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </article>

        {/* Sidebar */}
        <aside className="flex flex-col gap-8">
          {/* Search */}
          <div>
            <label htmlFor="blog-search" className="eyebrow mb-3 block text-ink">
              Search
            </label>
            {/* TODO: wire search to a real query. */}
            <form onSubmit={(e) => e.preventDefault()} className="relative">
              <input
                id="blog-search"
                type="search"
                placeholder="Search articles…"
                className="w-full rounded-pill border border-hairline bg-white py-3 pl-4 pr-11 text-[15px] outline-none focus:border-coral"
              />
              <button
                type="submit"
                aria-label="Search"
                className="absolute right-1.5 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-coral text-white hover:bg-coralDark"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <circle cx="11" cy="11" r="6" stroke="currentColor" strokeWidth="2" />
                  <path d="M20 20l-3.5-3.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                </svg>
              </button>
            </form>
          </div>

          {/* Categories */}
          <div>
            <h3 className="eyebrow mb-3 text-ink">Categories</h3>
            <ul className="divide-y divide-hairline overflow-hidden rounded-card border border-hairline bg-white">
              {categories.map((cat) => (
                <li key={cat}>
                  <Link
                    href={`/blog?category=${encodeURIComponent(cat)}`}
                    className="flex items-center justify-between px-4 py-3 text-[15px] text-charcoal transition hover:bg-peach hover:text-coral"
                  >
                    <span>{cat}</span>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                      <path d="M9 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>
    </section>
  );
}
