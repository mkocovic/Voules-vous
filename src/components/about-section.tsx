"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform, useInView } from "motion/react";

export default function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(textRef, { once: true, margin: "-80px" });

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const heroY = useTransform(scrollYProgress, [0, 1], [60, -60]);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden"
      style={{
        background:
          "linear-gradient(135deg, #0a0a0a 0%, #0d1a19 50%, #0a0a0a 100%)",
      }}
    >
      {/* Top divider */}
      <div className="section-divider" />

      {/* Subtle spotlight */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 50% 35% at 25% 15%, rgba(139,0,0,0.06), transparent)",
        }}
      />

      <div className="mx-auto max-w-7xl px-6 lg:px-12 py-16 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Text column — left */}
          <motion.div
            ref={textRef}
            className="relative z-10"
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          >
            {/* Section label */}
            <div className="flex items-center gap-4 mb-10">
              <div className="h-px w-12 bg-gold/30" />
              <span className="text-[0.55rem] tracking-[0.5em] uppercase text-gold/50 font-sans">
                Our World
              </span>
            </div>

            {/* Poetic text */}
            <div className="relative">
              <span className="block font-display text-[3.5rem] leading-none text-gold/15 -mb-4">
                &ldquo;
              </span>

              <p className="font-display text-[clamp(1.05rem,2vw,1.35rem)] leading-[2.1] tracking-wide text-cream/50 italic">
                The night breathes.
                <br />
                Candlelight trembles. Crystal catches the glow.
                <br />
                A stage alive with velvet and spectacle.
              </p>

              <p className="font-display text-[clamp(1.05rem,2vw,1.35rem)] leading-[2.1] tracking-wide text-cream/50 italic mt-5">
                Dine on flavors drawn from across the world —
                <br />
                then let the cocktails do the rest.
                <br />
                As the final curtain falls, the music rises.
                <br />
                The room reinvents itself.
              </p>

              <p className="font-display text-[clamp(1.1rem,2.1vw,1.4rem)] leading-[2.1] tracking-wide text-cream/60 italic mt-5">
                By midnight, you won&apos;t want to leave.
              </p>

              <p className="font-display text-[clamp(1.15rem,2.2vw,1.5rem)] leading-[2.1] tracking-wide text-gold/60 mt-1">
                And you won&apos;t have to.
              </p>

              <span className="block font-display text-[3.5rem] leading-none text-gold/15 text-right -mt-4">
                &rdquo;
              </span>
            </div>

            {/* Accent line */}
            <motion.div
              className="mt-6 h-px w-full origin-left"
              style={{
                background:
                  "linear-gradient(to right, rgba(139,0,0,0.3), rgba(200,169,110,0.15), transparent)",
              }}
              initial={{ scaleX: 0 }}
              animate={isInView ? { scaleX: 1 } : {}}
              transition={{ duration: 1.2, delay: 0.4, ease: "easeOut" }}
            />
          </motion.div>

          {/* Image column — right, single dominant cabaret portrait */}
          <div className="relative">
            {/* Decorative gold corners — frame the editorial image */}
            <div className="absolute -top-3 -left-3 w-10 h-10 border-t border-l border-gold/30 z-30 pointer-events-none" />
            <div className="absolute -bottom-3 -right-3 w-10 h-10 border-b border-r border-gold/30 z-30 pointer-events-none" />

            <motion.div
              className="relative w-full aspect-[3/4] overflow-hidden gpu-accelerated"
              style={{ y: heroY }}
              initial={{ opacity: 0, scale: 1.04 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 1.1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            >
              <Image
                src="/images/7fcd53a2-ea8e-45a1-8bdb-f927b34bba1e.JPG"
                alt="Aerial cabaret performer in red silk"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 45vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a]/55 via-transparent to-[#0a0a0a]/15" />
              <div className="absolute inset-0 border border-cream/[0.05]" />
            </motion.div>

            {/* Editorial caption strip below image */}
            <motion.div
              className="mt-4 flex items-center gap-3 justify-end pr-1"
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ duration: 0.8, delay: 0.7 }}
            >
              <div className="h-px w-10 bg-gold/30" />
              <span className="text-[0.55rem] tracking-[0.5em] uppercase text-gold/45 font-sans">
                Acte I — Suspension
              </span>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Film grain */}
      <div className="grain-overlay absolute inset-0 z-10 pointer-events-none" />
    </section>
  );
}
