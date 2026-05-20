"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useInView, useScroll, useTransform } from "motion/react";
import ScrollProgress from "./scroll-progress";
import Navigation from "./navigation";
import Footer from "./footer";

const eventTypes = [
  {
    title: "Corporate Gatherings",
    description:
      "Elevate your brand in a setting that commands attention. From product launches to executive dinners, our spaces transform to match your vision. LED screens, world-class sound, and a dedicated events team ensure every detail reflects your standards.",
    features: [
      "Custom branding & decor",
      "LED presentation screens",
      "Dedicated event coordinator",
      "Tailored menu & bar packages",
    ],
  },
  {
    title: "Private Celebrations",
    description:
      "Birthdays, anniversaries, engagements — milestones deserve a stage. Imagine your guests arriving to a private cabaret experience, with performances choreographed around your celebration. Every toast, every surprise, perfectly timed.",
    features: [
      "Custom entertainment",
      "Personalised menus",
      "Dedicated private areas",
      "Photography coordination",
    ],
  },
  {
    title: "Exclusive Buyouts",
    description:
      "The entire venue, yours alone. Full creative control over every floor, every stage, every detail. Our team becomes your team — from concept to execution, we build the night from the ground up.",
    features: [
      "Full venue access",
      "Custom production & staging",
      "Premium catering for up to 350",
      "Complete creative freedom",
    ],
  },
];

const processSteps = [
  {
    number: "01",
    title: "Consultation",
    text: "We listen. Your vision, your expectations, your non-negotiables. Every great night starts with a conversation.",
  },
  {
    number: "02",
    title: "Design",
    text: "Our creative team crafts a bespoke proposal — from the set design to the final drink on the menu. Nothing is templated.",
  },
  {
    number: "03",
    title: "Production",
    text: "On the night, our team orchestrates every element. You arrive as a guest at your own event.",
  },
];

