'use client';

import Link from 'next/link';
import { useState } from 'react';

const primaryNav = [
  { label: 'Home', href: '/' },
  { label: 'About Us', href: '/about' },
  { label: 'Risk Assessment', href: '/risk-assessment' },
];

const dropdowns = [
  {
    label: 'Support',
    items: [
      { label: 'Helpline 1097', href: 'tel:1097' },
      { label: 'Find a Clinic', href: '/support/clinics' },
      { label: 'Counselling', href: '/support/counselling' },
    ],
  },
  {
    label: 'Connect',
    items: [
      { label: 'Community', href: '/connect/community' },
      { label: 'Events', href: '/connect/events' },
      { label: 'Contact', href: '/connect/contact' },
    ],
  },
];

const languages = ['English', 'हिन्दी', 'தமிழ்', 'తెలుగు', 'বাংলা'];

export default function Header() {
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [langOpen, setLangOpen] = useState(false);
  const [lang, setLang] = useState('English');
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-hairline bg-cream/95 backdrop-blur">
      <div className="mx-auto flex h-[72px] max-w-shell items-center justify-between px-4 md:px-6">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2" aria-label="BREAKFREE home">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-coral font-heading text-lg font-bold text-white">
            B
          </span>
          <span className="font-heading text-xl font-bold tracking-tight text-ink">
            BREAK<span className="text-coral">FREE</span>
          </span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-6 lg:flex" aria-label="Primary">
          {primaryNav.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="text-[15px] font-medium text-charcoal hover:text-coral"
            >
              {item.label}
            </Link>
          ))}

          {dropdowns.map((menu) => (
            <div
              key={menu.label}
              className="relative"
              onMouseEnter={() => setOpenMenu(menu.label)}
              onMouseLeave={() => setOpenMenu(null)}
            >
              <button
                className="flex items-center gap-1 text-[15px] font-medium text-charcoal hover:text-coral"
                aria-expanded={openMenu === menu.label}
                aria-haspopup="true"
                onClick={() => setOpenMenu(openMenu === menu.label ? null : menu.label)}
              >
                {menu.label}
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path d="M6 9l6 6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
              {openMenu === menu.label && (
                <div className="absolute left-0 top-full w-52 rounded-card border border-hairline bg-white p-2 shadow-lg">
                  {menu.items.map((sub) => (
                    <Link
                      key={sub.label}
                      href={sub.href}
                      className="block rounded-lg px-3 py-2 text-[14px] text-charcoal hover:bg-peach hover:text-coral"
                    >
                      {sub.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}

          <Link
            href="/our-voices"
            className="text-[15px] font-medium text-charcoal hover:text-coral"
          >
            Our Voices
          </Link>
        </nav>

        {/* Right controls */}
        <div className="flex items-center gap-2 md:gap-3">
          {/* Language switcher */}
          <div className="relative">
            <button
              onClick={() => setLangOpen(!langOpen)}
              className="flex items-center gap-1.5 rounded-pill border border-hairline bg-white px-3 py-2 text-[13px] font-medium text-charcoal hover:border-coral"
              aria-expanded={langOpen}
              aria-haspopup="listbox"
              aria-label="Select language"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.6" />
                <path d="M3 12h18M12 3c2.5 2.5 2.5 15 0 18M12 3c-2.5 2.5-2.5 15 0 18" stroke="currentColor" strokeWidth="1.6" />
              </svg>
              <span className="hidden sm:inline">{lang}</span>
            </button>
            {langOpen && (
              <ul
                className="absolute right-0 top-full mt-1 w-40 rounded-card border border-hairline bg-white p-2 shadow-lg"
                role="listbox"
              >
                {languages.map((l) => (
                  <li key={l}>
                    <button
                      role="option"
                      aria-selected={lang === l}
                      onClick={() => {
                        setLang(l);
                        setLangOpen(false);
                      }}
                      className={`block w-full rounded-lg px-3 py-2 text-left text-[14px] hover:bg-peach ${
                        lang === l ? 'font-semibold text-coral' : 'text-charcoal'
                      }`}
                    >
                      {l}
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* Helpline 1097 badge */}
          <a
            href="tel:1097"
            className="flex items-center gap-2 rounded-pill bg-coral px-4 py-2 text-[13px] font-semibold text-white hover:bg-coralDark"
            aria-label="Call the helpline at 1097"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path
                d="M6.5 4h3l1.5 4-2 1.5a11 11 0 0 0 5 5l1.5-2 4 1.5v3a2 2 0 0 1-2.2 2A16 16 0 0 1 4.5 6.2 2 2 0 0 1 6.5 4z"
                fill="currentColor"
              />
            </svg>
            <span>Helpline 1097</span>
          </a>

          {/* Mobile menu toggle */}
          <button
            className="flex h-10 w-10 items-center justify-center rounded-pill border border-hairline lg:hidden"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-expanded={mobileOpen}
            aria-label="Toggle navigation menu"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile nav panel */}
      {mobileOpen && (
        <nav className="border-t border-hairline bg-cream px-4 py-4 lg:hidden" aria-label="Mobile">
          <ul className="flex flex-col gap-1">
            {[...primaryNav, { label: 'Our Voices', href: '/our-voices' }].map((item) => (
              <li key={item.label}>
                <Link
                  href={item.href}
                  className="block rounded-lg px-3 py-2 text-[15px] font-medium text-charcoal hover:bg-peach"
                  onClick={() => setMobileOpen(false)}
                >
                  {item.label}
                </Link>
              </li>
            ))}
            {dropdowns.map((menu) => (
              <li key={menu.label} className="px-3 py-2">
                <p className="mb-1 text-[13px] font-semibold uppercase tracking-wide text-bodyGray">
                  {menu.label}
                </p>
                <ul className="flex flex-col gap-1 pl-2">
                  {menu.items.map((sub) => (
                    <li key={sub.label}>
                      <Link
                        href={sub.href}
                        className="block rounded-lg px-2 py-1.5 text-[14px] text-charcoal hover:bg-peach"
                        onClick={() => setMobileOpen(false)}
                      >
                        {sub.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
