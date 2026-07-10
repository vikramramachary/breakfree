import Image from 'next/image';
import Link from 'next/link';
import type { Post } from '@/lib/posts';
import CategoryTag from './CategoryTag';
import AuthorByline from './AuthorByline';

type BlogCardProps = {
  post: Post;
  /** Image `sizes` hint for responsive loading. */
  sizes?: string;
};

// Reusable vertical card: image, category tag, title, excerpt, byline.
export default function BlogCard({
  post,
  sizes = '(max-width: 768px) 100vw, 33vw',
}: BlogCardProps) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-card bg-white shadow-sm ring-1 ring-hairline transition hover:shadow-md">
      <Link href={`/blog/${post.slug}`} className="relative block aspect-[16/10] overflow-hidden">
        <Image
          src={post.coverImage}
          alt={post.title}
          fill
          sizes={sizes}
          className="object-cover transition duration-300 group-hover:scale-105"
        />
      </Link>
      <div className="flex flex-1 flex-col p-5">
        <CategoryTag className="mb-2">{post.category}</CategoryTag>
        <h3 className="mb-2 font-heading text-[20px] font-semibold leading-snug text-ink">
          <Link href={`/blog/${post.slug}`} className="hover:text-coral">
            {post.title}
          </Link>
        </h3>
        <p className="mb-5 line-clamp-3 text-[15px] leading-relaxed text-bodyGray">
          {post.excerpt}
        </p>
        <div className="mt-auto border-t border-hairline pt-4">
          <AuthorByline
            name={post.author.name}
            date={post.date}
            avatar={post.author.avatar}
          />
        </div>
      </div>
    </article>
  );
}
