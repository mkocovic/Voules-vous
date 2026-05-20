import type { ReactNode } from 'react';

interface Props {
  children: ReactNode;
  variant?: 'crimson' | 'gold' | 'mixed';
  className?: string;
}

// Background spotlights and grain were creating a visible bright panel on
// pages where this wrapper is used. Keep the API but render a clean,
// transparent passthrough so the page background stays uniform.
export function SectionSpotlight({ children, className = '' }: Props) {
  return (
    <div className={`relative isolate ${className}`}>
      <div className="relative">{children}</div>
    </div>
  );
}
