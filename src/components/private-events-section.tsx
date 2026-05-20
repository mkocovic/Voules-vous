"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useInView } from "motion/react";

export default function PrivateEventsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-80px" });

  return (
    <section
      ref={sectionRef}
      className="relative py-16 lg:py-24 overflow-hidden"
      style={{
        background:
          "linear-gradient(180deg, #0a0a0a 0%, #0d1a19 40%, #0a0a0a 100%)",
      }}
    >
      <div className="section-divider" />

      {/* Background spotlights */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 40% 50% at 30% 40%, rgba(139,0,0,0.06), transparent), radial-gradient(ellipse 40% 50% at 70% 60%, rgba(200,169,110,0.04), transparent)",
        }}
      />

      <div className="mx-auto max-w-5xl px-6 lg:px-12 text-center">
        {/* Section label */}
        <motion.div
          className="flex items-center justify-center gap-4 mb-12"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8 }}
        >
          <div className="h-px w-12 bg-gold/30" />
          <span className="text-[0.55rem] tracking-[0.5em] uppercase text-gold/50 font-sans">
            Private Events
          </span>
          <div className="h-px w-12 bg-gold/30" />
        </motion.div>

        {/* Title */}
        <motion.h2
          className="font-display text-[clamp(2.5rem,6vw,5rem)] font-normal leading-[1] tracking-wide text-cream mb-8"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
        >
          Your Night.
          <br />
          <span className="text-gradient-gold italic">Your Rules.</span>
        </motion.h2>

        {/* Description */}
        <motion.p
          className="max-w-lg mx-auto text-[0.9rem] leading-[2] text-cream/40 font-sans mb-14"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          From intimate celebrations to grand corporate galas — every detail
          curated, every moment unforgettable. Let us design an evening that
          exists only for you.
        </motion.p>

        {/* Feature highlights */}
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-3 gap-8 mb-16 max-w-3xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.45 }}
        >
          {[
            { label: "Corporate Events", detail: "Meetings & Launches" },
            { label: "Celebrations", detail: "Birthdays & Anniversaries" },
            { label: "Exclusive Buyouts", detail: "Full Venue Access" },
          ].map((item, i) => (
            <div key={item.label} className="text-center">
              <motion.div
                className="h-px w-8 mx-auto mb-4 bg-gradient-to-r from-crimson to-gold/30"
                initial={{ scaleX: 0 }}
                animate={isInView ? { scaleX: 1 } : {}}
                transition={{ duration: 0.6, delay: 0.6 + i * 0.1 }}
              />
              <p className="text-[0.75rem] tracking-[0.2em] uppercase text-cream/50 font-sans mb-1">
                {item.label}
              </p>
              <p className="text-[0.65rem] text-cream/40 font-sans">
                {item.detail}
              </p>
            </div>
          ))}
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <Link
            href="/private-events"
            className="group relative inline-block px-14 py-5 overflow-hidden"
          >
            <div className="absolute inset-0 border border-gold/30 group-hover:border-gold/70 transition-colors duration-500" />
            <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out bg-gradient-to-r from-transparent via-gold/[0.08] to-transparent will-change-transform pointer-events-none" />
            <div className="absolute top-0 left-0 w-3 h-3 border-t border-l border-gold/50 group-hover:border-gold/80 transition-colors duration-500" />
            <div className="absolute top-0 right-0 w-3 h-3 border-t border-r border-gold/50 group-hover:border-gold/80 transition-colors duration-500" />
            <div className="absolute bottom-0 left-0 w-3 h-3 border-b border-l border-gold/50 group-hover:border-gold/80 transition-colors duration-500" />
            <div className="absolute bottom-0 right-0 w-3 h-3 border-b border-r border-gold/50 group-hover:border-gold/80 transition-colors duration-500" />
            <span className="relative text-[0.65rem] tracking-[0.5em] uppercase text-gold/80 group-hover:text-gold transition-colors duration-500 font-sans">
              Plan Your Event
            </span>
          </Link>
        </motion.div>
      </div>

      {/* Film grain */}
      <div className="grain-overlay absolute inset-0 z-10 pointer-events-none" />
    </section>
  );
}
