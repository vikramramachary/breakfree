// Share row: label + divider + social icons. Compact variant drops the label.
const shareLinks = [
  { label: 'Share on Facebook', path: 'M15 3h-3a5 5 0 0 0-5 5v3H4v4h3v6h4v-6h3l1-4h-4V8a1 1 0 0 1 1-1h3z' },
  { label: 'Share on X', path: 'M4 4l16 16M20 4L4 20' },
  {
    label: 'Share on WhatsApp',
    path: 'M12 4a8 8 0 0 0-6.9 12l-1 3.5 3.6-1A8 8 0 1 0 12 4zm0 0',
  },
  { label: 'Copy link', path: 'M10 13a5 5 0 0 0 7 0l2-2a5 5 0 0 0-7-7l-1 1M14 11a5 5 0 0 0-7 0l-2 2a5 5 0 0 0 7 7l1-1' },
];

export default function ShareRow({ compact = false }: { compact?: boolean }) {
  return (
    <div className="flex items-center gap-3">
      {!compact && (
        <>
          <span className="eyebrow text-bodyGray">Share</span>
          <span className="h-px flex-1 bg-hairline" aria-hidden="true" />
        </>
      )}
      <ul className="flex items-center gap-2">
        {shareLinks.map((s) => (
          <li key={s.label}>
            <a
              href="#"
              aria-label={s.label}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-hairline text-charcoal transition hover:border-coral hover:bg-coral hover:text-white"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d={s.path} stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
