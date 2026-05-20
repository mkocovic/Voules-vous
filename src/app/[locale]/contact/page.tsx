import { setRequestLocale } from 'next-intl/server';
import { routing } from '@/i18n/routing';
import { PageShell } from '@/components/layout/page-shell';
import { HeroMenu } from '@/components/layout/hero-menu';
import { SectionSpotlight } from '@/components/layout/section-spotlight';
import { GoldDivider } from '@/components/layout/gold-divider';
import { Eyebrow } from '@/components/layout/eyebrow';
import { JsonLd } from '@/components/layout/json-ld';
import { breadcrumbSchema, pageMetadata } from '@/lib/seo';
import type { Locale } from '@/lib/types';

interface Props {
  params: Promise<{ locale: Locale }>;
}

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export const metadata = pageMetadata({
  title: 'Contact — Reservations, Events, Press',
  description:
    'Contact Voulez-Vous Chicago and Naples — reservations, private events, press, and general enquiries. We reply within 24 hours.',
  path: '/contact',
});

const SHARED_HOURS = 'Mon – Wed · 4 – 7pm · à la carte / Thu – Sat · 8pm · Dinner Show';

const locations = [
  {
    name: 'Chicago',
    address: ['625 Joliet Road', 'Willowbrook, IL 60527'],
    email: 'chicago@voulezvous.com',
    hours: SHARED_HOURS,
  },
  {
    name: 'Naples',
    address: ['11515 Bonita Beach Road SE', 'Bonita Springs, FL 34135'],
    email: 'naples@voulezvous.com',
    hours: SHARED_HOURS,
  },
];

const departments = [
  {
    label: 'Reservations',
    desc: 'Tables, dinner shows, bottle service.',
    email: 'reserve@voulezvous.com',
  },
  {
    label: 'Private Events',
    desc: 'Buyouts, weddings, corporate gatherings.',
    email: 'events@voulezvous.com',
  },
  {
    label: 'Press & Media',
    desc: 'Editorial, photo, partnerships.',
    email: 'press@voulezvous.com',
  },
  {
    label: 'Careers',
    desc: 'Service, kitchen, performance, production.',
    email: 'careers@voulezvous.com',
  },
];

