'use client';

import { useState } from 'react';
import PillButton from './PillButton';

type Comment = {
  id: string;
  name: string;
  date: string;
  body: string;
  replies?: Comment[];
};

// Mock thread — replace with real comments from a CMS/API.
const mockComments: Comment[] = [
  {
    id: '1',
    name: 'Ananya R.',
    date: 'June 25, 2026',
    body: 'Thank you for writing this so gently. I read it twice — it gave me the courage to finally talk to my sister. It went better than I feared.',
    replies: [
      {
        id: '1-1',
        name: 'Dr. Meera Krishnan',
        date: 'June 26, 2026',
        body: 'Ananya, this made my day. I am so glad the conversation brought you closer. Sending you strength. 💛',
      },
    ],
  },
  {
    id: '2',
    name: 'Karan',
    date: 'June 27, 2026',
    body: 'The reminder that a pause is not a rejection really stuck with me. People do need time to unlearn old myths.',
  },
];

function CommentItem({ comment, nested = false }: { comment: Comment; nested?: boolean }) {
  return (
    <li className={nested ? 'ml-8 mt-6 border-l-2 border-hairline pl-6 md:ml-12' : 'mt-8'}>
      <div className="flex items-start gap-3">
        <span
          aria-hidden="true"
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-peach font-heading font-semibold text-coral"
        >
          {comment.name.charAt(0)}
        </span>
        <div className="flex-1">
          <div className="flex flex-wrap items-baseline gap-x-3">
            <p className="font-heading text-[15px] font-semibold text-ink">{comment.name}</p>
            <time className="text-[13px] text-bodyGray">{comment.date}</time>
          </div>
          <p className="mt-1.5 text-[15px] leading-relaxed text-charcoal">{comment.body}</p>
          <button className="mt-2 text-[13px] font-semibold text-coral hover:text-coralDark">
            Reply
          </button>
        </div>
      </div>
      {comment.replies && comment.replies.length > 0 && (
        <ul>
          {comment.replies.map((reply) => (
            <CommentItem key={reply.id} comment={reply} nested />
          ))}
        </ul>
      )}
    </li>
  );
}

export default function CommentThread({ count }: { count: number }) {
  const [saveInfo, setSaveInfo] = useState(false);

  return (
    <section className="mt-16" aria-labelledby="comments-heading">
      <h2 id="comments-heading" className="font-heading text-[28px] font-bold text-ink">
        Leave a Reply
      </h2>
      <p className="mt-2 text-[15px] text-bodyGray">
        Your email address will not be published. This is a supportive, moderated space —
        please be kind. Required fields are marked <span aria-hidden="true">*</span>.
      </p>

      {/* Comment form — wire onSubmit to a real endpoint. */}
      <form
        className="mt-6 space-y-4"
        onSubmit={(e) => {
          e.preventDefault();
          // TODO: submit comment to API
        }}
      >
        <div>
          <label htmlFor="comment" className="mb-1.5 block text-[14px] font-medium text-ink">
            Comment <span className="text-coral">*</span>
          </label>
          <textarea
            id="comment"
            name="comment"
            required
            rows={5}
            className="w-full rounded-card border border-hairline bg-white px-4 py-3 text-[15px] outline-none focus:border-coral"
            placeholder="Share your thoughts, kindly…"
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="name" className="mb-1.5 block text-[14px] font-medium text-ink">
              Name <span className="text-coral">*</span>
            </label>
            <input
              id="name"
              name="name"
              type="text"
              required
              className="w-full rounded-card border border-hairline bg-white px-4 py-3 text-[15px] outline-none focus:border-coral"
            />
          </div>
          <div>
            <label htmlFor="email" className="mb-1.5 block text-[14px] font-medium text-ink">
              Email <span className="text-coral">*</span>
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
              className="w-full rounded-card border border-hairline bg-white px-4 py-3 text-[15px] outline-none focus:border-coral"
            />
          </div>
        </div>

        <div className="flex items-center gap-2.5">
          <input
            id="save-info"
            name="save-info"
            type="checkbox"
            checked={saveInfo}
            onChange={(e) => setSaveInfo(e.target.checked)}
            className="h-4 w-4 rounded border-hairline text-coral focus:ring-coral"
          />
          <label htmlFor="save-info" className="text-[14px] text-bodyGray">
            Save my name and email in this browser for the next time I comment.
          </label>
        </div>

        <PillButton type="submit" variant="coral">
          Post Comment
        </PillButton>
      </form>

      {/* Existing thread */}
      <div className="mt-14">
        <h3 className="font-heading text-[20px] font-semibold text-ink">
          {count} {count === 1 ? 'Comment' : 'Comments'}
        </h3>
        <ul>
          {mockComments.map((c) => (
            <CommentItem key={c.id} comment={c} />
          ))}
        </ul>
      </div>
    </section>
  );
}
