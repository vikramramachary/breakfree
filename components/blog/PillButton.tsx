import Link from 'next/link';

type PillButtonProps = {
  children: React.ReactNode;
  href?: string;
  onClick?: () => void;
  /** Visual style. */
  variant?: 'amber' | 'coral' | 'outline';
  /** Show a trailing arrow icon. */
  withArrow?: boolean;
  type?: 'button' | 'submit';
  className?: string;
  'aria-label'?: string;
};

const variants: Record<NonNullable<PillButtonProps['variant']>, string> = {
  amber: 'bg-amber text-ink hover:brightness-105',
  coral: 'bg-coral text-white hover:bg-coralDark',
  outline: 'border border-coral text-coral bg-transparent hover:bg-coral hover:text-white',
};

function Inner({ children, withArrow }: Pick<PillButtonProps, 'children' | 'withArrow'>) {
  return (
    <span className="inline-flex items-center gap-2">
      {children}
      {withArrow && (
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
          className="shrink-0"
        >
          <path
            d="M5 12h14M13 6l6 6-6 6"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      )}
    </span>
  );
}

export default function PillButton({
  children,
  href,
  onClick,
  variant = 'amber',
  withArrow = false,
  type = 'button',
  className = '',
  ...rest
}: PillButtonProps) {
  const classes = `inline-flex items-center justify-center rounded-pill px-6 py-3 text-[15px] font-semibold font-heading transition ${variants[variant]} ${className}`;

  if (href) {
    return (
      <Link href={href} className={classes} {...rest}>
        <Inner withArrow={withArrow}>{children}</Inner>
      </Link>
    );
  }

  return (
    <button type={type} onClick={onClick} className={classes} {...rest}>
      <Inner withArrow={withArrow}>{children}</Inner>
    </button>
  );
}
