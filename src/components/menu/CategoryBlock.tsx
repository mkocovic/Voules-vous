import type { JSX } from 'react';
import type { MenuCategory, Locale } from '@/lib/types';
import { CategoryWithImages } from './CategoryWithImages';
import { CategoryTextOnly } from './CategoryTextOnly';
import { MenuTree } from './MenuTree';
import { Eyebrow } from '@/components/layout/eyebrow';

interface Props {
  category: MenuCategory;
  locale: Locale;
  depth: number;
  index?: number;
}

export function CategoryBlock({ category, locale, depth, index = 0 }: Props) {
  const HeadingTag = (depth === 0 ? 'h2' : depth === 1 ? 'h3' : 'h4') as keyof JSX.IntrinsicElements;
  const headingSize = depth === 0 ? 'text-4xl md:text-5xl' : depth === 1 ? 'text-3xl' : 'text-2xl';
  const number = String(index + 1).padStart(2, '0');

  return (
    <section id={`cat-${category.slug}`} className="scroll-mt-24">
      {depth === 0 && <Eyebrow label={category.name} number={`— ${number}`} className="mb-4" />}

      <HeadingTag className={`mb-3 font-display ${headingSize} leading-tight text-cream`}>
        {category.name}
      </HeadingTag>

      {category.description && (
        <p
          className="mb-10 max-w-2xl font-body text-base text-cream/75"
          dangerouslySetInnerHTML={{ __html: category.description }}
        />
      )}

      {category.items.length > 0 && (
        <div className="mb-10">
          {category.show_images ? (
            <CategoryWithImages items={category.items} />
          ) : (
            <CategoryTextOnly items={category.items} />
          )}
        </div>
      )}

      {category.children.length > 0 && (
        <div className="mt-12 border-l border-gold/15 pl-8">
          <MenuTree categories={category.children} locale={locale} depth={depth + 1} />
        </div>
      )}
    </section>
  );
}
