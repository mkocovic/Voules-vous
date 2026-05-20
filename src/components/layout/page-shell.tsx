import type { ReactNode } from 'react';
import Navigation from '@/components/navigation';
import { Footer } from '@/components/footer';
import ScrollProgress from '@/components/scroll-progress';

interface Props {
  children: ReactNode;
  locale: string;
}

export function PageShell({ children, locale }: Props) {
  return (
    <div className="relative min-h-dvh bg-noir text-cream">
      <div
        aria-hidden
        className="pointer-events-none fixed inset-0 z-[1] opacity-[0.03] mix-blend-overlay"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='200' height='200'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.9' /></filter><rect width='200' height='200' filter='url(%23n)'/></svg>\")",
        }}
      />

      <ScrollProgress />
      <Navigation />

      <main className="relative z-[2]">{children}</main>

      <Footer locale={locale} />
    </div>
  );
}

export default PageShell;
