import type { ImageVariants } from './types';

export function absoluteImage(variants: ImageVariants | null): ImageVariants | null {
  if (!variants) return null;
  // Paths already absolute (http...) or local to public (/images/...) — return as-is.
  return variants;
}
