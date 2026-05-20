import type { MenuCategory, Locale } from '@/lib/types';
import { CategoryBlock } from './CategoryBlock';

interface Props {
  categories: MenuCategory[];
  locale: Locale;
  depth?: number;
}

export function MenuTree({ categories, locale, depth = 0 }: Props) {
  if (categories.length === 0) return null;

  return (
    <div className="space-y-20">
      {categories.map((c, i) => (
        <CategoryBlock key={c.id} category={c} locale={locale} depth={depth} index={i} />
      ))}
    </div>
  );
}
