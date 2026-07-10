# BREAKFREE Blog

Two responsive pages for the BREAKFREE HIV & STI awareness platform
(breakfreeindia.org — a NACO / YRGCARE initiative), built with **Next.js 14
(App Router) + TypeScript + Tailwind CSS**.

- `/blog` — Blog listing page
- `/blog/[slug]` — Blog detail page

Visiting `/` redirects to `/blog`.

## Getting started

```bash
npm install
npm run dev      # http://localhost:3000  →  redirects to /blog
npm run build    # production build (also validates all dynamic routes)
npm start
```

Requires Node 18.17+.

## Project structure

```
app/
  layout.tsx              Root layout, fonts, metadata
  globals.css             Tailwind layers + prose/eyebrow helpers
  page.tsx                / → redirects to /blog
  blog/
    page.tsx              Listing page (hero, featured, spotlight, videos, topics)
    [slug]/page.tsx       Detail page (title band, body, author, comments, related)
components/blog/
  Header.tsx              Logo, nav, Support/Connect dropdowns, language switcher, Helpline 1097 badge
  Footer.tsx              About/Support links, socials, NACO/YRGCARE disclaimer
  YanaChatWidget.tsx      Fixed "YANA" (You Are Not Alone) chat assistant shell
  CategoryTag.tsx         Uppercase coral category label
  BlogCard.tsx            Reusable image + tag + title + excerpt + byline card
  AuthorByline.tsx        Avatar + name + date
  PillButton.tsx          Amber / coral / outline rounded CTA with optional arrow
  FeaturedSection.tsx     Featured post (prev/next) + search + categories sidebar
  ShareRow.tsx            Share label + divider + social icons (full & compact)
  CommentThread.tsx       "Leave a Reply" form + nested comment thread
lib/
  posts.ts                Post type, seed data, and CMS-swap-ready accessors
public/images/            Local SVG placeholders (covers + avatars)
tailwind.config.ts        Design tokens (colors, fonts, radii, hero gradient)
```

## Design tokens

All brand tokens live in [`tailwind.config.ts`](tailwind.config.ts):

- **Colors:** `cream`, `peach`, `coral`, `coralDark`, `amber`, `teal`, `ink`,
  `charcoal`, `bodyGray`, `hairline`
- **Fonts:** `font-heading` (Poppins), `font-body` (Inter) — loaded via Google
  Fonts in `globals.css`
- **Radii:** `rounded-pill` (999px), `rounded-card` (16px)
- **Hero gradient:** `bg-hero-gradient` (the shared radial-gradient cream wash)

## What's mocked vs. what needs a real CMS/API

Everything data-shaped reads through `lib/posts.ts`, so wiring a CMS is
localised. The following are **placeholders** to replace before production:

| Area | Current (mock) | Needs |
| --- | --- | --- |
| Posts | `posts` array in `lib/posts.ts` | Fetch from headless CMS. Swap the bodies of `getAllPosts` / `getPostBySlug` / `getRelatedPosts` — signatures stay the same. |
| Article body | `body` stored as an HTML string, rendered with `dangerouslySetInnerHTML` | Sanitise CMS HTML, or render structured/MDX content. Do **not** inject unsanitised user HTML. |
| Images | Local SVG placeholders in `/public/images` | Real photography. See "Image swap" below. |
| Blog search | Input in `FeaturedSection.tsx` (no-op submit) | Wire to a search endpoint / route with `?q=`. |
| Category & topic links | `/blog?category=…` / `?topic=…` | Implement filtered listing (read `searchParams`). |
| Comments | `mockComments` in `CommentThread.tsx`; form submit is a no-op | Persist to a comments service; add auth/moderation/spam protection. |
| Reply / share / video play buttons | Visual only | Wire to real actions (reply box, Web Share API, video embeds). |
| YANA chat | UI shell; input submit is a no-op | Connect to a real assistant/API endpoint. |
| Language switcher | Local state only | Wire to i18n routing (e.g. `next-intl`) and real translations. |
| Videos / "Healthy Life" / topics sections | Static arrays in `app/blog/page.tsx` | Drive from CMS collections. |

### Image swap

`next/image` is used everywhere with responsive `sizes`. For zero-config local
preview, `next.config.js` sets `images.unoptimized: true` so the SVG
placeholders render directly.

To move to real images:

1. Drop raster files into `/public/images/...` (or point `coverImage`/`avatar`
   at a CMS URL), and add the host to `images.remotePatterns` in
   `next.config.js` (`images.unsplash.com` is already listed).
2. Remove `images.unoptimized: true` to re-enable the Next.js image optimizer.

Each post in `lib/posts.ts` carries an `unsplash` field with a suggested photo.
Suggested Unsplash sources (append `?auto=format&fit=crop&w=1200&q=70`):

- Disclosure — https://images.unsplash.com/photo-1516585427167-9f4af9627e6c
- U=U / Living well — https://images.unsplash.com/photo-1579154204601-01588f351e67
- PrEP & PEP — https://images.unsplash.com/photo-1607619056574-7b8d3ee536b2
- Mental wellness — https://images.unsplash.com/photo-1499209974431-9daddcb0d909
- STI prevention — https://images.unsplash.com/photo-1585435557343-3b092031a831
- Relationships — https://images.unsplash.com/photo-1494774157365-9e04c6720e47
- Community — https://images.unsplash.com/photo-1521737604893-d14cc237f11d
- Youth & education — https://images.unsplash.com/photo-1531482615713-2afd69097998

## Accessibility & responsiveness

- Semantic landmarks (`header`, `main`, `article`, `aside`, `footer`), alt text
  on all images, labelled form controls, `aria-expanded`/`aria-label` on
  interactive controls, and a visible focus-friendly colour system.
- Layouts collapse 3-col → 1-col at `md`. The video list and Common Topics rails
  use horizontal `scroll-snap` on mobile.

## Notes on tone

Copy is intentionally supportive, non-judgemental and stigma-free, matching
BREAKFREE's voice. All content here is illustrative placeholder copy and is not
medical advice.
