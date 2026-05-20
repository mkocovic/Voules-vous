"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useInView, useScroll, useTransform } from "motion/react";

const pillars = [
  {
    number: "01",
    label: "Performance",
    title: "The stage, alive",
    text: "Aerial silks, suspended movement, choreography that turns dinner into theatre. The body becomes part of the architecture of the night.",
  },
  {
    number: "02",
    label: "Hospitality",
    title: "An obsession with detail",
    text: "Mediterranean-inspired cuisine, premium seasonal ingredients, signature cocktails — every plate, every pour, treated as part of the performance.",
  },
  {
    number: "03",
    label: "Atmosphere",
    title: "A world of its own",
    text: "Candlelight, crystal, velvet. From the first toast to the final encore, the room reinvents itself — and you with it.",
  },
];

export default function AboutPageContent() {
  const heroRef = useRef<HTMLDivElement>(null);
  const isHeroInView = useInView(heroRef, { once: true });

  const storyRef = useRef<HTMLDivElement>(null);
  const isStoryInView = useInView(storyRef, { once: true, margin: "-80px" });

  const pillarsRef = useRef<HTMLDivElement>(null);
  const isPillarsInView = useInView(pillarsRef, { once: true, margin: "-60px" });

  const missionRef = useRef<HTMLDivElement>(null);
  const isMissionInView = useInView(missionRef, { once: true, margin: "-60px" });

  const visionRef = useRef<HTMLDivElement>(null);
  const isVisionInView = useInView(visionRef, { once: true, margin: "-60px" });

  const ctaRef = useRef<HTMLDivElement>(null);
  const isCtaInView = useInView(ctaRef, { once: true, margin: "-80px" });

  const storyImageRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: storyImageRef,
    offset: ["start end", "end start"],
  });
  const imgY = useTransform(scrollYProgress, [0, 1], [40, -40]);

  return (
    <>
      {/* Hero */}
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
              ABOUT US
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

      {/* Story */}
      <section
        ref={storyImageRef}
        className="relative py-16 lg:py-24 overflow-hidden bg-noir"
      >
        <div className="section-divider" />

        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 50% 40% at 75% 20%, rgba(139,0,0,0.06), transparent)",
          }}
        />

        <div className="mx-auto max-w-7xl px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
            <motion.div
              ref={storyRef}
              className="lg:col-span-7 relative z-10"
              initial={{ opacity: 0, y: 30 }}
              animate={isStoryInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="flex items-center gap-4 mb-8">
                <div className="h-px w-12 bg-gold/30" />
                <span className="text-[0.55rem] tracking-[0.5em] uppercase text-gold/50 font-sans">
                  Our Story
                </span>
              </div>

              <h2 className="font-display text-[clamp(2rem,4.5vw,3.5rem)] font-normal leading-[1.05] tracking-wide text-cream mb-8">
                Where Glamour
                <br />
                <span className="text-gradient-gold italic">Meets Fantasy</span>
              </h2>

              <div className="space-y-5">
                <p className="text-[0.95rem] leading-[1.95] text-cream/65 font-sans">
                  Voulez Vous was born from a simple conviction — that a single
                  evening, given the right stage, can hold an entire world. From
                  the suburbs of Chicago to the coast of Bonita Springs, our
                  rooms exist for that conviction: spaces where dinner becomes
                  theatre, theatre becomes celebration, and the night refuses
                  to end on schedule.
                </p>

                <p className="text-[0.95rem] leading-[1.95] text-cream/65 font-sans">
                  Each venue unfolds in acts. A dinner show carried by
                  Mediterranean-inspired cuisine and choreographed performance.
                  A lounge where the music takes over and the room reinvents
                  itself. Private corners for the closer kind of evening. Three
                  floors in Chicago, two rooms in Naples — and across all of
                  them, the same belief: every detail is part of the show.
                </p>

                <p className="text-[0.95rem] leading-[1.95] text-cream/65 font-sans">
                  We aren&apos;t a restaurant with entertainment, and we
                  aren&apos;t a club with a kitchen. Voulez Vous is a single,
                  continuous experience — composed by chefs, choreographers,
                  bartenders and DJs working the same script — held together by
                  hospitality that treats every guest as a leading character.
                </p>
              </div>

              {/* Accent line */}
              <motion.div
                className="mt-10 h-px w-full origin-left"
                style={{
                  background:
                    "linear-gradient(to right, rgba(139,0,0,0.3), rgba(200,169,110,0.15), transparent)",
                }}
                initial={{ scaleX: 0 }}
                animate={isStoryInView ? { scaleX: 1 } : {}}
                transition={{ duration: 1.2, delay: 0.4, ease: "easeOut" }}
              />
            </motion.div>

            <div className="lg:col-span-5 relative">
              <div className="absolute -top-3 -left-3 w-10 h-10 border-t border-l border-gold/30 z-30 pointer-events-none" />
              <div className="absolute -bottom-3 -right-3 w-10 h-10 border-b border-r border-gold/30 z-30 pointer-events-none" />

              <motion.div
                className="relative w-full aspect-[4/5] overflow-hidden gpu-accelerated"
                style={{ y: imgY }}
                initial={{ opacity: 0, scale: 1.04 }}
                animate={isStoryInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 1.1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              >
                <Image
                  src="/images/chef.png"
                  alt="Masked chef preparing prime cut at Voulez-Vous"
                  fill
                  className="object-cover object-center brightness-105"
                  sizes="(max-width: 1024px) 100vw, 40vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-noir/55 via-transparent to-noir/15" />
                <div className="absolute inset-0 border border-cream/[0.05]" />
              </motion.div>
            </div>
          </div>
        </div>

        <div className="grain-overlay absolute inset-0 z-10 pointer-events-none" />
      </section>

      {/* Pillars */}
      <section className="relative py-16 lg:py-24 overflow-hidden bg-noir">
        <div className="section-divider" />

        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 70% 40% at 50% 50%, rgba(139,0,0,0.03), transparent)",
          }}
        />

        <div ref={pillarsRef} className="mx-auto max-w-7xl px-6 lg:px-12">
          <motion.div
            className="text-center mb-12 lg:mb-16"
            initial={{ opacity: 0, y: 30 }}
            animate={isPillarsInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="flex items-center justify-center gap-4 mb-8">
              <div className="h-px w-12 bg-gold/30" />
              <span className="text-[0.55rem] tracking-[0.5em] uppercase text-gold/50 font-sans">
                What We Stand For
              </span>
              <div className="h-px w-12 bg-gold/30" />
            </div>
            <h2 className="font-display text-[clamp(2rem,4vw,3.25rem)] font-normal leading-[1.1] tracking-wide text-cream">
              Three Pillars,
              <br />
              <span className="text-gradient-gold italic">One Evening</span>
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-7">
            {pillars.map((item, index) => (
              <motion.div
                key={item.number}
                className="group relative"
                initial={{ opacity: 0, y: 40 }}
                animate={isPillarsInView ? { opacity: 1, y: 0 } : {}}
                transition={{
                  duration: 0.8,
                  delay: index * 0.12,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <div
                  className="relative h-full overflow-hidden border border-cream/[0.04] p-8 lg:p-10 transition-colors duration-700 hover:border-cream/[0.08]"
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

                  <span
                    className="block text-[5rem] lg:text-[6.5rem] font-display font-normal leading-none absolute -top-1 -right-1 pointer-events-none select-none"
                    style={{ color: "#c8a96e", opacity: 0.18 }}
                  >
                    {item.number}
                  </span>

                  <div className="h-px w-10 mb-7 origin-left transition-all duration-700 group-hover:w-16 bg-gradient-to-r from-crimson to-gold/30" />

                  <div className="relative z-10">
                    <span className="block text-[0.55rem] tracking-[0.45em] uppercase text-cream/40 mb-3 font-sans">
                      {item.label}
                    </span>
                    <h3 className="font-display text-[clamp(1.6rem,2.5vw,2.1rem)] font-normal tracking-wide text-cream mb-5">
                      {item.title}
                    </h3>
                    <p className="text-[0.85rem] leading-[1.9] text-cream/55 font-sans">
                      {item.text}
                    </p>
                  </div>

                  <div className="absolute bottom-0 right-0 w-12 h-12 pointer-events-none bg-gradient-to-tl from-crimson/[0.04] to-transparent" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="relative py-16 lg:py-24 overflow-hidden bg-noir">
        <div className="section-divider" />

        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 60% 50% at 20% 30%, rgba(139,0,0,0.07), transparent 70%), radial-gradient(ellipse 60% 50% at 80% 70%, rgba(200,169,110,0.05), transparent 70%)",
          }}
        />

        <div className="mx-auto max-w-6xl px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
            {/* Mission */}
            <motion.div
              ref={missionRef}
              className="relative"
              initial={{ opacity: 0, y: 40 }}
              animate={isMissionInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="relative border border-gold/25 px-8 py-10 lg:px-10 lg:py-12 bg-noir/40 h-full">
                <div className="absolute top-0 left-0 w-3 h-3 border-t border-l border-gold/60" />
                <div className="absolute top-0 right-0 w-3 h-3 border-t border-r border-gold/60" />
                <div className="absolute bottom-0 left-0 w-3 h-3 border-b border-l border-gold/60" />
                <div className="absolute bottom-0 right-0 w-3 h-3 border-b border-r border-gold/60" />

                <div className="flex items-center gap-4 mb-7">
                  <div className="h-px w-10 bg-gold/40" />
                  <span className="text-[0.55rem] tracking-[0.5em] uppercase text-gold/60 font-sans">
                    Our Mission
                  </span>
                </div>

                <h3 className="font-display text-[clamp(1.8rem,3vw,2.5rem)] font-normal leading-[1.1] tracking-wide text-cream mb-6 italic">
                  Mission
                </h3>

                <p className="text-[0.9rem] leading-[1.95] text-cream/70 font-sans">
                  Voulez Vous exists to redefine modern nightlife through
                  immersive entertainment, elevated hospitality, and
                  unforgettable human connection. By blending world-class
                  dining, theatrical cabaret, music, and storytelling into one
                  seamless experience, Voulez Vous creates a world where every
                  evening feels extraordinary, emotionally charged, and
                  impossible to replicate — while placing the satisfaction,
                  wellbeing, and experience of both guests and employees at the
                  center of everything we do.
                </p>
              </div>
            </motion.div>

            {/* Vision */}
            <motion.div
              ref={visionRef}
              className="relative"
              initial={{ opacity: 0, y: 40 }}
              animate={isVisionInView ? { opacity: 1, y: 0 } : {}}
              transition={{
                duration: 0.9,
                delay: 0.15,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <div className="relative border border-gold/25 px-8 py-10 lg:px-10 lg:py-12 bg-noir/40 h-full">
                <div className="absolute top-0 left-0 w-3 h-3 border-t border-l border-gold/60" />
                <div className="absolute top-0 right-0 w-3 h-3 border-t border-r border-gold/60" />
                <div className="absolute bottom-0 left-0 w-3 h-3 border-b border-l border-gold/60" />
                <div className="absolute bottom-0 right-0 w-3 h-3 border-b border-r border-gold/60" />

                <div className="flex items-center gap-4 mb-7">
                  <div className="h-px w-10 bg-gold/40" />
                  <span className="text-[0.55rem] tracking-[0.5em] uppercase text-gold/60 font-sans">
                    Our Vision
                  </span>
                </div>

                <h3 className="font-display text-[clamp(1.8rem,3vw,2.5rem)] font-normal leading-[1.1] tracking-wide text-cream mb-6 italic">
                  Vision
                </h3>

                <p className="text-[0.9rem] leading-[1.95] text-cream/70 font-sans">
                  The vision of Voulez Vous is to become an internationally
                  recognized symbol of luxury experiential entertainment — a
                  destination where hospitality, performance, culture, and
                  nightlife exist as one art form. Through innovation,
                  creativity, and timeless elegance, Voulez Vous aims to shape
                  the future of immersive nightlife while building a global
                  community united by celebration, beauty, music, and
                  unforgettable experiences.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="relative overflow-hidden bg-noir">
        <div className="section-divider" />

        <div
          aria-hidden
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 60% 50% at 50% 60%, rgba(139,0,0,0.07), transparent 70%)",
          }}
        />

        <div
          ref={ctaRef}
          className="relative mx-auto max-w-3xl px-6 py-16 lg:py-20 text-center"
        >
          <motion.div
            className="mx-auto mb-6 flex items-center justify-center gap-3"
            initial={{ opacity: 0 }}
            animate={isCtaInView ? { opacity: 1 } : {}}
            transition={{ duration: 1 }}
          >
            <div className="h-px w-14 bg-gradient-to-r from-transparent to-gold/40" />
            <div className="h-1 w-1 rotate-45 bg-gold/55" />
            <div className="h-px w-14 bg-gradient-to-l from-transparent to-gold/40" />
          </motion.div>

          <motion.span
            className="block text-[0.55rem] tracking-[0.55em] uppercase text-gold/60 mb-4 font-sans"
            initial={{ opacity: 0 }}
            animate={isCtaInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Voulez-Vous
          </motion.span>

          <motion.h3
            className="font-display text-[clamp(2rem,4.5vw,3.25rem)] font-normal leading-[1.05] tracking-wide text-cream mb-3"
            initial={{ opacity: 0, y: 20 }}
            animate={isCtaInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.9, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          >
            Come, be our guest.
          </motion.h3>

          <motion.p
            className="font-body text-sm lg:text-base leading-relaxed text-cream/65 max-w-xl mx-auto mb-10"
            initial={{ opacity: 0 }}
            animate={isCtaInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            Choose a location, reserve a table, or speak with our private
            events team. Every great night begins with a conversation.
          </motion.p>

          <motion.div
            className="flex flex-wrap items-center justify-center gap-4"
            initial={{ opacity: 0, y: 15 }}
            animate={isCtaInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.55 }}
          >
            <Link
              href="/chicago"
              className="group relative inline-flex items-center gap-3 px-8 py-3.5 border border-gold/55 bg-gold/[0.06] text-[0.65rem] tracking-[0.45em] uppercase text-gold hover:bg-gold/[0.12] hover:border-gold transition-all duration-500"
            >
              <span>Chicago</span>
              <span aria-hidden className="h-px w-6 bg-gold/50 group-hover:w-10 transition-all duration-500" />
            </Link>

            <Link
              href="/naples"
              className="group relative inline-flex items-center gap-3 px-8 py-3.5 border border-gold/55 bg-gold/[0.06] text-[0.65rem] tracking-[0.45em] uppercase text-gold hover:bg-gold/[0.12] hover:border-gold transition-all duration-500"
            >
              <span>Naples</span>
              <span aria-hidden className="h-px w-6 bg-gold/50 group-hover:w-10 transition-all duration-500" />
            </Link>

            <Link
              href="/contact"
              className="group inline-flex items-center gap-3 px-7 py-3.5 text-[0.65rem] tracking-[0.45em] uppercase text-cream/65 hover:text-gold transition-colors duration-500"
            >
              <span>Contact</span>
              <span aria-hidden className="h-px w-5 bg-cream/25 group-hover:w-9 group-hover:bg-gold transition-all duration-500" />
            </Link>
          </motion.div>
        </div>
      </section>
    </>
  );
}
