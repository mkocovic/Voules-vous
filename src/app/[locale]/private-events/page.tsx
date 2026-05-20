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

const eventTypes = [
  {
    slugKey: 'corporate',
    title: 'Corporate Events',
    desc: 'Discreet sections for corporate events. Bespoke menus, dedicated service.',
  },
  {
    slugKey: 'wedding',
    title: 'Weddings & Celebrations',
    desc: 'Voulez Vous offers a flexible layout that can be adjusted to fit weddings and celebrations of all styles. Depending on the configuration, the venue can accommodate from 150 up to 350 guests in an elegant cabaret-inspired atmosphere.',
  },
  {
    slugKey: 'afterdark',
    title: 'After Hours Private Bar',
    desc: 'Book the entire bar after 10 PM. Curated music program, premium lineup.',
  },
];

export const metadata = pageMetadata({
  title: 'Private Events — Corporate, Weddings & Buyouts',
  description:
    'Private events at Voulez-Vous — corporate gatherings, weddings up to 350 guests, and full venue buyouts in our Chicago and Naples cabaret lounges.',
  path: '/private-events',
  image: '/images/privatehero.png',
  imageAlt: 'Private events at Voulez-Vous',
});

export default async function PrivateEventsPage({ params }: Props) {
  const { locale } = await params;

  return (
    <PageShell locale={locale}>
      <JsonLd
        data={breadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Private Events', path: '/private-events' },
        ])}
        id="ld-private-events"
      />

      <HeroMenu
        eyebrow="Private"
        eyebrowNumber="01"
        title="Private Events"
        description="Curated experiences for intimate gatherings — from corporate dinners to weddings, held within our cabaret walls."
        variant="full"
        backgroundImage="/images/privatehero.png"
        backgroundAlt="Private events at Voulez-Vous"
      />

      <SectionSpotlight variant="mixed" className="py-24">
        <div className="mx-auto max-w-7xl px-6">
          <Eyebrow label="Event Types" number="— 02" className="justify-center mb-12" />

          <div className="grid gap-6 md:grid-cols-3">
            {eventTypes.map((et, i) => (
              <article
                key={et.slugKey}
                className="group relative overflow-hidden border border-gold/15 bg-gradient-to-br from-noir-light/60 to-noir/95 p-10 transition-colors hover:border-gold/40"
              >
                <span
                  aria-hidden
                  className="pointer-events-none absolute right-4 top-2 font-display text-6xl text-cream/[0.04]"
                >
                  {String(i + 1).padStart(2, '0')}
                </span>
                <h3 className="font-display text-3xl text-cream">{et.title}</h3>
                <p className="mt-4 font-body text-sm leading-relaxed text-cream/60">
                  {et.desc}
                </p>
              </article>
            ))}
          </div>
        </div>
      </SectionSpotlight>

      <section className="py-24">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <Eyebrow label="Capacity" number="— 03" className="justify-center mb-8" />

          <div className="grid gap-12 md:grid-cols-2">
            <div>
              <h4 className="font-display text-3xl text-cream mb-4">Chicago</h4>
              <GoldDivider className="my-4 max-w-[60%] mx-auto" />
              <dl className="space-y-2 font-body text-sm text-cream/70">
                <div className="flex justify-between">
                  <dt>Dining</dt>
                  <dd className="text-gold">80</dd>
                </div>
                <div className="flex justify-between">
                  <dt>Cocktail</dt>
                  <dd className="text-gold">120</dd>
                </div>
                <div className="flex justify-between">
                  <dt>Private room</dt>
                  <dd className="text-gold">24</dd>
                </div>
              </dl>
            </div>

            <div>
              <h4 className="font-display text-3xl text-cream mb-4">Naples</h4>
              <GoldDivider className="my-4 max-w-[60%] mx-auto" />
              <dl className="space-y-2 font-body text-sm text-cream/70">
                <div className="flex justify-between">
                  <dt>Dining</dt>
                  <dd className="text-gold">60</dd>
                </div>
                <div className="flex justify-between">
                  <dt>Cocktail</dt>
                  <dd className="text-gold">90</dd>
                </div>
                <div className="flex justify-between">
                  <dt>Private room</dt>
                  <dd className="text-gold">18</dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </section>

      <section className="pb-32">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <GoldDivider variant="ornament" className="mb-12 max-w-xs mx-auto" />
          <h2 className="font-display text-4xl md:text-5xl text-cream mb-6">
            Make an inquiry
          </h2>
          <p className="mb-10 font-body text-lg text-cream/65">
            Tell us about your event and our team will respond within 24 hours.
          </p>
          <a
            href="mailto:events@voulezvous.com"
            className="inline-flex items-center gap-4 border border-gold/40 px-10 py-4 font-body text-sm uppercase tracking-[0.3em] text-cream transition hover:border-gold hover:bg-gold/5 hover:text-gold"
          >
            Inquire now
            <span aria-hidden className="h-px w-10 bg-gold/40" />
          </a>
        </div>
      </section>
    </PageShell>
  );
}
