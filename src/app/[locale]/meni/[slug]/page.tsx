import './menu.css';
import Image from 'next/image';
import { getMenu } from '@/lib/api';
import { PageShell } from '@/components/layout/page-shell';
import { HeroMenu } from '@/components/layout/hero-menu';
import { Breadcrumb } from '@/components/layout/breadcrumb';
import { JsonLd } from '@/components/layout/json-ld';
import { MenuDetailContent } from '@/components/menu/MenuDetailContent';
import { routing } from '@/i18n/routing';
import { menus } from '@/data/menus';
import { breadcrumbSchema, pageMetadata } from '@/lib/seo';
import type { Locale } from '@/lib/types';

interface Props {
  params: Promise<{ locale: Locale; slug: string }>;
}

export function generateStaticParams() {
  return routing.locales.flatMap((locale) =>
    menus.map((m) => ({ locale, slug: m.menu.slug }))
  );
}

export async function generateMetadata({ params }: Props) {
  const { locale, slug } = await params;
  const data = await getMenu('', slug, locale);
  return pageMetadata({
    title: `${data.menu.name} — Voulez-Vous`,
    description:
      data.menu.description ??
      `Explore the ${data.menu.name} menu at Voulez-Vous Cabaret Lounge — Chicago & Naples.`,
    path: `/meni/${slug}`,
    image: data.menu.heroImage,
    imageAlt: `Voulez-Vous ${data.menu.name} menu`,
  });
}

export default async function MenuDetailPage({ params }: Props) {
  const { locale, slug } = await params;
  const data = await getMenu('', slug, locale);

  return (
    <PageShell locale={locale}>
      <JsonLd
        data={breadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Menus', path: '/meni' },
          { name: data.menu.name, path: `/meni/${slug}` },
        ])}
        id={`ld-meni-${slug}`}
      />

      <div className="pt-32 pb-4 mx-auto max-w-7xl px-6">
        <Breadcrumb
          items={[
            { label: 'Menu', href: '/meni' },
            { label: data.menu.name },
          ]}
        />
      </div>
      <section className="relative">
        {data.menu.heroImage && (
          <div className="pointer-events-none absolute inset-0">
            <Image
              src={data.menu.heroImage}
              alt=""
              fill
              priority
              className="object-cover opacity-55"
              sizes="100vw"
              aria-hidden
            />
            <div className="absolute inset-0 bg-gradient-to-b from-noir/65 via-noir/45 to-noir" />
          </div>
        )}
        <div className="relative">
          <HeroMenu
            eyebrow="Selection"
            eyebrowNumber="01"
            title={data.menu.name}
            description={data.menu.description ?? undefined}
            variant="full"
          />
        </div>
      </section>
      <MenuDetailContent data={data} locale={locale} />
    </PageShell>
  );
}
