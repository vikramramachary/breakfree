// ---------------------------------------------------------------------------
// BREAKFREE blog — mock data source.
//
// This is a stand-in for a real CMS/API. The shape below (`Post`) is what a
// CMS integration should return, so components read from `posts` and are
// swap-ready: replace `getAllPosts` / `getPostBySlug` with real fetches and
// nothing in the UI needs to change.
//
// Cover images and avatars point at local SVG placeholders in
// /public/images. Suggested real photography (Unsplash) is listed in
// README.md and in the `unsplash` field on each post for easy swap-in.
// ---------------------------------------------------------------------------

export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  coverImage: string;
  date: string; // human-readable, e.g. "June 24, 2026"
  author: {
    name: string;
    role: string;
    avatar: string;
    bio: string;
  };
  body: string; // simple HTML-ish string rendered by the detail page
  pullQuote?: string;
  commentsCount: number;
  /** Suggested Unsplash source to swap the local placeholder for. */
  unsplash?: string;
};

export const CATEGORIES = [
  'Navigating Disclosure',
  'Living Well with HIV',
  'Prevention & Treatment',
  'Mental Health & Wellness',
  'STI Prevention',
  'Relationships & Intimacy',
  'Community Support',
  'Youth & Education',
] as const;

const authors = {
  meera: {
    name: 'Dr. Meera Krishnan',
    role: 'Counsellor, YRGCARE',
    avatar: '/images/avatars/meera.svg',
    bio: 'Meera is a counsellor with over a decade of experience supporting people living with HIV. She writes about disclosure, stigma and everyday resilience.',
  },
  arjun: {
    name: 'Arjun Nair',
    role: 'Peer Educator, BREAKFREE',
    avatar: '/images/avatars/arjun.svg',
    bio: 'Arjun is a peer educator and community organiser. He believes lived experience is the most powerful teacher of all.',
  },
  fatima: {
    name: 'Dr. Fatima Sheikh',
    role: 'Public Health Physician',
    avatar: '/images/avatars/fatima.svg',
    bio: 'Fatima works in HIV prevention and sexual health. She is passionate about making clinical guidance clear, kind and jargon-free.',
  },
  priya: {
    name: 'Priya Menon',
    role: 'Mental Health Advocate',
    avatar: '/images/avatars/priya.svg',
    bio: 'Priya is a mental health advocate who writes about anxiety, self-compassion and finding steady ground after a diagnosis.',
  },
};

