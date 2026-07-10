'use client';

import { useState } from 'react';

// Fixed bottom-right "YANA" (You Are Not Alone) chat assistant. Avatar button
// expands into a friendly teaser bubble. This is a UI shell — wire the input
// to a real assistant/API where noted.
export default function YanaChatWidget() {
  const [open, setOpen] = useState(false);

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3">
      {open && (
        <div
          role="dialog"
          aria-label="YANA chat assistant"
          className="w-[300px] overflow-hidden rounded-card border border-hairline bg-white shadow-2xl"
        >
          <div className="flex items-center gap-3 bg-teal px-4 py-3 text-white">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/20 font-heading font-bold">
              Y
            </span>
            <div className="leading-tight">
              <p className="font-heading text-[15px] font-semibold">YANA</p>
              <p className="text-[12px] text-white/80">You Are Not Alone</p>
            </div>
            <button
              onClick={() => setOpen(false)}
              className="ml-auto text-white/80 hover:text-white"
              aria-label="Close chat"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </button>
          </div>
          <div className="px-4 py-4">
            <div className="mb-3 rounded-2xl rounded-tl-sm bg-peach px-3 py-2.5 text-[14px] text-charcoal">
              Hi, I&apos;m YANA 👋 I&apos;m here to answer questions about HIV, STIs,
              testing and support — privately and without judgement. How can I help?
            </div>
            {/* TODO: connect this input to a real assistant/API endpoint. */}
            <form
              onSubmit={(e) => e.preventDefault()}
              className="flex items-center gap-2"
            >
              <label htmlFor="yana-input" className="sr-only">
                Type your message to YANA
              </label>
              <input
                id="yana-input"
                type="text"
                placeholder="Type your message…"
                className="min-w-0 flex-1 rounded-pill border border-hairline px-3 py-2 text-[14px] outline-none focus:border-teal"
              />
              <button
                type="submit"
                aria-label="Send message"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-teal text-white hover:brightness-110"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path d="M4 12l16-8-6 16-2.5-6L4 12z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
                </svg>
              </button>
            </form>
          </div>
        </div>
      )}

      <button
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        aria-label={open ? 'Close YANA chat assistant' : 'Open YANA chat assistant'}
        className="group flex items-center gap-2 rounded-pill bg-teal px-4 py-3 text-white shadow-xl transition hover:brightness-110"
      >
        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/20 font-heading font-bold">
          Y
        </span>
        {!open && <span className="hidden pr-1 text-[14px] font-semibold sm:inline">Chat with YANA</span>}
      </button>
    </div>
  );
}
