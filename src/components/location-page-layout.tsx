"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useInView } from "motion/react";
import type { LocationDetail, Locale } from "@/lib/types";
import { HeroMenu } from "@/components/layout/hero-menu";
import { MenusListContent } from "@/components/menu/MenusListContent";
import { SpaceCarousel } from "@/components/ui/space-carousel";

interface VenueSpace {
  title: string;
  features: string[];
  description: string[];
  /** Optional images for the carousel beside the text. */
  images?: string[];
}

interface OverviewStat {
  value: string;
  label: string;
}

interface LocationOverview {
  eyebrow: string;
  title: string;
  description: string;
  stats: OverviewStat[];
  features: string[];
}

interface LocationPageProps {
  city: string;
  images: { src: string; alt: string }[];
  spaces: VenueSpace[];
  overview?: LocationOverview;
  locale?: Locale;
  locationSlug?: string;
  menus?: LocationDetail["menus"];
}

function VenueSpaceCard({
  space,
  index,
}: {
  space: VenueSpace;
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });
  const hasImages = (space.images?.length ?? 0) > 0;
  // Alternate: even index → text-left/carousel-right, odd → carousel-left/text-right
  const carouselFirst = index % 2 === 1;

  const TextBlock = (
    <div className="relative z-10">
      <span className="block text-[3rem] lg:text-[4rem] font-display font-normal leading-none text-gold/15 mb-2 select-none pointer-events-none">
        {String(index + 1).padStart(2, "0")}
      </span>

      <div className="h-px w-12 mb-6 bg-gradient-to-r from-crimson to-gold/30" />

      <h3 className="font-display text-[clamp(1.8rem,3vw,2.6rem)] font-normal tracking-wide text-cream mb-4">
        {space.title}
      </h3>

      <div className="flex flex-wrap items-center gap-x-5 gap-y-2 mb-6">
        {space.features.map((feature, i) => (
          <span
            key={feature}
            className="flex items-center gap-2 text-[0.6rem] tracking-[0.2em] uppercase text-gold/55 font-sans"
          >
            {i > 0 && <span className="block h-3 w-px bg-gold/20 -ml-2" />}
            {feature}
          </span>
        ))}
      </div>

      <div className="space-y-4">
        {space.description.map((paragraph, i) => (
          <p
            key={i}
            className="text-[0.85rem] leading-[1.85] text-cream/60 font-sans"
          >
            {paragraph}
          </p>
        ))}
      </div>
    </div>
  );

  const ImageBlock = hasImages ? (
    <div className="relative">
      <SpaceCarousel images={space.images!} alt={space.title} />
    </div>
  ) : null;

  return (
    <motion.div
      ref={ref}
      className="group relative"
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{
        duration: 0.8,
        delay: index * 0.1,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      <div
        className="relative overflow-hidden border border-cream/[0.04] p-6 lg:p-9 transition-colors duration-700 hover:border-cream/[0.08]"
        style={{
          background:
            "linear-gradient(160deg, rgba(26,26,26,0.6), rgba(10,10,10,0.95))",
        }}
      >
        <div
          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"
          style={{
            background:
              "radial-gradient(circle at 50% 0%, rgba(139,0,0,0.08), transparent 70%)",
          }}
        />

        {hasImages ? (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10 items-center">
            {carouselFirst ? (
              <>
                <div className="order-2 lg:order-1">{ImageBlock}</div>
                <div className="order-1 lg:order-2">{TextBlock}</div>
              </>
            ) : (
              <>
                <div>{TextBlock}</div>
                <div>{ImageBlock}</div>
              </>
            )}
          </div>
        ) : (
          /* Fallback: text-only, full width */
          TextBlock
        )}

        <div className="absolute bottom-0 right-0 w-16 h-16 pointer-events-none bg-gradient-to-tl from-crimson/[0.04] to-transparent" />
      </div>
    </motion.div>
  );
}

