"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useInView } from "motion/react";

const locations = [
  {
    name: "Chicago",
    tagline: "Where the night began",
    image: "/images/chihome.png",
    href: "/chicago",
    accent: "#8b0000",
    stats: ["350 Guests", "3h Cabaret Show", "Live DJ"],
  },
  {
    name: "Naples",
    tagline: "Where the night lives on",
    image: "/images/naphome.JPG",
    href: "/naples",
    accent: "#c8a96e",
    stats: ["350 Guests", "4 Digital Screens", "DJ Booth"],
  },
];

function LocationCard({
  location,
  index,
}: {
  location: (typeof locations)[0];
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });
  const isFirst = index === 0;

  return (
    <motion.div
      ref={ref}
      className="group relative"
      style={{ marginTop: 0 }}
      initial={{ opacity: 0, y: 60 }}
      animate={
        isInView
          ? {
              opacity: 1,
              y: [0, isFirst ? -10 : 10, 0],
            }
          : {}
      }
      transition={
        isInView
          ? {
              opacity: { duration: 0.9, delay: index * 0.15 },
              y: {
                duration: 4,
                delay: index * 0.15 + 0.9,
                repeat: Infinity,
                repeatType: "loop" as const,
                ease: "easeInOut",
              },
            }
          : { duration: 0.9, delay: index * 0.15, ease: [0.22, 1, 0.36, 1] }
      }
    >
      <a href={location.href} className="block">
        <div
          className="relative overflow-hidden border border-cream/[0.04] transition-colors duration-700 hover:border-cream/[0.1]"
          style={{
            background:
              "linear-gradient(160deg, rgba(26,26,26,0.8), rgba(10,10,10,0.98))",
          }}
        >
          {/* Image */}
          <div className="relative aspect-[16/10] overflow-hidden">
            <Image
              src={location.image}
              alt={`Voulez Vous ${location.name}`}
              fill
              className="object-cover brightness-125 saturate-[1.05] transition-transform duration-[2s] ease-out group-hover:scale-[1.05] will-change-transform"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
            {/* Gradient overlays — softened so the brighter image reads through */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a]/95 via-[#0a0a0a]/15 to-transparent" />
            <div
              className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700"
              style={{
                background: `radial-gradient(ellipse at center, ${location.accent}15, transparent 70%)`,
              }}
            />
          </div>

          {/* Content overlay */}
          <div className="relative px-8 lg:px-10 pb-10 -mt-20 z-10">
            {/* Accent line */}
            <div
              className="h-px w-16 mb-6 origin-left transition-all duration-700 group-hover:w-24"
              style={{ background: location.accent }}
            />

            {/* Location label */}
            <span className="block text-[0.5rem] tracking-[0.6em] uppercase text-gold/40 mb-3 font-sans">
              Voulez Vous
            </span>

            {/* City name */}
            <h3 className="font-display text-[clamp(2rem,4vw,3.5rem)] font-normal tracking-[0.15em] text-cream mb-4 transition-colors duration-500 group-hover:text-gold/90">
              {location.name.toUpperCase()}
            </h3>

            {/* Tagline */}
            <p className="text-[0.8rem] italic text-cream/40 font-display mb-6">
              {location.tagline}
            </p>

            {/* Stats row */}
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
              {location.stats.map((stat, i) => (
                <span
                  key={stat}
                  className="flex items-center gap-2 text-[0.65rem] tracking-[0.2em] uppercase text-cream/40 font-sans"
                >
                  {i > 0 && (
                    <span className="block h-3 w-px bg-gold/15 -ml-3 mr-0" />
                  )}
                  {stat}
                </span>
              ))}
            </div>

            {/* Explore CTA */}
            <div className="mt-8 flex items-center gap-3 group/cta">
              <span className="text-[0.6rem] tracking-[0.4em] uppercase text-gold/50 group-hover:text-gold/80 transition-colors duration-500 font-sans">
                Explore
              </span>
              <motion.div
                className="h-px w-8 group-hover:w-14 transition-all duration-500"
                style={{
                  background: `linear-gradient(to right, ${location.accent}, transparent)`,
                }}
              />
            </div>
          </div>

          {/* Corner accents */}
          <div
            className="absolute top-0 left-0 w-8 h-8 border-t border-l opacity-0 group-hover:opacity-100 transition-opacity duration-500"
            style={{ borderColor: `${location.accent}40` }}
          />
          <div
            className="absolute bottom-0 right-0 w-8 h-8 border-b border-r opacity-0 group-hover:opacity-100 transition-opacity duration-500"
            style={{ borderColor: `${location.accent}40` }}
          />
        </div>
      </a>
    </motion.div>
  );
}

export default function LocationsSection() {
  const headerRef = useRef<HTMLDivElement>(null);
  const isHeaderInView = useInView(headerRef, { once: true, margin: "-80px" });

  return (
    <section
      className="relative py-16 lg:py-24 overflow-hidden bg-noir"
    >
      {/* Top divider */}
      <div className="section-divider" />

      {/* Background accent */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 60% 40% at 50% 30%, rgba(139,0,0,0.04), transparent)",
        }}
      />

      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        {/* Section header */}
        <motion.div
          ref={headerRef}
          className="mb-12 lg:mb-16 text-center"
          initial={{ opacity: 0, y: 30 }}
          animate={isHeaderInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="flex items-center justify-center gap-4 mb-8">
            <div className="h-px w-12 bg-gold/30" />
            <span className="text-[0.55rem] tracking-[0.5em] uppercase text-gold/50 font-sans">
              Our Locations
            </span>
            <div className="h-px w-12 bg-gold/30" />
          </div>
          <h2 className="font-display text-[clamp(2.5rem,5vw,4rem)] font-normal leading-[1.1] tracking-wide text-cream">
            Two Cities.
            <br />
            <span className="text-gradient-gold italic">One Night.</span>
          </h2>
        </motion.div>

        {/* Location cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
          {locations.map((location, index) => (
            <LocationCard key={location.name} location={location} index={index} />
          ))}
        </div>
      </div>

      {/* Film grain */}
      <div className="grain-overlay absolute inset-0 z-10 pointer-events-none" />
    </section>
  );
}
