// Small uppercase coral category label. Reused across cards, hero and detail.
type CategoryTagProps = {
  children: React.ReactNode;
  className?: string;
};

export default function CategoryTag({ children, className = '' }: CategoryTagProps) {
  return (
    <span
      className={`eyebrow inline-block text-coral ${className}`}
    >
      {children}
    </span>
  );
}
