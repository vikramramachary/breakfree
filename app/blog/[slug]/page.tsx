import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { getAllPosts, getPostBySlug, getRelatedPosts } from '@/lib/posts';
import Header from '@/components/blog/Header';
import Footer from '@/components/blog/Footer';
import YanaChatWidget from '@/components/blog/YanaChatWidget';
import CategoryTag from '@/components/blog/CategoryTag';
import ShareRow from '@/components/blog/ShareRow';
import CommentThread from '@/components/blog/CommentThread';

type Params = { slug: string };

// Pre-render every post at build time (CMS-swap-ready).
export function generateStaticParams(): Params[] {
  return getAllPosts().map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: { params: Params }): Metadata {
  const post = getPostBySlug(params.slug);
  if (!post) return { title: 'Post not found' };
  return {
    title: post.title,
    description: post.excerpt,
    openGraph: { title: post.title, description: post.excerpt, images: [post.coverImage] },
  };
}

export default function BlogDetailPage({ params }: { params: Params }) {
  const post = getPostBySlug(params.slug);
  if (!post) notFound();

  const related = getRelatedPosts(post.slug, 3);

  return (
    <>
      <Header />

      <main>
        {/* 1. Title band */}
        <section className="bg-hero-gradient">
          <div className="mx-auto max-w-prose px-4 py-14 text-center md:py-16">
            <div className="flex items-center justify-center gap-3">
              <CategoryTag>{post.category}</CategoryTag>
              <span className="h-1 w-1 rounded-full bg-bodyGray" aria-hidden="true" />
              <time className="text-[13px] text-bodyGray">{post.date}</time>
            </div>
            <h1 className="mt-4 font-heading text-[34px] font-bold leading-tight text-ink md:text-[42px]">
              {post.title}
            </h1>
          </div>
        </section>

        {/* 2. Full-width cover image */}
        <div className="mx-auto max-w-shell px-4 md:px-6">
          <div className="relative -mt-2 aspect-[16/8] overflow-hidden rounded-card md:aspect-[16/7]">
            <Image
              src={post.coverImage}
              alt={post.title}
              fill
              priority
              sizes="(max-width: 1180px) 100vw, 1180px"
              className="object-cover"
            />
          </div>
        </div>

        {/* 3. Article body */}
        <article className="mx-auto max-w-prose px-4 py-12 md:py-14">
          <div
            className="prose-breakfree"
            dangerouslySetInnerHTML={{ __html: post.body }}
          />

          {/* Pull-quote with accent bar */}
          {post.pullQuote && (
            <blockquote className="my-10 border-l-4 border-coral bg-peach/50 py-5 pl-6 pr-4">
              <p className="font-heading text-[22px] font-medium italic leading-snug text-ink">
                “{post.pullQuote}”
              </p>
            </blockquote>
          )}

          {/* 4. Share row */}
          <div className="mt-10 border-t border-hairline pt-6">
            <ShareRow />
          </div>

          {/* 5. Author card */}
          <div className="mt-10 flex flex-col gap-4 rounded-card bg-cream p-6 ring-1 ring-hairline sm:flex-row sm:items-start">
            <Image
              src={post.author.avatar}
              alt={`Portrait of ${post.author.name}`}
              width={72}
              height={72}
              className="h-[72px] w-[72px] shrink-0 rounded-full object-cover"
            />
            <div>
              <p className="eyebrow text-coral">Written by</p>
              <p className="mt-1 font-heading text-[18px] font-semibold text-ink">
                {post.author.name}
              </p>
              <p className="text-[14px] text-bodyGray">{post.author.role}</p>
              <p className="mt-2 text-[15px] leading-relaxed text-charcoal">{post.author.bio}</p>
            </div>
          </div>

          {/* 6. Comments */}
          <CommentThread count={post.commentsCount} />
        </article>

        {/* 7. Related posts */}
        <section className="bg-peach py-16">
          <div className="mx-auto max-w-shell px-4 md:px-6">
            <div className="mb-8 border-l-4 border-coral pl-4">
              <p className="eyebrow text-coral">Keep reading</p>
              <h2 className="mt-1 font-heading text-[28px] font-bold text-ink">Related stories</h2>
            </div>

            <ul className="space-y-5">
              {related.map((r) => (
                <li key={r.slug}>
                  <article className="flex flex-col gap-5 rounded-card bg-white p-4 ring-1 ring-hairline sm:flex-row sm:items-center">
                    <Link
                      href={`/blog/${r.slug}`}
                      className="relative aspect-[16/10] w-full shrink-0 overflow-hidden rounded-lg sm:h-32 sm:w-52"
                    >
                      <Image
                        src={r.coverImage}
                        alt={r.title}
                        fill
                        sizes="(max-width: 640px) 100vw, 208px"
                        className="object-cover"
                      />
                    </Link>
                    <div className="flex-1">
                      <CategoryTag className="mb-1.5">{r.category}</CategoryTag>
                      <h3 className="font-heading text-[19px] font-semibold leading-snug text-ink">
                        <Link href={`/blog/${r.slug}`} className="hover:text-coral">
                          {r.title}
                        </Link>
                      </h3>
                      <p className="mt-1.5 line-clamp-2 text-[14px] text-bodyGray">{r.excerpt}</p>

                      <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                        <Link
                          href={`/blog/${r.slug}`}
                          className="text-[14px] font-semibold text-coral hover:text-coralDark"
                        >
                          Continue reading →
                        </Link>
                        <div className="flex items-center gap-4">
                          <span className="flex items-center gap-1.5 text-[13px] text-bodyGray">
                            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                              <path
                                d="M21 12a8 8 0 0 1-8 8H4l2-3a8 8 0 1 1 15-5z"
                                stroke="currentColor"
                                strokeWidth="1.6"
                                strokeLinejoin="round"
                              />
                            </svg>
                            {r.commentsCount}
                          </span>
                          <ShareRow compact />
                        </div>
                      </div>
                    </div>
                  </article>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>

      <Footer />
      <YanaChatWidget />
    </>
  );
}
