import Link from 'next/link';

const aboutLinks = [
  { label: 'About BREAKFREE', href: '/about' },
  { label: 'Our Voices', href: '/our-voices' },
  { label: 'Risk Assessment', href: '/risk-assessment' },
  { label: 'Blog', href: '/blog' },
];

const supportLinks = [
  { label: 'Helpline 1097', href: 'tel:1097' },
  { label: 'Find a Clinic', href: '/support/clinics' },
  { label: 'Counselling', href: '/support/counselling' },
  { label: 'Contact Us', href: '/connect/contact' },
];

const socials = [
  {
    label: 'Facebook',
    href: '#',
    path: 'M15 3h-3a5 5 0 0 0-5 5v3H4v4h3v6h4v-6h3l1-4h-4V8a1 1 0 0 1 1-1h3z',
  },
  {
    label: 'Instagram',
    href: '#',
    path: 'M7 3h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4zm5 5a4 4 0 1 0 0 8 4 4 0 0 0 0-8zm5.5-.5h.01',
  },
  {
    label: 'YouTube',
    href: '#',
    path: 'M22 8a3 3 0 0 0-2.1-2.1C18 5.4 12 5.4 12 5.4s-6 0-7.9.5A3 3 0 0 0 2 8a31 31 0 0 0 0 8 3 3 0 0 0 2.1 2.1c1.9.5 7.9.5 7.9.5s6 0 7.9-.5A3 3 0 0 0 22 16a31 31 0 0 0 0-8zM10 15V9l5 3z',
  },
  {
    label: 'X',
    href: '#',
    path: 'M4 4l16 16M20 4L4 20',
  },
];

export default function Footer() {
  return (
    <footer className="border-t border-hairline bg-ink text-cream">
      <div className="mx-auto max-w-shell px-4 py-14 md:px-6">
        <div className="grid gap-10 md:grid-cols-4">
          {/* Brand + disclaimer */}
          <div className="md:col-span-2">
            <Link href="/" className="flex items-center gap-2">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-coral font-heading text-lg font-bold text-white">
                B
              </span>
              <span className="font-heading text-xl font-bold tracking-tight">
                BREAK<span className="text-coral">FREE</span>
              </span>
            </Link>
            <p className="mt-4 max-w-md text-[14px] leading-relaxed text-cream/70">
              A safe, stigma-free space for HIV &amp; STI awareness, prevention and
              support — because everyone deserves to live well and free.
            </p>
            <div className="mt-5 flex gap-3">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-cream transition hover:bg-coral"
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path
                      d={s.path}
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </a>
              ))}
            </div>
          </div>

          {/* About links */}
          <div>
            <h4 className="eyebrow mb-4 text-cream/60">About</h4>
            <ul className="space-y-2.5">
              {aboutLinks.map((l) => (
                <li key={l.label}>
                  <Link href={l.href} className="text-[14px] text-cream/80 hover:text-coral">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support links */}
          <div>
            <h4 className="eyebrow mb-4 text-cream/60">Support</h4>
            <ul className="space-y-2.5">
              {supportLinks.map((l) => (
                <li key={l.label}>
                  <Link href={l.href} className="text-[14px] text-cream/80 hover:text-coral">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* NACO / YRGCARE disclaimer */}
        <div className="mt-12 border-t border-white/10 pt-8">
          <p className="max-w-4xl text-[13px] leading-relaxed text-cream/60">
            BREAKFREE is an HIV &amp; STI awareness initiative supported by the National
            AIDS Control Organisation (NACO) and implemented in partnership with YRGCARE.
            Information on this site is for educational purposes only and is not a
            substitute for professional medical advice, diagnosis or treatment. Always
            seek the guidance of a qualified healthcare provider. All conversations and
            services are confidential. If you need immediate support, call the National
            AIDS Helpline on <a href="tel:1097" className="text-coral underline">1097</a>.
          </p>
          <p className="mt-6 text-[13px] text-cream/50">
            © {new Date().getFullYear()} BREAKFREE · NACO · YRGCARE. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