function OverviewBlock({ overview }: { overview: LocationOverview }) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <motion.div
      ref={ref}
      className="relative"
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="text-center mb-10 lg:mb-12">
        <span className="block text-[0.55rem] tracking-[0.55em] uppercase text-gold/55 mb-3 font-sans">
          {overview.eyebrow}
        </span>
        <h2 className="font-display text-[clamp(2rem,4.5vw,3.5rem)] font-normal leading-[1.05] tracking-wide text-cream">
          {overview.title}
        </h2>
        <div className="mx-auto mt-5 flex items-center justify-center gap-3">
          <div className="h-px w-12 bg-gradient-to-r from-transparent to-gold/40" />
          <div className="h-1 w-1 rotate-45 bg-gold/55" />
          <div className="h-px w-12 bg-gradient-to-l from-transparent to-gold/40" />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-10 items-start max-w-5xl mx-auto">
        {overview.stats.length > 0 && (
          <div className="md:col-span-5 flex flex-row gap-8 lg:gap-10 justify-center md:justify-start">
            {overview.stats.map((stat, i) => (
              <div
                key={stat.label}
                className={`text-left ${i > 0 ? "border-l border-gold/25 pl-8 lg:pl-10" : ""}`}
              >
                <span className="block text-[0.55rem] tracking-[0.45em] uppercase text-gold/65 font-sans mb-2">
                  {stat.label}
                </span>
                <span className="block font-display text-[clamp(3rem,5vw,4.5rem)] font-normal leading-none text-cream">
                  {stat.value}
                </span>
              </div>
            ))}
          </div>
        )}

        <div
          className={`${overview.stats.length > 0 ? "md:col-span-7" : "md:col-span-12"} relative border border-gold/20 px-6 py-7 lg:px-8 lg:py-9 bg-noir/40`}
        >
          <div className="absolute top-0 left-0 w-3 h-3 border-t border-l border-gold/55" />
          <div className="absolute top-0 right-0 w-3 h-3 border-t border-r border-gold/55" />
          <div className="absolute bottom-0 left-0 w-3 h-3 border-b border-l border-gold/55" />
          <div className="absolute bottom-0 right-0 w-3 h-3 border-b border-r border-gold/55" />
          <p className="text-[0.92rem] leading-[1.85] text-cream/75 font-sans">
            {overview.description}
          </p>
        </div>
      </div>

      {overview.features.length > 0 && (
        <div className="mt-9 flex flex-wrap items-center justify-center gap-2 lg:gap-3 max-w-4xl mx-auto">
          {overview.features.map((feat) => (
            <span
              key={feat}
              className="inline-block border border-gold/30 px-4 py-2 text-[0.62rem] tracking-[0.3em] uppercase text-cream/75 font-sans hover:border-gold/60 hover:text-cream transition-colors duration-500"
            >
              {feat}
            </span>
          ))}
        </div>
      )}
    </motion.div>
  );
}

