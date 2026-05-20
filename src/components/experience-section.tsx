"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useInView } from "motion/react";

const experiences = [
  {
    number: "01",
    title: "The Show",
    subtitle: "Performance at the Core",
    description:
      "Movement and physicality are central. Acrobatics, suspension, and exaggerated gesture introduce verticality and drama. The body becomes part of the architecture of the space.",
    accent: "#8b0000",
  },
  {
    number: "02",
    title: "The Table",
    subtitle: "Styling & Glamour",
    description:
      "Costuming and styling reference classic cabaret codes. Corsetry, gloves, feathers, precise posture. These details evoke refinement and theatrical presence without becoming costume-like.",
    accent: "#c8a96e",
  },
  {
    number: "03",
    title: "The Night",
    subtitle: "Space as Stage",
    description:
      "Every setting is treated as a stage. Drapery, banquet tables, table settings, chandeliers — objects are scaled and positioned to feel performative. Nothing is casual. Everything feels intentional.",
    accent: "#c41e3a",
  },
];

function ExperienceCard({
  item,
  index,
}: {
  item: (typeof experiences)[0];
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <motion.div
      ref={ref}
      className="group relative"
      style={{
        marginTop: index === 1 ? "5rem" : index === 2 ? "2.5rem" : 0,
      }}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{
        duration: 0.8,
        delay: index * 0.12,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      <div
        className="relative overflow-hidden border border-cream/[0.03] p-8 lg:p-10 transition-colors duration-700 hover:border-cream/[0.06]"
        style={{
          background:
            "linear-gradient(160deg, rgba(26,26,26,0.6), rgba(10,10,10,0.95))",
        }}
      >
        {/* Hover spotlight — pointer-events-none */}
        <div
          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"
          style={{
            background: `radial-gradient(circle at 50% 0%, ${item.accent}12, transparent 70%)`,
          }}
        />

        {/* Ghost number — uniform gold, clearly visible on every card */}
        <span
          className="block text-[5rem] lg:text-[7rem] font-display font-normal leading-none absolute -top-2 -right-1 pointer-events-none select-none"
          style={{ color: "#c8a96e", opacity: 0.22 }}
        >
          {item.number}
        </span>

        {/* Top accent line */}
        <div
          className="h-px w-10 mb-8 origin-left transition-all duration-700 group-hover:w-16"
          style={{ background: item.accent }}
        />

        {/* Content */}
        <div className="relative z-10">
          <span className="block text-[0.55rem] tracking-[0.45em] uppercase text-cream/40 mb-3 font-sans">
            {item.subtitle}
          </span>
          <h3 className="font-display text-[clamp(1.8rem,3vw,2.5rem)] font-normal tracking-wide text-cream mb-5">
            {item.title}
          </h3>
          <p className="text-[0.8rem] leading-[1.8] text-cream/45 max-w-sm font-sans">
            {item.description}
          </p>
        </div>

        {/* Bottom corner triangle */}
        <div
          className="absolute bottom-0 right-0 w-12 h-12 pointer-events-none"
          style={{
            background: `linear-gradient(135deg, transparent 50%, ${item.accent}06 50%)`,
          }}
        />
      </div>
    </motion.div>
  );
}

export default function ExperienceSection() {
  const headerRef = useRef<HTMLDivElement>(null);
  const isHeaderInView = useInView(headerRef, { once: true, margin: "-80px" });

  return (
    <section className="relative py-16 lg:py-24 overflow-hidden bg-noir">
      {/* Top divider */}
      <div className="section-divider" />

      {/* Background accent */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 70% 40% at 65% 50%, rgba(139,0,0,0.03), transparent)",
        }}
      />

      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        {/* Header row — title on left, editorial cabaret image on right.
           The image lives in its own column above the cards on desktop,
           and is hidden on mobile to avoid clutter. */}
        <div className="mb-12 lg:mb-16 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end">
          <motion.div
            ref={headerRef}
            className="lg:col-span-6 max-w-xl"
            initial={{ opacity: 0, y: 30 }}
            animate={isHeaderInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="flex items-center gap-4 mb-8">
              <div className="h-px w-12 bg-gold/30" />
              <span className="text-[0.55rem] tracking-[0.5em] uppercase text-gold/50 font-sans">
                The Experience
              </span>
            </div>
            <h2 className="font-display text-[clamp(2.5rem,5vw,4rem)] font-normal leading-[1.1] tracking-wide text-cream">
              Three Acts of
              <br />
              <span className="text-gradient-gold italic">Indulgence</span>
            </h2>
          </motion.div>

          <motion.div
            className="hidden lg:block lg:col-span-6 relative"
            initial={{ opacity: 0, x: 30 }}
            animate={isHeaderInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="relative aspect-[16/9] overflow-hidden border border-gold/15">
              <Image
                src="/images/4.png"
                alt="Cabaret aerialist on red silk"
                fill
                sizes="(max-width: 1024px) 100vw, 45vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-noir/40 via-transparent to-transparent" />
              <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-noir/30" />
              {/* Corner glints */}
              <div className="absolute top-0 left-0 w-4 h-4 border-t border-l border-gold/50" />
              <div className="absolute top-0 right-0 w-4 h-4 border-t border-r border-gold/50" />
              <div className="absolute bottom-0 left-0 w-4 h-4 border-b border-l border-gold/50" />
              <div className="absolute bottom-0 right-0 w-4 h-4 border-b border-r border-gold/50" />
            </div>
          </motion.div>
        </div>

        {/* Cards grid — full width below the header row */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-5">
          {experiences.map((item, index) => (
            <ExperienceCard key={item.number} item={item} index={index} />
          ))}
        </div>
      </div>

      {/* Film grain */}
      <div className="grain-overlay absolute inset-0 z-10 pointer-events-none" />
    </section>
  );
}