function EventTypeCard({ event, index }: { event: (typeof eventTypes)[0]; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <motion.div
      ref={ref}
      className="group relative"
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{
        duration: 0.8,
        delay: index * 0.12,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      <div
        className="relative overflow-hidden border border-cream/[0.03] p-8 lg:p-12 transition-colors duration-700 hover:border-cream/[0.06] h-full"
        style={{
          background:
            "linear-gradient(160deg, rgba(26,26,26,0.6), rgba(10,10,10,0.95))",
        }}
      >
        {/* Hover spotlight */}
        <div
          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"
          style={{
            background:
              "radial-gradient(circle at 50% 0%, rgba(139,0,0,0.08), transparent 70%)",
          }}
        />

        {/* Ghost number */}
        <span className="block text-[5rem] lg:text-[7rem] font-display font-normal leading-none absolute -top-2 -right-1 pointer-events-none select-none text-cream/[0.02]">
          {String(index + 1).padStart(2, "0")}
        </span>

        {/* Accent line */}
        <div className="h-px w-12 mb-8 origin-left transition-all duration-700 group-hover:w-20 bg-gradient-to-r from-crimson to-gold/30" />

        <div className="relative z-10">
          <h3 className="font-display text-[clamp(1.6rem,2.5vw,2.2rem)] font-normal tracking-wide text-cream mb-5">
            {event.title}
          </h3>

          <p className="text-[0.85rem] leading-[1.9] text-cream/45 font-sans mb-8">
            {event.description}
          </p>

          {/* Features */}
          <div className="space-y-3">
            {event.features.map((feature) => (
              <div key={feature} className="flex items-start gap-3">
                <div className="mt-[7px] h-1 w-1 rounded-full bg-gold/40 shrink-0" />
                <span className="text-[0.7rem] tracking-wider text-cream/40 uppercase font-sans">
                  {feature}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom corner accent */}
        <div className="absolute bottom-0 right-0 w-16 h-16 pointer-events-none bg-gradient-to-tl from-crimson/[0.04] to-transparent" />
      </div>
    </motion.div>
  );
}

export default function PrivateEventsPageContent() {
  const heroRef = useRef<HTMLDivElement>(null);
  const isHeroInView = useInView(heroRef, { once: true });
  const processRef = useRef<HTMLDivElement>(null);
  const isProcessInView = useInView(processRef, { once: true, margin: "-80px" });
  const ctaRef = useRef<HTMLDivElement>(null);
  const isCtaInView = useInView(ctaRef, { once: true, margin: "-80px" });

  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const img1Y = useTransform(scrollYProgress, [0, 1], [20, -20]);
  const img2Y = useTransform(scrollYProgress, [0, 1], [30, -30]);

  return (
    <>
      <ScrollProgress />
      <Navigation />

      <main>
        {/* Hero Section */}
        <section className="relative h-[70dvh] w-full overflow-hidden bg-noir flex items-center justify-center">
          <div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse 80% 60% at 50% 40%, rgba(139,0,0,0.18), transparent 70%), linear-gradient(to bottom, #0a0a0a, #0d1a19 50%, #0a0a0a)",
            }}
          />

          <div ref={heroRef} className="relative z-10 text-center px-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={isHeroInView ? { opacity: 1 } : {}}
              transition={{ duration: 1.5 }}
            >
              {/* Back link */}
              <motion.div
                className="mb-12"
                initial={{ opacity: 0, y: -10 }}
                animate={isHeroInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: 0.3 }}
              >
                <Link
                  href="/"
                  className="inline-flex items-center gap-3 text-[0.55rem] tracking-[0.4em] uppercase text-cream/40 hover:text-gold/60 transition-colors duration-500 font-sans group"
                >
                  <div className="h-px w-6 bg-gold/20 group-hover:w-10 group-hover:bg-gold/40 transition-all duration-500" />
                  Back to Home
                </Link>
              </motion.div>

              {/* Ornament */}
              <motion.div
                className="mx-auto mb-6 flex items-center justify-center gap-3"
                initial={{ opacity: 0 }}
                animate={isHeroInView ? { opacity: 1 } : {}}
                transition={{ duration: 1.2, delay: 0.2 }}
              >
                <div className="h-px w-16 bg-gradient-to-r from-transparent to-gold/40" />
                <div className="h-1 w-1 rotate-45 bg-gold/50" />
                <div className="h-px w-16 bg-gradient-to-l from-transparent to-gold/40" />
              </motion.div>

              <motion.span
                className="block text-[0.55rem] tracking-[0.6em] uppercase text-gold/40 mb-4 font-sans"
                initial={{ opacity: 0 }}
                animate={isHeroInView ? { opacity: 1 } : {}}
                transition={{ duration: 0.8, delay: 0.4 }}
              >
                Voulez Vous
              </motion.span>

              <motion.h1
                className="font-display text-[clamp(2.5rem,8vw,7rem)] font-normal leading-[0.9] tracking-[0.15em] text-cream"
                initial={{ opacity: 0, y: 25 }}
                animate={isHeroInView ? { opacity: 1, y: 0 } : {}}
                transition={{
                  duration: 1.2,
                  delay: 0.2,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                PRIVATE
                <br />
                <span className="italic text-gold/80">EVENTS</span>
              </motion.h1>

              {/* Ornament */}
              <motion.div
                className="mx-auto mt-6 flex items-center justify-center gap-3"
                initial={{ opacity: 0 }}
                animate={isHeroInView ? { opacity: 1 } : {}}
                transition={{ duration: 1.2, delay: 0.5 }}
              >
                <div className="h-px w-16 bg-gradient-to-r from-transparent to-gold/40" />
                <div className="h-1 w-1 rotate-45 bg-gold/50" />
                <div className="h-px w-16 bg-gradient-to-l from-transparent to-gold/40" />
              </motion.div>
            </motion.div>
          </div>

          <div className="grain-overlay absolute inset-0 z-20 pointer-events-none" />
        </section>

        {/* Intro with images */}
        <section
          ref={sectionRef}
          className="relative py-28 lg:py-40 overflow-hidden bg-noir"
        >
          <div className="section-divider" />

          <div className="mx-auto max-w-7xl px-6 lg:px-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
              {/* Text */}
              <motion.div
                className="lg:col-span-5"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="flex items-center gap-4 mb-10">
                  <div className="h-px w-12 bg-gold/30" />
                  <span className="text-[0.55rem] tracking-[0.5em] uppercase text-gold/50 font-sans">
                    Beyond the Ordinary
                  </span>
                </div>

                <h2 className="font-display text-[clamp(2rem,4vw,3.5rem)] font-normal leading-[1.1] tracking-wide text-cream mb-8">
                  Where Every Detail
                  <br />
                  <span className="text-gradient-gold italic">
                    Is the Main Event
                  </span>
                </h2>

                <p className="text-[0.85rem] leading-[1.9] text-cream/40 font-sans mb-5">
                  Voulez Vous is not merely a venue — it is a canvas. Our
                  private events team transforms every corner into a stage for
                  your story, from the first handshake to the final encore.
                </p>
                <p className="text-[0.85rem] leading-[1.9] text-cream/45 font-sans">
                  With two world-class locations and a production team drawn from
                  the finest cabaret and hospitality traditions, we create nights
                  that linger in memory long after the lights go down.
                </p>
              </motion.div>

              {/* Images */}
              <div className="lg:col-span-7 grid grid-cols-2 gap-4">
                <motion.div
                  className="relative aspect-[3/4] overflow-hidden border border-cream/[0.04] gpu-accelerated"
                  style={{ y: img1Y }}
                >
                  <Image
                    src="/images/3.png"
                    alt="Aerial performance"
                    fill
                    className="object-cover"
                    sizes="35vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-noir/40 to-transparent" />
                </motion.div>
                <motion.div
                  className="relative aspect-[3/4] overflow-hidden border border-cream/[0.04] mt-12 gpu-accelerated"
                  style={{ y: img2Y }}
                >
                  <Image
                    src="/images/6.png"
                    alt="Surreal cabaret experience"
                    fill
                    className="object-cover"
                    sizes="35vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-noir/40 to-transparent" />
                </motion.div>
              </div>
            </div>
          </div>
        </section>

        {/* Event Types */}
        <section className="relative py-28 lg:py-40 overflow-hidden bg-noir">
          <div className="section-divider" />

          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                "radial-gradient(ellipse 70% 40% at 50% 50%, rgba(139,0,0,0.03), transparent)",
            }}
          />

          <div className="mx-auto max-w-7xl px-6 lg:px-12">
            {/* Section header */}
            <motion.div
              className="text-center mb-16 lg:mb-24"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="flex items-center justify-center gap-4 mb-8">
                <div className="h-px w-12 bg-gold/30" />
                <span className="text-[0.6rem] tracking-[0.5em] uppercase text-gold/50 font-sans">
                  What We Offer
                </span>
                <div className="h-px w-12 bg-gold/30" />
              </div>
              <h2 className="font-display text-[clamp(2rem,4vw,3.5rem)] font-normal leading-[1.1] tracking-wide text-cream">
                Tailored to
                <br />
                <span className="text-gradient-gold italic">Perfection</span>
              </h2>
            </motion.div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {eventTypes.map((event, index) => (
                <EventTypeCard key={event.title} event={event} index={index} />
              ))}
            </div>
          </div>
        </section>

        {/* Process */}
        <section className="relative py-28 lg:py-40 overflow-hidden bg-noir">
          <div className="section-divider" />

          <div className="mx-auto max-w-4xl px-6 lg:px-12">
            <motion.div
              ref={processRef}
              className="text-center mb-20"
              initial={{ opacity: 0, y: 30 }}
              animate={isProcessInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="flex items-center justify-center gap-4 mb-8">
                <div className="h-px w-12 bg-gold/30" />
                <span className="text-[0.55rem] tracking-[0.5em] uppercase text-gold/50 font-sans">
                  The Process
                </span>
                <div className="h-px w-12 bg-gold/30" />
              </div>
              <h2 className="font-display text-[clamp(2rem,4vw,3.5rem)] font-normal leading-[1.1] tracking-wide text-cream">
                From Vision
                <br />
                <span className="text-gradient-gold italic">To Reality</span>
              </h2>
            </motion.div>

            <div className="space-y-12">
              {processSteps.map((step, i) => (
                <motion.div
                  key={step.number}
                  className="grid grid-cols-12 gap-6 items-start"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{
                    duration: 0.7,
                    delay: i * 0.1,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  <div className="col-span-2 lg:col-span-1">
                    <span className="font-display text-[2rem] text-crimson/30">
                      {step.number}
                    </span>
                  </div>
                  <div className="col-span-10 lg:col-span-11">
                    <h3 className="font-display text-xl tracking-wide text-cream mb-3">
                      {step.title}
                    </h3>
                    <p className="text-[0.85rem] leading-[1.9] text-cream/45 font-sans max-w-xl">
                      {step.text}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact CTA */}
        <section className="relative py-32 lg:py-44 overflow-hidden">
          <div className="section-divider" />

          {/* Background */}
          <div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse 50% 60% at 50% 50%, rgba(139,0,0,0.12), transparent 70%), linear-gradient(to bottom, #0a0a0a, #0d1a19 50%, #0a0a0a)",
            }}
          />

          <div
            ref={ctaRef}
            className="relative z-10 mx-auto max-w-3xl px-6 text-center"
          >
            {/* Ornament */}
            <motion.div
              className="flex items-center justify-center gap-4 mb-10"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isCtaInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 1 }}
            >
              <div className="h-px w-14 bg-gradient-to-r from-transparent to-gold/35" />
              <div className="h-1.5 w-1.5 rotate-45 border border-gold/35" />
              <div className="h-px w-14 bg-gradient-to-l from-transparent to-gold/35" />
            </motion.div>

            <motion.h2
              className="font-display text-[clamp(2.5rem,7vw,5rem)] font-normal leading-[0.95] tracking-[0.1em] text-cream mb-8"
              initial={{ opacity: 0, y: 30 }}
              animate={isCtaInView ? { opacity: 1, y: 0 } : {}}
              transition={{
                duration: 1,
                delay: 0.15,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              Let&apos;s Create
              <br />
              <span className="italic text-gold/85">Something</span>
              <br />
              Extraordinary
            </motion.h2>

            <motion.p
              className="text-[0.85rem] leading-[1.8] text-cream/45 max-w-md mx-auto font-sans mb-12"
              initial={{ opacity: 0 }}
              animate={isCtaInView ? { opacity: 1 } : {}}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              Reach out to our events team. Every conversation begins with
              possibility.
            </motion.p>

            <motion.div
              className="flex flex-col sm:flex-row items-center justify-center gap-6"
              initial={{ opacity: 0, y: 15 }}
              animate={isCtaInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              <a
                href="mailto:events@voulezvous.com"
                className="group relative inline-block px-14 py-5 overflow-hidden"
              >
                <div className="absolute inset-0 border border-gold/30 group-hover:border-gold/70 transition-colors duration-500" />
                <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out bg-gradient-to-r from-transparent via-gold/[0.08] to-transparent will-change-transform pointer-events-none" />
                <div className="absolute top-0 left-0 w-3 h-3 border-t border-l border-gold/50 group-hover:border-gold/80 transition-colors duration-500" />
                <div className="absolute top-0 right-0 w-3 h-3 border-t border-r border-gold/50 group-hover:border-gold/80 transition-colors duration-500" />
                <div className="absolute bottom-0 left-0 w-3 h-3 border-b border-l border-gold/50 group-hover:border-gold/80 transition-colors duration-500" />
                <div className="absolute bottom-0 right-0 w-3 h-3 border-b border-r border-gold/50 group-hover:border-gold/80 transition-colors duration-500" />
                <span className="relative text-[0.65rem] tracking-[0.5em] uppercase text-gold/80 group-hover:text-gold transition-colors duration-500 font-sans">
                  Contact Events Team
                </span>
              </a>

              <Link
                href="/"
                className="text-[0.6rem] tracking-[0.4em] uppercase text-cream/40 hover:text-cream/50 transition-colors duration-500 font-sans"
              >
                Back to Home
              </Link>
            </motion.div>

            {/* Bottom ornament */}
            <motion.div
              className="flex items-center justify-center gap-4 mt-14"
              initial={{ opacity: 0 }}
              animate={isCtaInView ? { opacity: 1 } : {}}
              transition={{ duration: 1, delay: 0.8 }}
            >
              <div className="h-px w-14 bg-gradient-to-r from-transparent to-gold/20" />
              <div className="h-1 w-1 rounded-full bg-gold/25" />
              <div className="h-px w-14 bg-gradient-to-l from-transparent to-gold/20" />
            </motion.div>
          </div>

          <div className="grain-overlay absolute inset-0 z-20 pointer-events-none" />
        </section>
      </main>

      <Footer />
    </>
  );
}
