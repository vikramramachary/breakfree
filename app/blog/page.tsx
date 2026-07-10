import Image from 'next/image';
import Link from 'next/link';
import type { Metadata } from 'next';
import { getAllPosts, CATEGORIES } from '@/lib/posts';
import Header from '@/components/blog/Header';
import Footer from '@/components/blog/Footer';
import YanaChatWidget from '@/components/blog/YanaChatWidget';
import BlogCard from '@/components/blog/BlogCard';
import CategoryTag from '@/components/blog/CategoryTag';
import FeaturedSection from '@/components/blog/FeaturedSection';
import PillButton from '@/components/blog/PillButton';

export const metadata: Metadata = {
  title: 'Blog — Stories, insights & resources for living well',
  description:
    'Supportive, stigma-free stories and resources on HIV, STIs, prevention, treatment, mental health and community from BREAKFREE.',
};

// Static content for the video + "healthy life" + topics sections. These are
// presentational; swap for CMS-driven collections when available.
const videos = [
  { title: 'What does U=U actually mean? (2 min explainer)', duration: '2:14', thumb: '/images/posts/uequalsu.svg' },
  { title: 'Talking to your doctor about PrEP', duration: '4:38', thumb: '/images/posts/prep.svg' },
  { title: 'A day in the life: living well with HIV', duration: '6:02', thumb: '/images/posts/community.svg' },
  { title: 'Myth-busting: how HIV is (and is not) passed on', duration: '3:27', thumb: '/images/posts/sti.svg' },
];

const healthyLife = [
  {
    title: 'Small habits, steady wellbeing',
    text: 'Living well is built from little routines — taking medication on time, moving your body, sleeping enough, and being gentle with yourself on hard days.',
    image: '/images/posts/anxiety.svg',
  },
  {
    title: 'Nourish your body and mind',
    text: 'Balanced meals, staying hydrated and regular check-ups all support your immune health. So does looking after your mental wellbeing — they go hand in hand.',
    image: '/images/posts/community.svg',
  },
];

const topics = [
  { label: 'HIV/AIDS', image: '/images/posts/uequalsu.svg' },
  { label: 'Awareness', image: '/images/posts/community.svg' },
  { label: 'Syphilis', image: '/images/posts/sti.svg' },
  { label: 'Prevention', image: '/images/posts/prep.svg' },
  { label: 'Testing', image: '/images/posts/disclosure.svg' },
  { label: 'Mental Health', image: '/images/posts/anxiety.svg' },
  { label: 'Relationships', image: '/images/posts/intimacy.svg' },
  { label: 'Youth', image: '/images/posts/youth.svg' },
];

