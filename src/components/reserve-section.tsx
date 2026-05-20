"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useInView } from "motion/react";

export default function ReserveSection() {
  const ctaRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(ctaRef, { once: true, margin: "-100px" });

  return (
    <section
      className="relative min-h-screen overflow-hidden flex items-center justify-center"
    >
      {/* Top divider */}
      <div className="section-divider z-10" />

      {/* Background image — clean, minimal overlay */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/8.png"
          alt="Voulez-Vous atmosphere"
          fill
          className="object-cover"
          sizes="100vw"
        />
        {/* Just enough darkness at top + bottom to keep the title legible */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to bottom, rgba(10,10,10,0.35) 0%, rgba(0,0,0,0) 25%, rgba(0,0,0,0) 75%, rgba(10,10,10,0.4) 100%)",
          }}
        />
      </div>

      {/* Content */}
      <div
        ref={ctaRef}
        className="relative z-20 text-center px-6 py-16 lg:py-24 max-w-3xl mx-auto"
      >
        {/* Soft localized darkening — kept light so the image still breathes */}
        <div
          aria-hidden
          className="absolute inset-0 -z-10 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 50% 55% at 50% 55%, rgba(0,0,0,0.3) 0%, rgba(0,0,0,0.1) 60%, rgba(0,0,0,0) 85%)",
          }}
        />

        {/* Top ornament */}
        <motion.div
          className="flex items-center justify-center gap-4 mb-10"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 1, ease: "easeOut" }}
        >
          <div className="h-px w-14 bg-gradient-to-r from-transparent to-gold/55" />
          <div className="h-1.5 w-1.5 rotate-45 border border-gold/55" />
          <div className="h-px w-14 bg-gradient-to-l from-transparent to-gold/55" />
        </motion.div>

        {/* Main CTA — title with drop-shadow for legibility on busy image */}
        <motion.h2
          className="font-display text-[clamp(3.5rem,10vw,8rem)] font-normal leading-[0.9] tracking-[0.15em] text-cream"
          style={{
            textShadow:
              "0 2px 18px rgba(0,0,0,0.4), 0 1px 3px rgba(0,0,0,0.25)",
          }}
          initial={{ opacity: 0, y: 35 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1.2, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
        >
          Voulez
          <motion.span
            className="block text-[clamp(0.5rem,1vw,0.7rem)] tracking-[1.2em] text-gold/55 my-2 font-sans font-normal"
            initial={{ scaleX: 0 }}
            animate={isInView ? { scaleX: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.5 }}
          >
            &#x2014;&#x2014;&#x2014;
          </motion.span>
          <span className="italic text-gold">Vous</span>
          <span className="text-gold">?</span>
        </motion.h2>

        {/* CTA Button — bolder, with backdrop so it reads on any background */}
        <motion.div
          className="mt-14"
          initial={{ opacity: 0, y: 15 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          <a
            href="mailto:reserve@voulezvous.com"
            className="group relative inline-block px-16 py-5 overflow-hidden backdrop-blur-sm"
          >
            {/* Filled tinted background — makes button readable on busy image */}
            <div className="absolute inset-0 bg-noir/35 group-hover:bg-noir/55 transition-colors duration-500" />

            {/* Main border — fully visible gold */}
            <div className="absolute inset-0 border border-gold/70 group-hover:border-gold transition-colors duration-500" />

            {/* Shimmer */}
            <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out bg-gradient-to-r from-transparent via-gold/15 to-transparent will-change-transform pointer-events-none" />

            {/* Corner accents */}
            <div className="absolute top-0 left-0 w-3 h-3 border-t border-l border-gold transition-colors duration-500" />
            <div className="absolute top-0 right-0 w-3 h-3 border-t border-r border-gold transition-colors duration-500" />
            <div className="absolute bottom-0 left-0 w-3 h-3 border-b border-l border-gold transition-colors duration-500" />
            <div className="absolute bottom-0 right-0 w-3 h-3 border-b border-r border-gold transition-colors duration-500" />

            <span className="relative text-[0.7rem] tracking-[0.5em] uppercase text-gold-light group-hover:text-cream transition-colors duration-500 font-sans">
              Reserve a Table
            </span>
          </a>
        </motion.div>

        {/* Bottom ornament */}
        <motion.div
          className="flex items-center justify-center gap-4 mt-14"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 1, delay: 0.9 }}
        >
          <div className="h-px w-14 bg-gradient-to-r from-transparent to-gold/30" />
          <div className="h-1 w-1 rounded-full bg-gold/40" />
          <div className="h-px w-14 bg-gradient-to-l from-transparent to-gold/30" />
        </motion.div>
      </div>

      {/* Film grain */}
      <div className="grain-overlay absolute inset-0 z-30 pointer-events-none" />
    </section>
  );
}
