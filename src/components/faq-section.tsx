"use client";

import { useRef, useState } from "react";
import { motion, AnimatePresence, useInView } from "motion/react";
import { HOMEPAGE_FAQS } from "@/data/faqs";

const faqs = HOMEPAGE_FAQS.map((f) => ({ q: f.question, a: f.answer }));

function FaqItem({
  index,
  question,
  answer,
  isOpen,
  onToggle,
  isInView,
}: {
  index: number;
  question: string;
  answer: string;
  isOpen: boolean;
  onToggle: () => void;
  isInView: boolean;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{
        duration: 0.7,
        delay: 0.1 + index * 0.08,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="group relative"
    >
      <div
        className={`relative border transition-colors duration-500 ${
          isOpen
            ? "border-gold/40 bg-noir/60"
            : "border-cream/[0.06] bg-noir/30 hover:border-gold/25"
        }`}
        style={{
          backgroundImage: isOpen
            ? "linear-gradient(160deg, rgba(26,26,26,0.55), rgba(10,10,10,0.95))"
            : undefined,
        }}
      >
        <button
          type="button"
          onClick={onToggle}
          aria-expanded={isOpen}
          className="relative w-full flex items-center justify-between gap-6 px-6 py-5 lg:px-8 lg:py-6 text-left cursor-pointer"
        >
          <div className="flex items-center gap-5 min-w-0">
            <span
              className="hidden sm:inline-block font-display text-[1.1rem] leading-none flex-shrink-0 transition-colors duration-500"
              style={{
                color: isOpen ? "#c8a96e" : "rgba(200,169,110,0.45)",
              }}
            >
              {String(index + 1).padStart(2, "0")}
            </span>

            <h3
              className={`font-display text-[clamp(1rem,1.6vw,1.25rem)] tracking-wide leading-snug transition-colors duration-500 ${
                isOpen ? "text-cream" : "text-cream/80 group-hover:text-cream"
              }`}
            >
              {question}
            </h3>
          </div>

          {/* Animated +/- icon */}
          <span
            aria-hidden
            className="relative flex-shrink-0 w-5 h-5 flex items-center justify-center"
          >
            <span
              className={`absolute h-px w-4 transition-colors duration-500 ${
                isOpen ? "bg-gold" : "bg-cream/55 group-hover:bg-gold/80"
              }`}
            />
            <motion.span
              className={`absolute h-px w-4 transition-colors duration-500 ${
                isOpen ? "bg-gold" : "bg-cream/55 group-hover:bg-gold/80"
              }`}
              animate={{ rotate: isOpen ? 0 : 90 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            />
          </span>
        </button>

        <AnimatePresence initial={false}>
          {isOpen && (
            <motion.div
              key="content"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{
                height: { duration: 0.4, ease: [0.22, 1, 0.36, 1] },
                opacity: { duration: 0.3, ease: "easeOut" },
              }}
              className="overflow-hidden"
            >
              <div className="px-6 lg:px-8 pb-6 lg:pb-7">
                <div className="h-px w-full bg-gradient-to-r from-gold/30 via-gold/10 to-transparent mb-5" />
                <p className="text-[0.9rem] leading-[1.9] text-cream/65 font-sans max-w-3xl">
                  {answer}
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Subtle bottom accent on open */}
        <div
          className={`absolute bottom-0 left-0 h-px transition-all duration-500 ${
            isOpen ? "w-full" : "w-0"
          }`}
          style={{
            background:
              "linear-gradient(to right, rgba(139,0,0,0.45), rgba(200,169,110,0.45), transparent)",
          }}
        />
      </div>
    </motion.div>
  );
}

export default function FaqSection() {
  const headerRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const isHeaderInView = useInView(headerRef, { once: true, margin: "-80px" });
  const isListInView = useInView(listRef, { once: true, margin: "-60px" });

  // Single-open accordion. null = all closed.
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="relative py-16 lg:py-24 overflow-hidden bg-noir">
      <div className="section-divider" />

      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 60% 40% at 50% 30%, rgba(139,0,0,0.05), transparent 70%)",
        }}
      />

      <div className="relative mx-auto max-w-4xl px-6 lg:px-12">
        {/* Header */}
        <motion.div
          ref={headerRef}
          className="text-center mb-12 lg:mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isHeaderInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="flex items-center justify-center gap-4 mb-8">
            <div className="h-px w-12 bg-gold/30" />
            <span className="text-[0.55rem] tracking-[0.5em] uppercase text-gold/50 font-sans">
              Good to Know
            </span>
            <div className="h-px w-12 bg-gold/30" />
          </div>
          <h2 className="font-display text-[clamp(2.25rem,5vw,4rem)] font-normal leading-[1.05] tracking-wide text-cream">
            Frequently Asked
            <br />
            <span className="text-gradient-gold italic">Questions</span>
          </h2>
        </motion.div>

        {/* Items */}
        <div ref={listRef} className="space-y-3 lg:space-y-4">
          {faqs.map((item, index) => (
            <FaqItem
              key={item.q}
              index={index}
              question={item.q}
              answer={item.a}
              isOpen={openIndex === index}
              onToggle={() =>
                setOpenIndex((prev) => (prev === index ? null : index))
              }
              isInView={isListInView}
            />
          ))}
        </div>
      </div>

      <div className="grain-overlay absolute inset-0 z-10 pointer-events-none" />
    </section>
  );
}
