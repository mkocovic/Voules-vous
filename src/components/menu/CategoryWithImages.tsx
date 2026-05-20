'use client';

import { motion } from 'motion/react';
import type { MenuItem } from '@/lib/types';
import { MenuItemCard } from './MenuItemCard';

interface Props {
  items: MenuItem[];
}

export function CategoryWithImages({ items }: Props) {
  return (
    <div className="grid w-full grid-cols-1 gap-4 sm:gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((item, i) => (
        <motion.div
          key={item.id}
          className="min-w-0"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5, delay: i * 0.04, ease: [0.22, 1, 0.36, 1] }}
        >
          <MenuItemCard item={item} index={i} />
        </motion.div>
      ))}
    </div>
  );
}
