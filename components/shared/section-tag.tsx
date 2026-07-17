interface Props {
  children: string;
  className?: string;
}

export function SectionTag({ children, className = "" }: Props) {
  return (
    <span className={`inline-block text-xs font-semibold uppercase tracking-widest text-gold mb-3 ${className}`}>
      {children}
    </span>
  );
}
