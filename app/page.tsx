import { redirect } from 'next/navigation';

// The brief scopes this build to the blog. Send the root to /blog so the
// pages are immediately viewable; replace with the real homepage later.
export default function HomePage() {
  redirect('/blog');
}
