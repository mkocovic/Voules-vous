import type { MenuItem } from '@/lib/types';

interface Props {
  items: MenuItem[];
}

export function CategoryTextOnly({ items }: Props) {
  return (
    <ul className="divide-y divide-gold/10">
      {items.map((item) => (
        <li
          key={item.id}
          className="group py-5 transition-all duration-300 md:hover:pl-2"
        >
          <div className="flex items-baseline gap-3 md:gap-6">
            <h4 className="min-w-0 flex-1 font-display text-xl leading-tight text-cream transition-colors group-hover:text-gold md:text-2xl">
              {item.name}
            </h4>
            <span
              aria-hidden
              className="hidden h-px flex-1 self-end mb-1 bg-gradient-to-r from-transparent via-gold/25 to-gold/40 transition-all duration-300 group-hover:via-gold/60 group-hover:to-gold/70 md:block"
            />
            {item.price > 0 && (
              <span className="shrink-0 whitespace-nowrap font-mono">
                <span className="text-lg tabular-nums text-gold md:text-xl">
                  {new Intl.NumberFormat('en-US').format(item.price)}
                </span>
                <span className="ml-1 text-xs uppercase tracking-[0.2em] text-gold/50 md:tracking-[0.25em]">
                  usd
                </span>
              </span>
            )}
          </div>
          {item.description && (
            <p
              className="mt-1 font-body text-sm text-cream/70"
              dangerouslySetInnerHTML={{ __html: item.description }}
            />
          )}
        </li>
      ))}
    </ul>
  );
}