export const posts: Post[] = [
  {
    slug: 'gentle-guide-to-disclosure',
    title: 'Telling Someone You Love: A Gentle Guide to Disclosure',
    excerpt:
      'Deciding who to tell, when and how is deeply personal. Here is a compassionate, no-pressure way to think it through — on your own terms.',
    category: 'Navigating Disclosure',
    coverImage: '/images/posts/disclosure.svg',
    date: 'June 24, 2026',
    author: authors.meera,
    pullQuote:
      'You are never obligated to share your status to be worthy of love. Disclosure is a choice, not a debt.',
    commentsCount: 12,
    unsplash: 'https://images.unsplash.com/photo-1516585427167-9f4af9627e6c',
    body: `<p class="lead">There is no single right moment to tell someone you love that you are living with HIV. There is only your moment — the one that feels safe, considered and true to you.</p>
<p>Disclosure can feel like standing at the edge of something. Many people describe a mix of relief and fear all at once. Both feelings are valid. The good news is that you get to set the pace, choose the setting, and decide how much to share.</p>
<h2>Start with why, not when</h2>
<p>Before thinking about timing, it can help to gently ask yourself what you hope for from the conversation. Closeness? Honesty? Practical planning around prevention? Your reasons will shape how — and whether — you approach it.</p>
<p>Remember: modern treatment means that when your viral load is undetectable, HIV is untransmittable. Knowing the facts can steady you, and can reassure the person you are telling.</p>
<h2>Choose a moment that protects you</h2>
<ul>
<li>Pick a private, unhurried setting where you both feel at ease.</li>
<li>Have a trusted friend, counsellor or the Helpline (1097) available afterwards.</li>
<li>It is okay to write down what you want to say, or to share resources instead of facts you find hard to voice.</li>
</ul>
<h2>Their first reaction is not the whole story</h2>
<p>People sometimes need time to absorb news, especially if they carry old myths about HIV. A pause is not a rejection. Offer them space, reliable information, and an invitation to ask questions when they are ready.</p>
<p>And if a conversation does not go the way you hoped — that is a reflection of stigma, not of your worth. You deserve relationships built on respect and care.</p>`,
  },
  {
    slug: 'what-u-equals-u-really-means',
    title: 'Undetectable = Untransmittable: What U=U Really Means',
    excerpt:
      'Three letters that changed everything. Here is the science behind U=U, in plain language, and why it matters for your life and relationships.',
    category: 'Living Well with HIV',
    coverImage: '/images/posts/uequalsu.svg',
    date: 'June 18, 2026',
    author: authors.fatima,
    pullQuote:
      'When you stay on treatment and reach an undetectable viral load, you cannot pass HIV on through sex. That is not hope — it is evidence.',
    commentsCount: 27,
    unsplash: 'https://images.unsplash.com/photo-1579154204601-01588f351e67',
    body: `<p class="lead">U=U stands for Undetectable equals Untransmittable. It means that a person living with HIV who takes their medication as prescribed and maintains an undetectable viral load cannot transmit HIV to their sexual partners.</p>
<p>This is one of the most important public-health findings of our time, confirmed by large international studies following thousands of couples over many years.</p>
<h2>What does "undetectable" mean?</h2>
<p>Antiretroviral therapy (ART) lowers the amount of HIV in your blood. When the level drops so low that a standard test cannot detect it, your viral load is called undetectable. For most people this happens within about six months of starting treatment.</p>
<h2>Why U=U is life-changing</h2>
<ul>
<li>It removes the fear of transmitting HIV to a partner.</li>
<li>It challenges stigma with clear, reassuring science.</li>
<li>It supports informed, confident decisions about intimacy and family.</li>
</ul>
<h2>Staying undetectable</h2>
<p>The key is consistency: take your medication as prescribed and keep your regular check-ups. If you ever struggle with adherence, talk to your care team or call 1097 — support is there, no judgement.</p>`,
  },
  {
    slug: 'prep-pep-and-you',
    title: 'PrEP, PEP & You: Understanding Your Prevention Options',
    excerpt:
      'Prevention is not one-size-fits-all. Learn how PrEP and PEP work, who they are for, and how to talk to a provider about the right fit for you.',
    category: 'Prevention & Treatment',
    coverImage: '/images/posts/prep.svg',
    date: 'June 11, 2026',
    author: authors.fatima,
    commentsCount: 8,
    unsplash: 'https://images.unsplash.com/photo-1607619056574-7b8d3ee536b2',
    body: `<p class="lead">Today there are more ways than ever to protect yourself from HIV. Two of the most powerful are PrEP and PEP — and understanding the difference puts you in control.</p>
<h2>PrEP: before exposure</h2>
<p>PrEP (pre-exposure prophylaxis) is medication taken by HIV-negative people to prevent infection. Taken consistently, it reduces the risk of getting HIV from sex by around 99%.</p>
<h2>PEP: after a possible exposure</h2>
<p>PEP (post-exposure prophylaxis) is an emergency course of medication started within 72 hours of a possible exposure. The sooner it is started, the better it works.</p>
<h2>Which is right for you?</h2>
<ul>
<li>Consider PrEP if you may have ongoing exposure risk.</li>
<li>Consider PEP if you have had a single, recent possible exposure.</li>
<li>A provider can help you weigh options confidentially — call 1097 to find a clinic near you.</li>
</ul>
<p>Prevention works best when it fits your real life. There is no wrong question to ask.</p>`,
  },
  {
    slug: 'managing-anxiety-after-diagnosis',
    title: 'Managing Anxiety After a New Diagnosis',
    excerpt:
      'A new diagnosis can bring a wave of worry. These gentle, practical steps can help you find steadier ground, one day at a time.',
    category: 'Mental Health & Wellness',
    coverImage: '/images/posts/anxiety.svg',
    date: 'June 4, 2026',
    author: authors.priya,
    pullQuote:
      'Anxiety is not a sign that you are failing to cope. It is your mind asking for care. Give it some.',
    commentsCount: 19,
    unsplash: 'https://images.unsplash.com/photo-1499209974431-9daddcb0d909',
    body: `<p class="lead">In the days after a diagnosis, it is completely normal to feel anxious, overwhelmed or numb. Your mind is adjusting to new information about your health and your future.</p>
<h2>Name what you are feeling</h2>
<p>Anxiety often shrinks when we put words to it. Try writing down your worries, or speak them aloud to someone you trust. You may notice that some fears are based on outdated ideas about HIV that are no longer true.</p>
<h2>Small anchors for hard days</h2>
<ul>
<li>Slow breathing — in for four counts, out for six.</li>
<li>One reliable source of information instead of endless searching.</li>
<li>A short walk, a warm drink, a message to a friend.</li>
</ul>
<h2>When to reach for support</h2>
<p>If anxiety is affecting your sleep, appetite or daily life, please talk to a counsellor. The Helpline (1097) can connect you to confidential support. Reaching out is a strength, not a weakness.</p>`,
  },
  {
    slug: 'beyond-condoms-sti-prevention',
    title: 'Beyond Condoms: A Practical Guide to STI Prevention',
    excerpt:
      'Condoms are brilliant — and they are not the only tool. Here is a fuller picture of how to protect your sexual health with confidence.',
    category: 'STI Prevention',
    coverImage: '/images/posts/sti.svg',
    date: 'May 28, 2026',
    author: authors.fatima,
    commentsCount: 6,
    unsplash: 'https://images.unsplash.com/photo-1585435557343-3b092031a831',
    body: `<p class="lead">Sexually transmitted infections are common, treatable and nothing to be ashamed of. Protecting yourself is about layering a few simple habits — not fear.</p>
<h2>The toolkit</h2>
<ul>
<li><strong>Barrier methods:</strong> condoms and dental dams reduce the risk of many STIs.</li>
<li><strong>Regular testing:</strong> many STIs have no symptoms, so routine checks are key.</li>
<li><strong>Vaccination:</strong> vaccines exist for infections such as HPV and hepatitis B.</li>
<li><strong>Open conversations:</strong> talking with partners about testing is a form of care.</li>
</ul>
<h2>Testing is self-care</h2>
<p>Getting tested regularly means you can catch and treat infections early. It is one of the kindest things you can do for yourself and your partners.</p>
<p>Free, confidential testing is available at many clinics. Call 1097 to find one near you.</p>`,
  },
  {
    slug: 'intimacy-without-fear',
    title: 'Intimacy Without Fear: Serodiscordant Relationships',
    excerpt:
      'When one partner is living with HIV and the other is not, love and closeness are absolutely possible. Here is how couples thrive together.',
    category: 'Relationships & Intimacy',
    coverImage: '/images/posts/intimacy.svg',
    date: 'May 20, 2026',
    author: authors.meera,
    pullQuote:
      'A serodiscordant relationship is not a risk to be managed — it is a partnership to be nurtured, like any other.',
    commentsCount: 15,
    unsplash: 'https://images.unsplash.com/photo-1494774157365-9e04c6720e47',
    body: `<p class="lead">A serodiscordant relationship — where one partner is HIV-positive and the other is HIV-negative — can be as loving, intimate and lasting as any relationship.</p>
<h2>The science that sets you free</h2>
<p>With U=U, a partner who is on treatment and undetectable cannot transmit HIV. For couples who want extra reassurance, PrEP for the HIV-negative partner adds another layer of protection.</p>
<h2>Talking openly</h2>
<p>Honest conversations about testing, treatment and feelings build trust. It is okay to name your fears — naming them often makes them smaller.</p>
<h2>Building a shared plan</h2>
<ul>
<li>Attend appointments together if you both want to.</li>
<li>Learn the facts as a team so myths lose their power.</li>
<li>Lean on couples counselling or peer support when you need it.</li>
</ul>
<p>You deserve a relationship full of closeness, not fear.</p>`,
  },
  {
    slug: 'you-are-not-alone',
    title: 'You Are Not Alone: Finding Your Support Network',
    excerpt:
      'Connection is medicine too. Here is how to find peers, groups and communities who understand — and why belonging matters so much.',
    category: 'Community Support',
    coverImage: '/images/posts/community.svg',
    date: 'May 12, 2026',
    author: authors.arjun,
    pullQuote:
      'The first time someone said "me too," I felt years of loneliness lift. That is what community does.',
    commentsCount: 21,
    unsplash: 'https://images.unsplash.com/photo-1521737604893-d14cc237f11d',
    body: `<p class="lead">Living well with HIV is not something you have to do alone. Across India, there are peer groups, community organisations and online spaces built on one simple idea: you belong.</p>
<h2>Why connection matters</h2>
<p>Peer support reduces isolation, improves treatment adherence and reminds us that our experiences are shared. Hearing "me too" can be profoundly healing.</p>
<h2>Ways to find your people</h2>
<ul>
<li>Ask your care team about local support groups.</li>
<li>Explore peer networks run by community organisations.</li>
<li>Join moderated online communities if in-person feels like too much right now.</li>
</ul>
<h2>Start where you are</h2>
<p>You do not have to share everything, or anything, before you are ready. Simply listening in a group can be a first step. When you want to reach out, the Helpline (1097) can point you toward welcoming spaces.</p>`,
  },
  {
    slug: 'talking-to-young-people',
    title: 'Talking to Young People About Sexual Health',
    excerpt:
      'Open, shame-free conversations keep young people safe. Here is how parents, teachers and mentors can create trust instead of fear.',
    category: 'Youth & Education',
    coverImage: '/images/posts/youth.svg',
    date: 'May 3, 2026',
    author: authors.arjun,
    commentsCount: 9,
    unsplash: 'https://images.unsplash.com/photo-1531482615713-2afd69097998',
    body: `<p class="lead">Young people are curious about their bodies and relationships — and they deserve honest, caring answers. Silence and shame do not keep them safe; knowledge does.</p>
<h2>Lead with openness</h2>
<p>You do not need to have every answer. What matters most is being approachable, calm and non-judgemental so that young people feel able to come to you.</p>
<h2>Focus on respect and consent</h2>
<ul>
<li>Frame sexual health as part of overall wellbeing.</li>
<li>Talk about consent, boundaries and mutual respect.</li>
<li>Share accurate information about prevention and testing.</li>
</ul>
<h2>Point them to trusted help</h2>
<p>Let young people know that confidential support exists — including the Helpline (1097) and youth-friendly clinics. Knowing where to turn is a lifelong skill.</p>`,
  },
];

// ---- CMS-swap-ready accessors --------------------------------------------
// Replace the bodies of these with real data fetching (e.g. fetch from a
// headless CMS) without changing any component that consumes them.

export function getAllPosts(): Post[] {
  return posts;
}

export function getPostBySlug(slug: string): Post | undefined {
  return posts.find((p) => p.slug === slug);
}

export function getRelatedPosts(slug: string, count = 3): Post[] {
  return posts.filter((p) => p.slug !== slug).slice(0, count);
}
