"use client";

import Image from "next/image";
import { motion } from "motion/react";

export default function Hero() {
  return (
    <section className="relative h-[100dvh] w-full overflow-hidden bg-noir">
      {/* Background hero video — GPU layer */}
      <div className="absolute inset-0 gpu-accelerated">
        <video
          src="/images/hero.mp4"
          autoPlay
          muted
          playsInline
          preload="auto"
          poster="/images/0.png"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/55" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/15 via-transparent to-black/15" />
      </div>

      {/* Spotlight — warm crimson glow */}
      <div
        className="absolute inset-0 z-10 pointer-events-none"
        style={{
          background: `
            radial-gradient(ellipse 40% 50% at 50% 35%, rgba(139,0,0,0.12), transparent 70%),
            radial-gradient(ellipse 80% 30% at 50% 100%, rgba(0,0,0,0.4), transparent 60%)
          `,
        }}
      />

      {/* Center content */}
      <div className="relative z-20 flex h-full flex-col items-center justify-center px-4">
        <div className="text-center">
          {/* Top decorative element — appears just before the logo */}
          <motion.div
            className="mx-auto mb-6 flex items-center justify-center gap-3"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.2, delay: 2.7, ease: "easeOut" }}
          >
            <div className="h-px w-16 bg-gradient-to-r from-transparent to-gold/40" />
            <div className="h-1 w-1 rotate-45 bg-gold/50" />
            <div className="h-px w-16 bg-gradient-to-l from-transparent to-gold/40" />
          </motion.div>

          {/* Brand wordmark — transparent PNG, sits cleanly on the dark video */}
          <motion.div
            className="relative inline-flex items-center justify-center"
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.4, delay: 3, ease: [0.22, 1, 0.36, 1] }}
          >
            <Image
              src="/logo-text.png"
              alt="Voulez-Vous Cabaret Lounge"
              width={4026}
              height={1460}
              priority
              className="h-[clamp(72px,10vw,150px)] w-auto object-contain drop-shadow-[0_4px_28px_rgba(0,0,0,0.5)]"
            />
          </motion.div>

          {/* Tagline — appears at 4s */}
          <motion.p
            className="mt-8 font-display italic text-[clamp(1.4rem,2.6vw,2.25rem)] tracking-[0.08em] text-cream/75"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 4, ease: "easeOut" }}
          >
            Where Glamour Meets Fantasy
          </motion.p>

          {/* Bottom decorative element — appears just after the tagline */}
          <motion.div
            className="mx-auto mt-6 flex items-center justify-center gap-3"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.2, delay: 4.4, ease: "easeOut" }}
          >
            <div className="h-px w-16 bg-gradient-to-r from-transparent to-gold/40" />
            <div className="h-1 w-1 rotate-45 bg-gold/50" />
            <div className="h-px w-16 bg-gradient-to-l from-transparent to-gold/40" />
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-10 flex flex-col items-center gap-2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.2, delay: 5 }}
        >
          <span className="text-[0.55rem] tracking-[0.5em] text-cream/30 uppercase font-sans">
            Scroll
          </span>
          <motion.div
            className="w-px h-10 origin-top"
            style={{
              background:
                "linear-gradient(to bottom, rgba(200,169,110,0.5), transparent)",
            }}
            animate={{ scaleY: [1, 0.5, 1] }}
            transition={{
              duration: 2.5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        </motion.div>
      </div>

      {/* Film grain — lightweight */}
      <div className="grain-overlay absolute inset-0 z-20 pointer-events-none" />
    </section>
  );
}