export default function BlogListingPage() {
  const posts = getAllPosts();
  const featured = posts.slice(0, 3);
  const spotlight = posts.slice(3, 6);

  return (
    <>
      <Header />

      <main>
        {/* 1. Hero band */}
        <section className="bg-hero-gradient">
          <div className="mx-auto max-w-shell px-4 py-16 text-center md:px-6 md:py-20">
            <p className="eyebrow text-coral">Our Blogs</p>
            <h1 className="mx-auto mt-3 max-w-3xl font-heading text-[36px] font-bold leading-tight text-ink md:text-[44px]">
              Stories, insights &amp; resources for living well
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-[17px] leading-relaxed text-charcoal/80">
              Honest, judgement-free writing on HIV, STIs, prevention, treatment, mental
              health and community — because knowledge is power, and you are never alone.
            </p>
          </div>
        </section>

        {/* 2. Featured + sidebar */}
        <FeaturedSection featured={featured} categories={CATEGORIES} />

        {/* 3. Breakfree Spotlight */}
        <section className="bg-peach py-16">
          <div className="mx-auto max-w-shell px-4 md:px-6">
            <div className="mb-8 border-l-4 border-coral pl-4">
              <p className="eyebrow text-coral">Breakfree Spotlight</p>
              <h2 className="mt-1 font-heading text-[28px] font-bold text-ink">
                Editor&apos;s picks this month
              </h2>
            </div>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {spotlight.map((post) => (
                <BlogCard
                  key={post.slug}
                  post={post}
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
              ))}
            </div>
          </div>
        </section>

        {/* 4. Breakfree Videos (dark band) */}
        <section className="bg-ink py-16 text-cream">
          <div className="mx-auto max-w-shell px-4 md:px-6">
            <div className="mb-8">
              <p className="eyebrow text-amber">Breakfree Videos</p>
              <h2 className="mt-1 font-heading text-[28px] font-bold text-cream">
                Watch, learn &amp; feel supported
              </h2>
            </div>

            <div className="grid gap-8 lg:grid-cols-[1.6fr_1fr]">
              {/* Main player */}
              <div>
                <div className="relative aspect-video overflow-hidden rounded-card">
                  <Image
                    src={videos[0].thumb}
                    alt={videos[0].title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 60vw"
                    className="object-cover"
                  />
                  <button
                    aria-label={`Play video: ${videos[0].title}`}
                    className="absolute inset-0 flex items-center justify-center bg-black/30 transition hover:bg-black/40"
                  >
                    <span className="flex h-16 w-16 items-center justify-center rounded-full bg-coral text-white shadow-lg">
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                        <path d="M8 5v14l11-7z" />
                      </svg>
                    </span>
                  </button>
                </div>
                <p className="mt-4 font-heading text-[18px] font-semibold text-cream">
                  {videos[0].title}
                </p>
                <p className="mt-1 text-[14px] text-cream/70">
                  A short, friendly explainer to watch whenever you have a couple of minutes.
                </p>
              </div>

              {/* Stacked list — horizontal scroll on mobile */}
              <ul className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 no-scrollbar lg:flex-col lg:gap-4 lg:overflow-visible lg:pb-0">
                {videos.map((v) => (
                  <li
                    key={v.title}
                    className="flex w-[260px] shrink-0 snap-start gap-3 rounded-card bg-white/5 p-2 ring-1 ring-white/10 lg:w-auto"
                  >
                    <div className="relative aspect-[4/3] w-28 shrink-0 overflow-hidden rounded-lg">
                      <Image src={v.thumb} alt={v.title} fill sizes="112px" className="object-cover" />
                      <span className="absolute inset-0 flex items-center justify-center">
                        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-black/50 text-white">
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                            <path d="M8 5v14l11-7z" />
                          </svg>
                        </span>
                      </span>
                    </div>
                    <div className="flex flex-col justify-center">
                      <p className="text-[14px] font-medium leading-snug text-cream">{v.title}</p>
                      <p className="mt-1 text-[12px] text-cream/60">{v.duration}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* 5. Let's Start to Healthy Life — alternating rows */}
        <section className="py-16">
          <div className="mx-auto max-w-shell px-4 md:px-6">
            <div className="mb-10 text-center">
              <p className="eyebrow text-coral">Let&apos;s Start to Healthy Life</p>
              <h2 className="mt-1 font-heading text-[28px] font-bold text-ink">
                Simple steps toward feeling well
              </h2>
            </div>

            <div className="space-y-14">
              {healthyLife.map((row, i) => (
                <div
                  key={row.title}
                  className={`grid items-center gap-8 md:grid-cols-2 ${
                    i % 2 === 1 ? 'md:[&>div:first-child]:order-2' : ''
                  }`}
                >
                  <div className="relative aspect-[4/3] overflow-hidden rounded-card">
                    <Image
                      src={row.image}
                      alt={row.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <h3 className="font-heading text-[22px] font-semibold text-ink">{row.title}</h3>
                    <p className="mt-3 text-[16px] leading-relaxed text-bodyGray">{row.text}</p>
                    <div className="mt-5">
                      <PillButton href="/blog" variant="outline" withArrow>
                        Read more
                      </PillButton>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 6. Common Topics — horizontal scroll tiles */}
        <section className="pb-20">
          <div className="mx-auto max-w-shell px-4 md:px-6">
            <div className="mb-6 border-l-4 border-coral pl-4">
              <p className="eyebrow text-coral">Common Topics</p>
              <h2 className="mt-1 font-heading text-[28px] font-bold text-ink">
                Explore by theme
              </h2>
            </div>
            <ul className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-3 no-scrollbar">
              {topics.map((t) => (
                <li key={t.label} className="shrink-0 snap-start">
                  <Link
                    href={`/blog?topic=${encodeURIComponent(t.label)}`}
                    className="group relative block h-44 w-56 overflow-hidden rounded-card"
                  >
                    <Image
                      src={t.image}
                      alt={t.label}
                      fill
                      sizes="224px"
                      className="object-cover transition duration-300 group-hover:scale-105"
                    />
                    <span className="absolute inset-0 bg-gradient-to-t from-ink/70 to-transparent" />
                    <span className="absolute bottom-3 left-3 font-heading text-[15px] font-semibold uppercase tracking-wide text-white">
                      {t.label}
                    </span>
                  </Link>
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