export default async function ContactPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <PageShell locale={locale}>
      <JsonLd
        data={breadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Contact', path: '/contact' },
        ])}
        id="ld-contact"
      />

      <HeroMenu
        eyebrow="Contact"
        eyebrowNumber="01"
        title="Hello, dear guest"
        description="Reservations, private events, press, or simply to say hello — we are listening."
        variant="full"
      />

      {/* Two-location block */}
      <SectionSpotlight variant="mixed" className="py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-6">
          <Eyebrow
            label="Our Houses"
            number="— 02"
            className="justify-center mb-14"
          />

          <div className="grid gap-6 lg:gap-8 md:grid-cols-2">
            {locations.map((loc, idx) => (
              <article
                key={loc.name}
                className="group relative overflow-hidden border border-gold/15 bg-gradient-to-br from-noir-light/60 to-noir/95 p-10 lg:p-12 transition-colors hover:border-gold/40"
              >
                <span
                  aria-hidden
                  className="pointer-events-none absolute right-5 top-3 font-display text-7xl text-cream/[0.05]"
                >
                  {String(idx + 1).padStart(2, '0')}
                </span>

                <div className="mb-6 flex items-center gap-3">
                  <div className="h-px w-10 bg-gold/40" />
                  <span className="text-[0.55rem] tracking-[0.5em] uppercase text-gold/60 font-sans">
                    Voulez-Vous
                  </span>
                </div>

                <h3 className="font-display text-4xl lg:text-5xl text-cream tracking-[0.05em] mb-6">
                  {loc.name}
                </h3>

                <address className="not-italic font-body text-sm leading-[1.9] text-cream/70 mb-8">
                  {loc.address.map((line, i) => (
                    <span key={i} className="block">
                      {line}
                    </span>
                  ))}
                </address>

                <div className="space-y-3 text-sm font-body">
                  <div className="flex items-center gap-3">
                    <span className="text-[0.55rem] tracking-[0.4em] uppercase text-gold/55 w-16">
                      Email
                    </span>
                    <a
                      href={`mailto:${loc.email}`}
                      className="text-cream/80 hover:text-gold transition-colors duration-500"
                    >
                      {loc.email}
                    </a>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="text-[0.55rem] tracking-[0.4em] uppercase text-gold/55 w-16 shrink-0 pt-1">
                      Hours
                    </span>
                    <span className="text-cream/65 text-[0.7rem] tracking-[0.18em] uppercase leading-[1.7]">
                      {loc.hours}
                    </span>
                  </div>
                </div>

                <div className="pointer-events-none absolute bottom-0 right-0 w-24 h-24 bg-gradient-to-tl from-crimson/[0.05] to-transparent" />
              </article>
            ))}
          </div>
        </div>
      </SectionSpotlight>

      {/* Departments grid */}
      <section className="py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-6">
          <Eyebrow
            label="Departments"
            number="— 03"
            className="justify-center mb-14"
          />

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {departments.map((d, i) => (
              <a
                key={d.email}
                href={`mailto:${d.email}`}
                className="group relative block border border-gold/15 bg-noir-light/30 p-7 transition-all duration-500 hover:border-gold/45 hover:bg-noir-light/50"
              >
                <span
                  aria-hidden
                  className="pointer-events-none absolute right-3 top-2 font-display text-5xl text-cream/[0.04]"
                >
                  {String(i + 1).padStart(2, '0')}
                </span>

                <div className="h-px w-8 bg-gold/40 mb-5 transition-all duration-500 group-hover:w-12" />

                <h4 className="font-display text-xl text-cream mb-3">
                  {d.label}
                </h4>
                <p className="font-body text-xs leading-relaxed text-cream/55 mb-5 min-h-[2.5rem]">
                  {d.desc}
                </p>

                <span className="inline-flex items-center gap-2 text-[0.6rem] tracking-[0.3em] uppercase text-gold/65 group-hover:text-gold transition-colors duration-500">
                  {d.email}
                  <span
                    aria-hidden
                    className="h-px w-5 bg-gold/40 transition-all duration-500 group-hover:w-8 group-hover:bg-gold"
                  />
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* General enquiry CTA */}
      <section className="pb-32">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <GoldDivider variant="ornament" className="mb-12 max-w-xs mx-auto" />

          <Eyebrow
            label="General Enquiry"
            number="— 04"
            className="justify-center mb-8"
          />

          <h2 className="font-display text-4xl md:text-5xl text-cream mb-6 leading-tight">
            Not sure who to write to?
          </h2>
          <p className="mb-10 font-body text-base lg:text-lg text-cream/70 leading-relaxed">
            Drop us a line and we will route your message to the right team. We reply within 24 hours.
          </p>

          <a
            href="mailto:hello@voulezvous.com"
            className="inline-flex items-center gap-4 border border-gold/40 px-10 py-4 font-body text-sm uppercase tracking-[0.3em] text-cream transition-all duration-500 hover:border-gold hover:bg-gold/5 hover:text-gold"
          >
            Write to us
            <span aria-hidden className="h-px w-10 bg-gold/40" />
          </a>

          <div className="mt-16 flex flex-wrap items-center justify-center gap-x-7 gap-y-3 font-body uppercase tracking-[0.3em] text-xs text-cream/55">
            <a href="#" className="hover:text-gold transition-colors duration-500">
              Instagram
            </a>
            <span aria-hidden className="text-gold/25">·</span>
            <a href="#" className="hover:text-gold transition-colors duration-500">
              Facebook
            </a>
            <span aria-hidden className="text-gold/25">·</span>
            <a
              href="mailto:hello@voulezvous.com"
              className="hover:text-gold transition-colors duration-500"
            >
              hello@voulezvous.com
            </a>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
