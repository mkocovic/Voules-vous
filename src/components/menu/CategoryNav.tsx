'use client';

import { useEffect, useRef, useState } from 'react';
import type { MenuCategory } from '@/lib/types';

interface Props {
  categories: MenuCategory[];
}

export function CategoryNav({ categories }: Props) {
  const [active, setActive] = useState<string | null>(null);
  const activeChipRef = useRef<HTMLAnchorElement>(null);

  // Observe sections to detect active category as user scrolls vertically
  useEffect(() => {
    const elements = categories
      .map((c) => document.getElementById(`cat-${c.slug}`))
      .filter((el): el is HTMLElement => !!el);
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
        if (visible) setActive(visible.target.id.replace('cat-', ''));
      },
      { rootMargin: '-20% 0px -60% 0px', threshold: 0 }
    );
    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [categories]);

  // Auto-scroll the pill bar to keep the active chip centered (mobile only)
  useEffect(() => {
    const chip = activeChipRef.current;
    if (!chip) return;
    const isMobile = window.matchMedia('(max-width: 767px)').matches;
    if (!isMobile) return;
    chip.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
  }, [active]);

  return (
    <nav className="sticky top-24 z-20 self-start border-b border-gold/15 bg-noir/90 backdrop-blur supports-[backdrop-filter]:bg-noir/70 md:top-28 md:border-0 md:bg-transparent md:backdrop-blur-0">
      {/* Edge fade mask — hints at more content to scroll */}
      <div className="relative md:contents">
        <div
          aria-hidden
          className="pointer-events-none absolute left-0 top-0 h-full w-6 z-10 bg-gradient-to-r from-noir to-transparent md:hidden"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute right-0 top-0 h-full w-6 z-10 bg-gradient-to-l from-noir to-transparent md:hidden"
        />

        <ul
          className="scrollbar-none flex gap-2 overflow-x-auto overflow-y-hidden scroll-smooth px-3 py-2 [touch-action:pan-x] [-webkit-overflow-scrolling:touch] [scroll-snap-type:x_proximity] md:flex-col md:gap-2 md:overflow-x-visible md:px-0 md:py-0 md:[scroll-snap-type:none]"
        >
          {categories.map((c, i) => {
            const isActive = active === c.slug;
            return (
              <li
                key={c.id}
                className="shrink-0 [scroll-snap-align:center] md:[scroll-snap-align:none]"
              >
                <a
                  href={`#cat-${c.slug}`}
                  aria-current={isActive ? 'true' : undefined}
                  ref={isActive ? activeChipRef : null}
                  className={`group flex items-center gap-2 whitespace-nowrap rounded-full border px-4 py-2 font-body text-xs uppercase tracking-[0.18em] transition-colors md:rounded-none md:border-0 md:px-0 md:py-2 md:text-sm md:tracking-[0.2em] ${
                    isActive
                      ? 'border-gold/60 bg-gold/10 text-gold md:border-transparent md:bg-transparent'
                      : 'border-gold/20 text-cream/60 hover:border-gold/40 hover:text-cream md:border-transparent md:hover:border-transparent'
                  }`}
                >
                  <span
                    className={`font-mono text-[10px] md:text-xs ${
                      isActive ? 'text-gold/80' : 'text-cream/30'
                    }`}
                  >
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span className="font-display normal-case tracking-normal text-sm md:text-base">
                    {c.name}
                  </span>
                  {isActive && (
                    <span aria-hidden className="hidden h-px w-8 bg-gold/60 md:inline-block" />
                  )}
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </nav>
  );
}
