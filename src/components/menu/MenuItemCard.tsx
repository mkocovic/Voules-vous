import Image from 'next/image';
import type { MenuItem } from '@/lib/types';
import { absoluteImage } from '@/lib/image';

interface Props {
  item: MenuItem;
  index?: number;
}

export function MenuItemCard({ item, index = 0 }: Props) {
  const img = absoluteImage(item.image);
  const number = String(index + 1).padStart(2, '0');

  return (
    <article className="group relative grid w-full max-w-full grid-cols-[112px_minmax(0,1fr)] overflow-hidden border border-gold/10 bg-gradient-to-br from-noir-light/80 to-noir/95 sm:block">
      <span
        aria-hidden
        className="pointer-events-none absolute right-3 top-1 z-10 font-display text-4xl text-cream/[0.03] sm:right-4 sm:top-2 sm:text-6xl"
      >
        {number}
      </span>

      {/* Image — fixed 112px square on mobile (left), full-width 4:5 on desktop (top) */}
      <div className="relative h-full w-28 overflow-hidden bg-noir-light sm:aspect-[4/5] sm:w-full">
        {img ? (
          <Image
            src={img.card}
            alt={item.name}
            fill
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 112px"
            className="object-cover transition duration-700 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full items-center justify-center font-display text-3xl text-cream/10 sm:text-5xl">
            {item.name.charAt(0)}
          </div>
        )}
        <div
          aria-hidden
          className="absolute inset-0 opacity-0 transition-opacity duration-700 group-hover:opacity-100"
          style={{
            background: 'radial-gradient(ellipse at 50% 100%, rgba(139,0,0,0.35), transparent 60%)',
          }}
        />
      </div>

      {/* Content — min-w-0 ensures grid col shrinks and wraps text instead of overflowing */}
      <div className="relative flex min-w-0 flex-col justify-between gap-2 overflow-hidden p-4 sm:gap-0 sm:p-5 md:p-6">
        <header className="min-w-0">
          <h4 className="break-words font-display text-base leading-tight text-cream sm:text-xl md:text-2xl">
            {item.name}
          </h4>
          {item.description && (
            <p
              className="mt-1 break-words font-body text-xs leading-snug text-cream/75 sm:mt-2 sm:text-sm sm:leading-relaxed"
              dangerouslySetInnerHTML={{ __html: item.description }}
            />
          )}
        </header>

        {item.price > 0 && (
          <div className="mt-2 flex items-baseline gap-1 font-mono sm:mt-4">
            <span className="text-base tabular-nums text-gold sm:text-xl md:text-2xl">
              {new Intl.NumberFormat('en-US').format(item.price)}
            </span>
            <span className="text-[10px] uppercase tracking-[0.25em] text-gold/60 sm:text-xs">usd</span>
          </div>
        )}
      </div>
    </article>
  );
}
