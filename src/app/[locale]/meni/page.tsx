import Image from 'next/image';
import { PageShell } from '@/components/layout/page-shell';
import { HeroMenu } from '@/components/layout/hero-menu';
import { JsonLd } from '@/components/layout/json-ld';
import { MenusListContent } from '@/components/menu/MenusListContent';
import { breadcrumbSchema, pageMetadata } from '@/lib/seo';
import type { Locale, LocationDetail } from '@/lib/types';

// Menus are shared across all locations, so build a synthetic LocationDetail
// that carries both menus for the MenusListContent grid.
import { findMenu } from '@/data/menus';

interface Props {
  params: Promise<{ locale: Locale }>;
}

export const metadata = pageMetadata({
  title: 'Menus — Kitchen & Bar',
  description:
    'Voulez-Vous menus — Mediterranean-inspired kitchen with caviar, A5 Tomahawk, lobster pappardelle and a curated bar of cocktails, champagne and rare spirits.',
  path: '/meni',
  image: '/images/menuhero.png',
  imageAlt: 'Voulez-Vous kitchen and bar menu',
});

export default async function MenusPage({ params }: Props) {
  const { locale } = await params;

  // Resolve both menus directly (they are identical across locations)
  const kuhinja = findMenu('kuhinja', locale);
  const bar = findMenu('bar', locale);

  const synthetic: LocationDetail = {
    id: 0,
    slug: 'all',
    name: '',
    address: null,
    phone: null,
    menus: [kuhinja, bar]
      .filter((m): m is NonNullable<typeof m> => !!m)
      .map((m) => ({ id: m.menu.id, slug: m.menu.slug, name: m.menu.name })),
  };

  return (
    <PageShell locale={locale}>
      <JsonLd
        data={breadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Menus', path: '/meni' },
        ])}
        id="ld-meni"
      />

      <section className="relative">
        {/* Food hero image with gradient overlay */}
        <div className="pointer-events-none absolute inset-0">
          <Image
            src="/images/menuhero.png"
            alt=""
            fill
            priority
            className="object-cover opacity-90"
            sizes="100vw"
            aria-hidden
          />
          <div className="absolute inset-0 bg-gradient-to-b from-noir/15 via-transparent to-noir/85" />
        </div>
        <div className="relative">
          <HeroMenu
            eyebrow="The Menu"
            eyebrowNumber="01"
            title="Our menu"
            description="Signature kitchen and a carefully curated bar — available at both venues."
            variant="full"
          />
        </div>
      </section>
      <MenusListContent location={synthetic} locale={locale} />
    </PageShell>
  );
}
