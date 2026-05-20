'use client';

import Link from 'next/link';
import { motion } from 'motion/react';
import type { LocationDetail, Locale } from '@/lib/types';

interface Props {
  location: LocationDetail;
  locale: Locale;
}

const PANEL_META: Record<string, { es: string; en: string; accent: 'crimson' | 'gold' }> = {
  kuhinja: {
    es: 'Platos de temporada, rituales clásicos europeos, ejecutados con cuidado.',
    en: 'Seasonal dishes, classic European rituals, carefully executed.',
    accent: 'crimson',
  },
  bar: {
    es: 'Cócteles de autor, champán, vinos y destilados.',
    en: 'Signature cocktails, champagne, wines, and spirits.',
    accent: 'gold',
  },
};

export function MenusListContent({ location, locale }: Props) {
  return (
    <div className="mx-auto max-w-6xl px-6 py-20">
      <div className="grid gap-8 md:grid-cols-2">
        {location.menus.map((menu, i) => {
          const meta = PANEL_META[menu.slug] ?? { es: '', en: '', accent: 'gold' as const };
          const spot =
            meta.accent === 'crimson'
              ? 'radial-gradient(ellipse at 50% 0%, rgba(139,0,0,0.35), transparent 70%)'
              : 'radial-gradient(ellipse at 50% 100%, rgba(200,169,110,0.25), transparent 70%)';

          return (
            <motion.div
              key={menu.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
            >
              <Link
                href={`/${locale}/meni/${menu.slug}`}
                className="group relative flex h-[420px] flex-col justify-between overflow-hidden border border-gold/15 bg-gradient-to-br from-noir-light to-noir p-8 transition-colors hover:border-gold/40 md:h-[480px] md:p-10"
              >
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-0 opacity-50 transition-opacity duration-700 group-hover:opacity-100"
                  style={{ background: spot }}
                />

                <div className="relative">
                  <span className="font-body text-xs uppercase tracking-[0.3em] text-gold/70">
                    — {String(i + 1).padStart(2, '0')}
                  </span>
                  <h2 className="mt-6 font-display text-5xl md:text-6xl text-cream">{menu.name}</h2>
                </div>

                <div className="relative">
                  <p className="mb-6 max-w-md font-body text-base text-cream/80 leading-relaxed">
                    {meta.en}
                  </p>
                  <span className="inline-flex items-center gap-4 font-body text-sm uppercase tracking-[0.3em] text-cream transition-colors group-hover:text-gold">
                    View menu
                    <span aria-hidden className="h-px w-10 bg-gold/40 transition-all group-hover:w-16 group-hover:bg-gold" />
                  </span>
                </div>
              </Link>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
