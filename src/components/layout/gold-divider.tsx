interface Props {
  variant?: 'line' | 'ornament';
  className?: string;
}

export function GoldDivider({ variant = 'line', className = '' }: Props) {
  if (variant === 'ornament') {
    return (
      <div className={`flex items-center justify-center gap-4 ${className}`}>
        <span className="h-px flex-1 bg-gradient-to-r from-transparent via-gold/20 to-gold/40" aria-hidden />
        <span className="text-gold/60 text-sm" aria-hidden>◊</span>
        <span className="h-px flex-1 bg-gradient-to-l from-transparent via-gold/20 to-gold/40" aria-hidden />
      </div>
    );
  }
  return (
    <div className={`h-px w-full bg-gradient-to-r from-transparent via-gold/30 to-transparent ${className}`} aria-hidden />
  );
}
