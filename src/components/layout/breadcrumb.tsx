import Link from 'next/link';

interface Item {
  label: string;
  href?: string;
}

interface Props {
  items: Item[];
  className?: string;
}

export function Breadcrumb({ items, className = '' }: Props) {
  return (
    <nav aria-label="Breadcrumb" className={`font-body text-xs uppercase tracking-[0.25em] text-cream/40 ${className}`}>
      <ol className="flex flex-wrap items-center gap-2">
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <li key={idx} className="flex items-center gap-2">
              {item.href && !isLast ? (
                <Link href={item.href} className="transition-colors hover:text-gold">
                  {item.label}
                </Link>
              ) : (
                <span className={isLast ? 'text-cream/80' : ''}>{item.label}</span>
              )}
              {!isLast && <span aria-hidden className="text-gold/40">›</span>}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
