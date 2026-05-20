interface Props {
  label: string;
  number?: string;
  className?: string;
}

export function Eyebrow({ label, number, className = '' }: Props) {
  return (
    <div className={`flex items-center gap-3 text-xs font-body uppercase tracking-[0.3em] text-gold/70 ${className}`}>
      <span className="h-px w-8 bg-gold/40" aria-hidden />
      <span>{label}</span>
      {number && <span className="text-gold/40">— {number}</span>}
    </div>
  );
}
