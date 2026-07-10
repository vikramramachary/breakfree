import Image from 'next/image';

type AuthorBylineProps = {
  name: string;
  date: string;
  avatar: string;
  /** Larger layout for the hero/featured contexts. */
  size?: 'sm' | 'md';
};

export default function AuthorByline({
  name,
  date,
  avatar,
  size = 'sm',
}: AuthorBylineProps) {
  const dim = size === 'md' ? 44 : 36;

  return (
    <div className="flex items-center gap-3">
      <Image
        src={avatar}
        alt={`Portrait of ${name}`}
        width={dim}
        height={dim}
        className="rounded-full object-cover"
      />
      <div className="leading-tight">
        <p className={`font-heading font-semibold text-ink ${size === 'md' ? 'text-[15px]' : 'text-[14px]'}`}>
          {name}
        </p>
        <p className="text-[13px] text-bodyGray">{date}</p>
      </div>
    </div>
  );
}
