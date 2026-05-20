import Image from 'next/image';
import Link from 'next/link';
import { GoldDivider } from './layout/gold-divider';

interface Props {
  locale?: string;
}

export function Footer({ locale: _locale = 'en' }: Props = {}) {
  // Mirrors the header navigation: Chicago, Naples, Menu, Private Events, Contact
  const primaryLinks = [
    { label: 'Chicago', href: '/chicago' },
    { label: 'Naples', href: '/naples' },
    { label: 'Menu', href: '/meni' },
    { label: 'Private Events', href: '/private-events' },
    { label: 'Gift Cards', href: '/gift-cards' },
    { label: 'About', href: '/about' },
    { label: 'Contact', href: '/contact' },
  ];

  // Legal / employment row
  const secondaryLinks = [
    { label: 'Careers', href: 'mailto:careers@voulezvous.com' },
    { label: 'Terms', href: '#' },
    { label: 'Privacy', href: '#' },
  ];

  return (
    <footer className="relative border-t border-gold/15 bg-noir text-cream">
      <div className="mx-auto max-w-7xl px-6 py-20 lg:py-24">
        {/* Brand block — transparent PNG, sits cleanly on the dark footer */}
        <div className="flex flex-col items-center">
          <Image
            src="/logo.png"
            alt="Voulez-Vous Cabaret Lounge"
            width={600}
            height={300}
            className="h-20 md:h-24 w-auto object-contain"
          />
        </div>

        <GoldDivider variant="ornament" className="my-12 max-w-md mx-auto" />

        {/* Nav rows — only what's in the header + careers/terms/privacy */}
        <nav className="space-y-3 font-body text-[0.7rem] tracking-[0.3em] uppercase">
          <div className="flex flex-wrap items-center justify-center gap-x-2 gap-y-2">
            {primaryLinks.map((link, i) => (
              <span key={link.label} className="flex items-center gap-2">
                {i > 0 && <span aria-hidden className="text-gold/30 select-none">|</span>}
                <Link
                  href={link.href}
                  className="text-cream/70 hover:text-gold transition px-2 py-1"
                >
                  {link.label}
                </Link>
              </span>
            ))}
          </div>
          <div className="flex flex-wrap items-center justify-center gap-x-2 gap-y-2">
            {secondaryLinks.map((link, i) => {
              const isExternal = link.href.startsWith('mailto:') || link.href.startsWith('http');
              return (
                <span key={link.label} className="flex items-center gap-2">
                  {i > 0 && <span aria-hidden className="text-gold/30 select-none">|</span>}
                  {isExternal ? (
                    <a
                      href={link.href}
                      className="text-cream/70 hover:text-gold transition px-2 py-1"
                    >
                      {link.label}
                    </a>
                  ) : (
                    <Link
                      href={link.href}
                      className="text-cream/70 hover:text-gold transition px-2 py-1"
                    >
                      {link.label}
                    </Link>
                  )}
                </span>
              );
            })}
          </div>
        </nav>

        {/* Addresses — Chicago text-right, Naples text-left.
            No horizontal gap so symmetric pl/pr around the divider
            gives equal breathing room from text to the line. */}
        <div className="mt-16 grid gap-y-12 md:gap-0 grid-cols-1 md:grid-cols-2 text-center max-w-3xl mx-auto">
          <div className="md:text-right md:pr-10">
            <h3 className="font-display text-2xl text-cream mb-4">Chicago</h3>
            <address className="not-italic text-sm text-cream/75 leading-relaxed">
              625 Joliet Road<br />
              Willowbrook, IL 60527<br />
              <span className="mt-4 block space-y-2.5 text-cream/55 leading-[1.55]">
                <span className="block">
                  <span className="block text-[0.62rem] tracking-[0.3em] uppercase text-gold/55">À la carte</span>
                  <span className="block text-[0.72rem] tracking-[0.18em] uppercase mt-0.5">Mon – Wed · 4 – 7pm</span>
                </span>
                <span className="block">
                  <span className="block text-[0.62rem] tracking-[0.3em] uppercase text-gold/55">Dinner Show · Set Menu</span>
                  <span className="block text-[0.72rem] tracking-[0.18em] uppercase mt-0.5">Thu – Sat · 8pm</span>
                </span>
              </span>
            </address>
          </div>

          <div className="md:text-left md:pl-10 md:border-l md:border-gold/15">
            <h3 className="font-display text-2xl text-cream mb-4">Naples</h3>
            <address className="not-italic text-sm text-cream/75 leading-relaxed">
              11515 Bonita Beach Road SE<br />
              Bonita Springs, FL 34135<br />
              <span className="mt-4 block space-y-2.5 text-cream/55 leading-[1.55]">
                <span className="block">
                  <span className="block text-[0.62rem] tracking-[0.3em] uppercase text-gold/55">À la carte</span>
                  <span className="block text-[0.72rem] tracking-[0.18em] uppercase mt-0.5">Mon – Wed · 4 – 7pm</span>
                </span>
                <span className="block">
                  <span className="block text-[0.62rem] tracking-[0.3em] uppercase text-gold/55">Dinner Show · Set Menu</span>
                  <span className="block text-[0.72rem] tracking-[0.18em] uppercase mt-0.5">Thu – Sat · 8pm</span>
                </span>
              </span>
            </address>
          </div>
        </div>

        <GoldDivider className="my-12" />

        {/* Social */}
        <div className="flex flex-col items-center gap-5 text-sm text-cream/45">
          <div className="flex flex-wrap gap-x-7 gap-y-2 justify-center font-body uppercase tracking-[0.3em] text-xs">
            <a href="#" className="hover:text-gold transition">Instagram</a>
            <a href="#" className="hover:text-gold transition">Facebook</a>
            <a href="mailto:hello@voulezvous.com" className="hover:text-gold transition">Email</a>
          </div>
        </div>
      </div>

      {/* Bottom band — disclaimer above, copyright at very bottom */}
      <div className="border-t border-cream/[0.06] bg-noir-light/40">
        <p className="mx-auto max-w-5xl px-6 pt-6 text-[0.6rem] leading-[1.7] tracking-[0.15em] uppercase text-cream/35 text-center">
          All content, trademarks, logos and images on this website are the property of Voulez-Vous and its
          affiliated entities. Any unauthorized use, reproduction or distribution is prohibited and may violate applicable laws.
        </p>
        <p className="px-6 py-5 text-[0.6rem] tracking-[0.3em] uppercase text-cream/40 text-center">
          © 2026 Voulez-Vous. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

export default Footer;
