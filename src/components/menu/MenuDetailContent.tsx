import { MenuTree } from './MenuTree';
import { CategoryNav } from './CategoryNav';
import { SectionSpotlight } from '@/components/layout/section-spotlight';
import type { Locale, MenuTree as MenuTreeType, MenuCategory } from '@/lib/types';

interface Props {
  data: MenuTreeType;
  locale: Locale;
}

export function MenuDetailContent({ data, locale }: Props) {
  return (
    <SectionSpotlight variant="mixed" className="pb-24 md:pb-32">
      <div className="mx-auto max-w-7xl px-4 pt-8 md:px-6 md:pt-12">
        <div className="grid w-full grid-cols-1 gap-8 md:grid-cols-[220px_minmax(0,1fr)] md:gap-16">
          <CategoryNav categories={data.categories} />
          <div className="min-w-0">
            <MenuTree categories={data.categories} locale={locale} />
          </div>
        </div>
      </div>
      <MenuJsonLd data={data} locale={locale} />
    </SectionSpotlight>
  );
}

function MenuJsonLd({ data, locale }: { data: MenuTreeType; locale: Locale }) {
  type MenuItemSchema = {
    '@type': 'MenuItem';
    name: string;
    description?: string;
    offers: { '@type': 'Offer'; price: string; priceCurrency: string };
  };

  const flatten = (cats: MenuCategory[]): MenuItemSchema[] => {
    const out: MenuItemSchema[] = [];
    for (const c of cats) {
      for (const i of c.items) {
        out.push({
          '@type': 'MenuItem',
          name: i.name,
          description: i.description ?? undefined,
          offers: { '@type': 'Offer', price: i.price.toFixed(2), priceCurrency: 'RSD' },
        });
      }
      out.push(...flatten(c.children));
    }
    return out;
  };

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Menu',
    name: data.menu.name,
    description: data.menu.description ?? undefined,
    inLanguage: locale,
    hasMenuItem: flatten(data.categories),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}