export default function LocationPageLayout({
  city,
  images,
  spaces,
  overview,
  locale,
  locationSlug,
  menus,
}: LocationPageProps) {
  const heroRef = useRef<HTMLDivElement>(null);
  const isHeroInView = useInView(heroRef, { once: true });
  const galleryRef = useRef<HTMLDivElement>(null);
  const isGalleryInView = useInView(galleryRef, { once: true, margin: "-60px" });

  const galleryImages = images.slice(0, 3);

  return (
    <>
      {/* Hero — tightened from 70dvh to 42dvh */}
      <section className="relative h-[42dvh] min-h-[340px] w-full overflow-hidden bg-noir flex items-center justify-center">
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 80% 60% at 50% 40%, rgba(139,0,0,0.15), transparent 70%), linear-gradient(to bottom, #0a0a0a, #0d1a19 50%, #0a0a0a)",
          }}
        />

        <div ref={heroRef} className="relative z-10 text-center px-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={isHeroInView ? { opacity: 1 } : {}}
            transition={{ duration: 1.2 }}
          >
            <motion.div
              className="mb-5"
              initial={{ opacity: 0, y: -10 }}
              animate={isHeroInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <Link
                href="/"
                className="inline-flex items-center gap-3 text-[0.55rem] tracking-[0.4em] uppercase text-cream/40 hover:text-gold/60 transition-colors duration-500 font-sans group"
              >
                <div className="h-px w-6 bg-gold/20 group-hover:w-10 group-hover:bg-gold/40 transition-all duration-500" />
                Back to Home
              </Link>
            </motion.div>

            <motion.span
              className="block text-[0.55rem] tracking-[0.6em] uppercase text-gold/45 mb-3 font-sans"
              initial={{ opacity: 0 }}
              animate={isHeroInView ? { opacity: 1 } : {}}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              Voulez Vous
            </motion.span>

            <motion.h1
              className="font-display text-[clamp(3rem,8vw,7rem)] font-normal leading-[0.85] tracking-[0.2em] text-cream"
              initial={{ opacity: 0, y: 20 }}
              animate={isHeroInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 1.1, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            >
              {city.toUpperCase()}
            </motion.h1>

            <motion.div
              className="mx-auto mt-5 flex items-center justify-center gap-3"
              initial={{ opacity: 0 }}
              animate={isHeroInView ? { opacity: 1 } : {}}
              transition={{ duration: 1.1, delay: 0.4 }}
            >
              <div className="h-px w-14 bg-gradient-to-r from-transparent to-gold/40" />
              <div className="h-1 w-1 rotate-45 bg-gold/50" />
              <div className="h-px w-14 bg-gradient-to-l from-transparent to-gold/40" />
            </motion.div>
          </motion.div>
        </div>

        <div className="grain-overlay absolute inset-0 z-20 pointer-events-none" />
      </section>

      {/* Gallery (3 images) + location overview */}
      <section className="relative py-12 lg:py-16 overflow-hidden bg-noir">
        <div className="section-divider" />

        <div ref={galleryRef} className="mx-auto max-w-7xl px-6 lg:px-12 mt-8">
          {/* 3-image gallery — all share the same height on desktop */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6 items-stretch">
            {galleryImages[0] && (
              <motion.div
                className="lg:col-span-3 relative h-[55vw] sm:h-[45vw] lg:h-[460px] overflow-hidden border border-cream/[0.04]"
                initial={{ opacity: 0, x: -30 }}
                animate={isGalleryInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              >
                <Image
                  src={galleryImages[0].src}
                  alt={galleryImages[0].alt}
                  fill
                  className="object-cover brightness-110"
                  sizes="(max-width: 1024px) 100vw, 25vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-noir/40 to-transparent" />
              </motion.div>
            )}

            {galleryImages[1] && (
              <motion.div
                className="lg:col-span-6 relative h-[55vw] sm:h-[45vw] lg:h-[460px] overflow-hidden border border-gold/[0.1]"
                initial={{ opacity: 0, y: 30 }}
                animate={isGalleryInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.9, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              >
                <Image
                  src={galleryImages[1].src}
                  alt={galleryImages[1].alt}
                  fill
                  className="object-cover brightness-110"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-noir/30 to-transparent" />
                <div className="absolute top-0 left-0 w-4 h-4 border-t border-l border-gold/40" />
                <div className="absolute top-0 right-0 w-4 h-4 border-t border-r border-gold/40" />
                <div className="absolute bottom-0 left-0 w-4 h-4 border-b border-l border-gold/40" />
                <div className="absolute bottom-0 right-0 w-4 h-4 border-b border-r border-gold/40" />
              </motion.div>
            )}

            {galleryImages[2] && (
              <motion.div
                className="lg:col-span-3 relative h-[55vw] sm:h-[45vw] lg:h-[460px] overflow-hidden border border-cream/[0.04]"
                initial={{ opacity: 0, x: 30 }}
                animate={isGalleryInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              >
                <Image
                  src={galleryImages[2].src}
                  alt={galleryImages[2].alt}
                  fill
                  className="object-cover brightness-110"
                  sizes="(max-width: 1024px) 100vw, 25vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-noir/40 to-transparent" />
              </motion.div>
            )}
          </div>

          {/* Location-wide overview — sits between the 3 images and the venue cards */}
          {overview && (
            <div className="mt-14 lg:mt-16">
              <OverviewBlock overview={overview} />
            </div>
          )}
        </div>
      </section>

      {/* Venue spaces — original 3 cards, untouched */}
      <section className="relative py-12 lg:py-16 overflow-hidden bg-noir">
        <div className="section-divider" />

        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 70% 40% at 50% 50%, rgba(139,0,0,0.03), transparent)",
          }}
        />

        <div className="mx-auto max-w-7xl px-6 lg:px-12 mt-10">
          <div className="space-y-10 lg:space-y-12">
            {spaces.map((space, index) => (
              <VenueSpaceCard key={space.title} space={space} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* Menus preview */}
      {menus && menus.length > 0 && locationSlug && locale && (
        <section className="py-14 lg:py-20">
          <HeroMenu
            eyebrow="Menus"
            eyebrowNumber={String(spaces.length + 1).padStart(2, "0")}
            title="Explore our menus"
            variant="compact"
          />
          <MenusListContent
            location={{
              id: 0,
              slug: locationSlug,
              name: "",
              address: null,
              phone: null,
              menus,
            }}
            locale={locale}
          />
        </section>
      )}

      {/* Closing CTA — editorial sign-off, replaces empty "Back to Home" strip */}
      <section className="relative overflow-hidden bg-noir">
        <div className="section-divider" />

        {/* Soft crimson glow */}
        <div
          aria-hidden
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 60% 50% at 50% 60%, rgba(139,0,0,0.07), transparent 70%)",
          }}
        />

        <div className="relative mx-auto max-w-3xl px-6 py-16 lg:py-20 text-center">
          {/* Top ornament */}
          <div className="mx-auto mb-6 flex items-center justify-center gap-3">
            <div className="h-px w-14 bg-gradient-to-r from-transparent to-gold/40" />
            <div className="h-1 w-1 rotate-45 bg-gold/55" />
            <div className="h-px w-14 bg-gradient-to-l from-transparent to-gold/40" />
          </div>

          <span className="block text-[0.55rem] tracking-[0.55em] uppercase text-gold/60 mb-4 font-sans">
            Voulez-Vous · {city}
          </span>

          <h3 className="font-display text-[clamp(2rem,4.5vw,3.25rem)] font-normal leading-[1.05] tracking-wide text-cream mb-3">
            Ready to be our guest?
          </h3>

          <p className="font-body text-sm lg:text-base leading-relaxed text-cream/65 max-w-xl mx-auto mb-10">
            Reserve a table for the dinner show, plan a private affair, or simply ask us anything — we are listening.
          </p>

          {/* Dual CTA */}
          <div className="flex flex-wrap items-center justify-center gap-4">
            <a
              href="mailto:reserve@voulezvous.com"
              className="group relative inline-flex items-center gap-3 px-9 py-3.5 border border-gold/55 bg-gold/[0.06] text-[0.65rem] tracking-[0.45em] uppercase text-gold hover:bg-gold/[0.12] hover:border-gold transition-all duration-500"
            >
              <span>Reserve a Table</span>
              <span aria-hidden className="h-px w-7 bg-gold/50 group-hover:w-12 transition-all duration-500" />
            </a>

            <Link
              href="/contact"
              className="group inline-flex items-center gap-3 px-7 py-3.5 text-[0.65rem] tracking-[0.45em] uppercase text-cream/65 hover:text-gold transition-colors duration-500"
            >
              <span>Contact</span>
              <span aria-hidden className="h-px w-5 bg-cream/25 group-hover:w-9 group-hover:bg-gold transition-all duration-500" />
            </Link>
          </div>

          {/* Discreet back link */}
          <div className="mt-12 flex items-center justify-center gap-3">
            <div className="h-px w-8 bg-gold/20" />
            <Link
              href="/"
              className="text-[0.55rem] tracking-[0.45em] uppercase text-cream/40 hover:text-gold/70 transition-colors duration-500 font-sans"
            >
              ← Back to Home
            </Link>
            <div className="h-px w-8 bg-gold/20" />
          </div>
        </div>
      </section>
    </>
  );
}
