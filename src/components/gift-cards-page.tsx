"use client";

import { useMemo, useRef, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence, useInView } from "motion/react";
import { GIFT_CARD_FAQS } from "@/data/faqs";

type DeliveryMode = "now" | "schedule";
type CardType = "digital" | "physical";

interface CardDesign {
  id: string;
  name: string;
  tagline: string;
  /** Gradient used for the visual preview of the card. */
  background: string;
  /** Accent color for the gold-foil overlay. */
  accent: string;
}

const cardDesigns: CardDesign[] = [
  {
    id: "noir",
    name: "Noir",
    tagline: "Where the night begins",
    background:
      "linear-gradient(135deg, #0a0a0a 0%, #1a1a1a 55%, #0a0a0a 100%)",
    accent: "#c8a96e",
  },
  {
    id: "crimson",
    name: "Crimson",
    tagline: "A toast in red",
    background:
      "linear-gradient(135deg, #1a0606 0%, #4a0d12 55%, #1a0606 100%)",
    accent: "#e6c98a",
  },
  {
    id: "champagne",
    name: "Champagne",
    tagline: "Bubbles, suspended",
    background:
      "linear-gradient(135deg, #2d2519 0%, #6b563a 50%, #2d2519 100%)",
    accent: "#f0e0b8",
  },
];

const presetAmounts = [300, 500, 750, 1000, 1500, 2500];
const MIN_AMOUNT = 300;
const MAX_AMOUNT = 5000;
const MESSAGE_MAX = 280;

function formatUSD(value: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(value);
}

function GiftCardPreview({
  design,
  amount,
  recipientName,
  senderName,
}: {
  design: CardDesign;
  amount: number;
  recipientName: string;
  senderName: string;
}) {
  return (
    <div className="relative w-full max-w-md mx-auto">
      <div
        className="relative aspect-[1.586/1] w-full overflow-hidden border border-gold/30 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.65)] gpu-accelerated"
        style={{ background: design.background }}
      >
        {/* Foil sheen */}
        <div
          aria-hidden
          className="absolute inset-0 opacity-40 pointer-events-none mix-blend-screen"
          style={{
            background: `radial-gradient(ellipse 80% 60% at 25% 15%, ${design.accent}22, transparent 60%), radial-gradient(ellipse 60% 70% at 90% 110%, ${design.accent}18, transparent 65%)`,
          }}
        />

        {/* Corner ornaments */}
        <div
          className="absolute top-4 left-4 w-5 h-5 border-t border-l"
          style={{ borderColor: `${design.accent}99` }}
        />
        <div
          className="absolute top-4 right-4 w-5 h-5 border-t border-r"
          style={{ borderColor: `${design.accent}99` }}
        />
        <div
          className="absolute bottom-4 left-4 w-5 h-5 border-b border-l"
          style={{ borderColor: `${design.accent}99` }}
        />
        <div
          className="absolute bottom-4 right-4 w-5 h-5 border-b border-r"
          style={{ borderColor: `${design.accent}99` }}
        />

        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-8">
          <span
            className="block text-[0.5rem] tracking-[0.55em] uppercase mb-2 font-sans"
            style={{ color: `${design.accent}cc` }}
          >
            Voulez-Vous
          </span>

          <span
            className="block font-display text-[clamp(1.5rem,3vw,2.25rem)] tracking-[0.18em] leading-none"
            style={{ color: design.accent }}
          >
            GIFT CARD
          </span>

          <div className="mt-3 flex items-center justify-center gap-2">
            <span className="h-px w-8" style={{ background: `${design.accent}66` }} />
            <span className="h-1 w-1 rotate-45" style={{ background: design.accent }} />
            <span className="h-px w-8" style={{ background: `${design.accent}66` }} />
          </div>

          <span
            className="mt-4 block font-display text-[clamp(2rem,5vw,3.5rem)] leading-none text-cream"
            style={{ textShadow: "0 2px 18px rgba(0,0,0,0.5)" }}
          >
            {formatUSD(amount)}
          </span>

          <span
            className="mt-3 block font-display italic text-[0.7rem] tracking-wide"
            style={{ color: `${design.accent}cc` }}
          >
            {design.tagline}
          </span>
        </div>

        {/* Bottom band — to / from */}
        <div
          className="absolute bottom-0 left-0 right-0 px-5 py-3 flex items-center justify-between text-[0.55rem] tracking-[0.25em] uppercase"
          style={{
            background:
              "linear-gradient(to top, rgba(0,0,0,0.45), transparent)",
            color: `${design.accent}aa`,
          }}
        >
          <span className="truncate max-w-[45%]">
            To: <span className="text-cream/85">{recipientName || "—"}</span>
          </span>
          <span className="truncate max-w-[45%] text-right">
            From: <span className="text-cream/85">{senderName || "—"}</span>
          </span>
        </div>
      </div>

      {/* Caption */}
      <div className="mt-4 flex items-center justify-center gap-3 text-[0.55rem] tracking-[0.5em] uppercase text-gold/55 font-sans">
        <div className="h-px w-8 bg-gold/30" />
        Design · {design.name}
        <div className="h-px w-8 bg-gold/30" />
      </div>
    </div>
  );
}

export default function GiftCardsPageContent() {
  // ────── form state
  const [designId, setDesignId] = useState(cardDesigns[0].id);
  const [cardType, setCardType] = useState<CardType>("digital");
  const [presetIdx, setPresetIdx] = useState<number | null>(0); // default to minimum ($300)
  const [customAmount, setCustomAmount] = useState<string>("");
  const [quantity, setQuantity] = useState(1);
  const [recipientName, setRecipientName] = useState("");
  const [recipientEmail, setRecipientEmail] = useState("");
  const [shippingAddress, setShippingAddress] = useState("");
  const [senderName, setSenderName] = useState("");
  const [deliveryMode, setDeliveryMode] = useState<DeliveryMode>("now");
  const [deliveryDate, setDeliveryDate] = useState("");
  const [message, setMessage] = useState("");
  const [agreed, setAgreed] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const design = useMemo(
    () => cardDesigns.find((d) => d.id === designId) ?? cardDesigns[0],
    [designId]
  );

  const amount = useMemo(() => {
    if (presetIdx !== null) return presetAmounts[presetIdx];
    const parsed = Number(customAmount);
    if (!Number.isFinite(parsed)) return 0;
    return Math.max(0, Math.floor(parsed));
  }, [presetIdx, customAmount]);

  const amountIsValid = amount >= MIN_AMOUNT && amount <= MAX_AMOUNT;
  const subtotal = amount * quantity;
  const total = subtotal;

  // ────── animations
  const heroRef = useRef<HTMLDivElement>(null);
  const isHeroInView = useInView(heroRef, { once: true });
  const stepsRef = useRef<HTMLDivElement>(null);
  const isStepsInView = useInView(stepsRef, { once: true, margin: "-60px" });
  const faqRef = useRef<HTMLDivElement>(null);
  const isFaqInView = useInView(faqRef, { once: true, margin: "-60px" });
  const [faqOpen, setFaqOpen] = useState<number | null>(0);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!amountIsValid || !agreed) return;
    if (!senderName || (cardType === "digital" && (!recipientName || !recipientEmail))) return;
    if (cardType === "physical" && !shippingAddress) return;
    setSubmitted(true);
  }

  function resetForm() {
    setSubmitted(false);
  }

  const today = new Date().toISOString().split("T")[0];

  return (
    <>
      {/* ─────────── HERO */}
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
              className="font-display text-[clamp(2.75rem,7.5vw,6rem)] font-normal leading-[0.9] tracking-[0.2em] text-cream"
              initial={{ opacity: 0, y: 20 }}
              animate={isHeroInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 1.1, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            >
              GIFT CARDS
            </motion.h1>

            <motion.p
              className="mt-5 font-display italic text-[clamp(0.95rem,1.6vw,1.25rem)] tracking-wide text-cream/65 max-w-xl mx-auto"
              initial={{ opacity: 0 }}
              animate={isHeroInView ? { opacity: 1 } : {}}
              transition={{ duration: 1, delay: 0.45 }}
            >
              Give the gift of an unforgettable evening.
            </motion.p>

            <motion.div
              className="mx-auto mt-6 flex items-center justify-center gap-3"
              initial={{ opacity: 0 }}
              animate={isHeroInView ? { opacity: 1 } : {}}
              transition={{ duration: 1.1, delay: 0.6 }}
            >
              <div className="h-px w-14 bg-gradient-to-r from-transparent to-gold/40" />
              <div className="h-1 w-1 rotate-45 bg-gold/50" />
              <div className="h-px w-14 bg-gradient-to-l from-transparent to-gold/40" />
            </motion.div>
          </motion.div>
        </div>

        <div className="grain-overlay absolute inset-0 z-20 pointer-events-none" />
      </section>

      {/* ─────────── PURCHASE FORM */}
      <section className="relative py-14 lg:py-20 overflow-hidden bg-noir">
        <div className="section-divider" />

        <div className="mx-auto max-w-7xl px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
            {/* Left — Preview (sticky on lg) */}
            <div className="lg:col-span-5">
              <div className="lg:sticky lg:top-28">
                <GiftCardPreview
                  design={design}
                  amount={amount || 0}
                  recipientName={recipientName}
                  senderName={senderName}
                />

                {/* Design swatches */}
                <div className="mt-8">
                  <span className="block text-[0.55rem] tracking-[0.5em] uppercase text-gold/55 mb-4 font-sans text-center">
                    Choose a Design
                  </span>
                  <div className="flex items-center justify-center gap-3">
                    {cardDesigns.map((d) => {
                      const active = d.id === designId;
                      return (
                        <button
                          key={d.id}
                          type="button"
                          onClick={() => setDesignId(d.id)}
                          aria-pressed={active}
                          aria-label={`Design: ${d.name}`}
                          className={`relative h-14 w-24 transition-all duration-500 ${
                            active
                              ? "ring-1 ring-gold scale-[1.04]"
                              : "ring-1 ring-cream/10 hover:ring-gold/40"
                          }`}
                          style={{ background: d.background }}
                        >
                          <span
                            className="absolute inset-0 flex items-center justify-center text-[0.55rem] tracking-[0.25em] uppercase font-sans"
                            style={{ color: d.accent }}
                          >
                            {d.name}
                          </span>
                          {active && (
                            <span className="absolute -bottom-3 left-1/2 -translate-x-1/2 h-1 w-1 rotate-45 bg-gold" />
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>

            {/* Right — Form */}
            <form
              onSubmit={handleSubmit}
              className="lg:col-span-7 relative"
              noValidate
            >
              <div className="space-y-10">
                {/* Card type */}
                <fieldset>
                  <legend className="flex items-center gap-4 mb-5">
                    <span className="font-display text-[0.95rem] text-gold/65 tracking-wide">
                      01
                    </span>
                    <span className="text-[0.62rem] tracking-[0.45em] uppercase text-cream/75 font-sans">
                      Card Type
                    </span>
                    <span className="flex-1 h-px bg-gold/15" />
                  </legend>

                  <div className="grid grid-cols-2 gap-3">
                    {(
                      [
                        { v: "digital", label: "Digital eGift", hint: "Delivered by email" },
                        { v: "physical", label: "Physical Card", hint: "Mailed in luxury envelope" },
                      ] as const
                    ).map((opt) => {
                      const active = cardType === opt.v;
                      return (
                        <button
                          key={opt.v}
                          type="button"
                          onClick={() => setCardType(opt.v)}
                          aria-pressed={active}
                          className={`relative px-5 py-4 text-left transition-all duration-500 border ${
                            active
                              ? "border-gold/60 bg-gold/[0.06]"
                              : "border-cream/[0.08] bg-noir/40 hover:border-gold/30"
                          }`}
                        >
                          <span
                            className={`block font-display text-[1rem] tracking-wide ${
                              active ? "text-cream" : "text-cream/75"
                            }`}
                          >
                            {opt.label}
                          </span>
                          <span className="block mt-1 text-[0.65rem] tracking-[0.2em] uppercase text-cream/45 font-sans">
                            {opt.hint}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </fieldset>

                {/* Amount */}
                <fieldset>
                  <legend className="flex items-center gap-4 mb-5">
                    <span className="font-display text-[0.95rem] text-gold/65 tracking-wide">
                      02
                    </span>
                    <span className="text-[0.62rem] tracking-[0.45em] uppercase text-cream/75 font-sans">
                      Amount
                    </span>
                    <span className="flex-1 h-px bg-gold/15" />
                  </legend>

                  <div className="grid grid-cols-3 sm:grid-cols-6 gap-2.5">
                    {presetAmounts.map((value, i) => {
                      const active = presetIdx === i;
                      return (
                        <button
                          key={value}
                          type="button"
                          onClick={() => {
                            setPresetIdx(i);
                            setCustomAmount("");
                          }}
                          aria-pressed={active}
                          className={`px-2 py-3 text-center font-display text-[0.95rem] transition-all duration-500 border ${
                            active
                              ? "border-gold/70 bg-gold/[0.08] text-cream"
                              : "border-cream/[0.08] bg-noir/40 text-cream/75 hover:border-gold/30"
                          }`}
                        >
                          {formatUSD(value)}
                        </button>
                      );
                    })}
                  </div>

                  <div className="mt-3">
                    <label className="block">
                      <span className="block text-[0.55rem] tracking-[0.4em] uppercase text-cream/45 mb-2 font-sans">
                        Or enter a custom amount
                      </span>
                      <div className="relative">
                        <span className="absolute left-4 top-1/2 -translate-y-1/2 text-cream/55 font-display">
                          $
                        </span>
                        <input
                          type="number"
                          inputMode="numeric"
                          min={MIN_AMOUNT}
                          max={MAX_AMOUNT}
                          step={5}
                          placeholder={`${MIN_AMOUNT}–${MAX_AMOUNT}`}
                          value={customAmount}
                          onChange={(e) => {
                            setCustomAmount(e.target.value);
                            setPresetIdx(null);
                          }}
                          onFocus={() => setPresetIdx(null)}
                          className="w-full bg-noir/40 border border-cream/[0.08] focus:border-gold/60 focus:outline-none pl-10 pr-4 py-3 font-sans text-cream placeholder:text-cream/30 transition-colors duration-500"
                        />
                      </div>
                      {!amountIsValid && (presetIdx === null && customAmount !== "") && (
                        <span className="block mt-2 text-[0.7rem] text-crimson/80 font-sans">
                          Amount must be between {formatUSD(MIN_AMOUNT)} and {formatUSD(MAX_AMOUNT)}.
                        </span>
                      )}
                    </label>
                  </div>
                </fieldset>

                {/* Quantity */}
                <fieldset>
                  <legend className="flex items-center gap-4 mb-5">
                    <span className="font-display text-[0.95rem] text-gold/65 tracking-wide">
                      03
                    </span>
                    <span className="text-[0.62rem] tracking-[0.45em] uppercase text-cream/75 font-sans">
                      Quantity
                    </span>
                    <span className="flex-1 h-px bg-gold/15" />
                  </legend>

                  <div className="inline-flex items-center border border-cream/[0.1]">
                    <button
                      type="button"
                      onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                      className="w-12 h-12 flex items-center justify-center text-cream/65 hover:text-gold hover:bg-gold/[0.04] transition-colors duration-300"
                      aria-label="Decrease quantity"
                    >
                      −
                    </button>
                    <span className="w-14 text-center font-display text-lg text-cream tabular-nums">
                      {quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => setQuantity((q) => Math.min(10, q + 1))}
                      className="w-12 h-12 flex items-center justify-center text-cream/65 hover:text-gold hover:bg-gold/[0.04] transition-colors duration-300"
                      aria-label="Increase quantity"
                    >
                      +
                    </button>
                  </div>
                </fieldset>

                {/* Recipient + Sender */}
                <fieldset>
                  <legend className="flex items-center gap-4 mb-5">
                    <span className="font-display text-[0.95rem] text-gold/65 tracking-wide">
                      04
                    </span>
                    <span className="text-[0.62rem] tracking-[0.45em] uppercase text-cream/75 font-sans">
                      Recipient &amp; Sender
                    </span>
                    <span className="flex-1 h-px bg-gold/15" />
                  </legend>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <label className="block">
                      <span className="block text-[0.55rem] tracking-[0.4em] uppercase text-cream/45 mb-2 font-sans">
                        Recipient Name
                      </span>
                      <input
                        type="text"
                        value={recipientName}
                        onChange={(e) => setRecipientName(e.target.value)}
                        placeholder="Jane Doe"
                        className="w-full bg-noir/40 border border-cream/[0.08] focus:border-gold/60 focus:outline-none px-4 py-3 font-sans text-cream placeholder:text-cream/30 transition-colors duration-500"
                      />
                    </label>

                    {cardType === "digital" ? (
                      <label className="block">
                        <span className="block text-[0.55rem] tracking-[0.4em] uppercase text-cream/45 mb-2 font-sans">
                          Recipient Email
                        </span>
                        <input
                          type="email"
                          value={recipientEmail}
                          onChange={(e) => setRecipientEmail(e.target.value)}
                          placeholder="jane@example.com"
                          className="w-full bg-noir/40 border border-cream/[0.08] focus:border-gold/60 focus:outline-none px-4 py-3 font-sans text-cream placeholder:text-cream/30 transition-colors duration-500"
                        />
                      </label>
                    ) : (
                      <label className="block">
                        <span className="block text-[0.55rem] tracking-[0.4em] uppercase text-cream/45 mb-2 font-sans">
                          Shipping Address
                        </span>
                        <input
                          type="text"
                          value={shippingAddress}
                          onChange={(e) => setShippingAddress(e.target.value)}
                          placeholder="Street, City, State, ZIP"
                          className="w-full bg-noir/40 border border-cream/[0.08] focus:border-gold/60 focus:outline-none px-4 py-3 font-sans text-cream placeholder:text-cream/30 transition-colors duration-500"
                        />
                      </label>
                    )}

                    <label className="block sm:col-span-2">
                      <span className="block text-[0.55rem] tracking-[0.4em] uppercase text-cream/45 mb-2 font-sans">
                        Your Name
                      </span>
                      <input
                        type="text"
                        value={senderName}
                        onChange={(e) => setSenderName(e.target.value)}
                        placeholder="From"
                        className="w-full bg-noir/40 border border-cream/[0.08] focus:border-gold/60 focus:outline-none px-4 py-3 font-sans text-cream placeholder:text-cream/30 transition-colors duration-500"
                      />
                    </label>
                  </div>
                </fieldset>

                {/* Delivery */}
                <fieldset>
                  <legend className="flex items-center gap-4 mb-5">
                    <span className="font-display text-[0.95rem] text-gold/65 tracking-wide">
                      05
                    </span>
                    <span className="text-[0.62rem] tracking-[0.45em] uppercase text-cream/75 font-sans">
                      Delivery
                    </span>
                    <span className="flex-1 h-px bg-gold/15" />
                  </legend>

                  <div className="grid grid-cols-2 gap-3 mb-4">
                    {(
                      [
                        { v: "now", label: cardType === "digital" ? "Send Now" : "Ship Soonest" },
                        { v: "schedule", label: "Schedule" },
                      ] as const
                    ).map((opt) => {
                      const active = deliveryMode === opt.v;
                      return (
                        <button
                          key={opt.v}
                          type="button"
                          onClick={() => setDeliveryMode(opt.v)}
                          aria-pressed={active}
                          className={`px-5 py-3 text-center transition-all duration-500 border ${
                            active
                              ? "border-gold/60 bg-gold/[0.06] text-cream"
                              : "border-cream/[0.08] bg-noir/40 text-cream/70 hover:border-gold/30"
                          }`}
                        >
                          <span className="font-display text-[0.95rem] tracking-wide">
                            {opt.label}
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  <AnimatePresence initial={false}>
                    {deliveryMode === "schedule" && (
                      <motion.div
                        key="schedule"
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <label className="block">
                          <span className="block text-[0.55rem] tracking-[0.4em] uppercase text-cream/45 mb-2 font-sans">
                            Delivery Date
                          </span>
                          <input
                            type="date"
                            min={today}
                            value={deliveryDate}
                            onChange={(e) => setDeliveryDate(e.target.value)}
                            className="w-full sm:w-auto bg-noir/40 border border-cream/[0.08] focus:border-gold/60 focus:outline-none px-4 py-3 font-sans text-cream transition-colors duration-500"
                          />
                        </label>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </fieldset>

                {/* Message */}
                <fieldset>
                  <legend className="flex items-center gap-4 mb-5">
                    <span className="font-display text-[0.95rem] text-gold/65 tracking-wide">
                      06
                    </span>
                    <span className="text-[0.62rem] tracking-[0.45em] uppercase text-cream/75 font-sans">
                      Personal Message
                    </span>
                    <span className="flex-1 h-px bg-gold/15" />
                  </legend>

                  <label className="block">
                    <textarea
                      value={message}
                      onChange={(e) =>
                        setMessage(e.target.value.slice(0, MESSAGE_MAX))
                      }
                      rows={4}
                      placeholder="Write a note for the recipient — optional."
                      className="w-full bg-noir/40 border border-cream/[0.08] focus:border-gold/60 focus:outline-none px-4 py-3 font-sans text-cream placeholder:text-cream/30 resize-none transition-colors duration-500"
                    />
                    <div className="mt-2 flex items-center justify-end text-[0.6rem] tracking-[0.2em] uppercase text-cream/40 font-sans">
                      <span>
                        {message.length} / {MESSAGE_MAX}
                      </span>
                    </div>
                  </label>
                </fieldset>

                {/* Summary card */}
                <div className="border border-gold/25 bg-noir/50 p-6 lg:p-7">
                  <div className="flex items-center gap-4 mb-5">
                    <div className="h-px w-10 bg-gold/40" />
                    <span className="text-[0.55rem] tracking-[0.5em] uppercase text-gold/65 font-sans">
                      Order Summary
                    </span>
                  </div>

                  <dl className="space-y-3 text-[0.85rem] font-sans">
                    <div className="flex items-center justify-between text-cream/70">
                      <dt>{cardDesigns.find((d) => d.id === designId)?.name} · {cardType === "digital" ? "Digital eGift" : "Physical Card"}</dt>
                      <dd className="text-cream tabular-nums">
                        {amountIsValid ? formatUSD(amount) : "—"}
                      </dd>
                    </div>
                    <div className="flex items-center justify-between text-cream/70">
                      <dt>Quantity</dt>
                      <dd className="text-cream tabular-nums">× {quantity}</dd>
                    </div>
                    <div className="h-px bg-gold/15" />
                    <div className="flex items-end justify-between">
                      <dt className="text-[0.6rem] tracking-[0.4em] uppercase text-cream/55">
                        Total
                      </dt>
                      <dd className="font-display text-[1.75rem] leading-none text-gold tabular-nums">
                        {amountIsValid ? formatUSD(total) : "—"}
                      </dd>
                    </div>
                  </dl>

                  <label className="mt-6 flex items-start gap-3 cursor-pointer select-none">
                    <span
                      className={`mt-[3px] flex h-4 w-4 items-center justify-center border transition-colors duration-300 ${
                        agreed
                          ? "border-gold/70 bg-gold/15"
                          : "border-cream/25"
                      }`}
                    >
                      {agreed && (
                        <span className="block h-2 w-2 bg-gold" />
                      )}
                    </span>
                    <input
                      type="checkbox"
                      checked={agreed}
                      onChange={(e) => setAgreed(e.target.checked)}
                      className="sr-only"
                    />
                    <span className="text-[0.72rem] leading-[1.7] text-cream/55 font-sans">
                      I&apos;ve read and agree to the gift card{" "}
                      <a
                        href="#terms"
                        className="text-gold/80 hover:text-gold underline-offset-4 hover:underline transition-colors"
                      >
                        terms &amp; conditions
                      </a>
                      .
                    </span>
                  </label>

                  <button
                    type="submit"
                    disabled={!amountIsValid || !agreed}
                    className="mt-6 w-full group relative inline-flex items-center justify-center gap-3 px-8 py-4 border border-gold/60 bg-gold/[0.07] text-[0.65rem] tracking-[0.45em] uppercase text-gold hover:bg-gold/[0.14] hover:border-gold transition-all duration-500 disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:bg-gold/[0.07] disabled:hover:border-gold/60"
                  >
                    <span>Continue to Checkout</span>
                    <span
                      aria-hidden
                      className="h-px w-8 bg-gold/50 group-hover:w-14 transition-all duration-500"
                    />
                  </button>

                  <p className="mt-4 text-[0.6rem] tracking-[0.25em] uppercase text-cream/35 font-sans text-center">
                    Secure checkout · Visa · Mastercard · Amex
                  </p>
                </div>
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* ─────────── HOW IT WORKS */}
      <section className="relative py-16 lg:py-24 overflow-hidden bg-noir">
        <div className="section-divider" />

        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 60% 40% at 50% 40%, rgba(139,0,0,0.04), transparent)",
          }}
        />

        <div ref={stepsRef} className="mx-auto max-w-6xl px-6 lg:px-12">
          <motion.div
            className="text-center mb-12 lg:mb-16"
            initial={{ opacity: 0, y: 30 }}
            animate={isStepsInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="flex items-center justify-center gap-4 mb-7">
              <div className="h-px w-12 bg-gold/30" />
              <span className="text-[0.55rem] tracking-[0.5em] uppercase text-gold/50 font-sans">
                How It Works
              </span>
              <div className="h-px w-12 bg-gold/30" />
            </div>
            <h2 className="font-display text-[clamp(2rem,4vw,3.25rem)] font-normal leading-[1.1] tracking-wide text-cream">
              Three Simple
              <br />
              <span className="text-gradient-gold italic">Steps</span>
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-7">
            {[
              {
                n: "01",
                title: "Choose",
                text: "Pick a design, an amount, and whether to send a digital eGift or mail a physical card.",
              },
              {
                n: "02",
                title: "Personalise",
                text: "Add a recipient, schedule delivery for the day that matters, and leave a personal note.",
              },
              {
                n: "03",
                title: "Celebrate",
                text: "They redeem at our Chicago or Naples venue — dinner show, lounge, or a private evening.",
              },
            ].map((s, i) => (
              <motion.div
                key={s.n}
                className="relative border border-cream/[0.04] p-7 lg:p-9"
                style={{
                  background:
                    "linear-gradient(160deg, rgba(26,26,26,0.6), rgba(10,10,10,0.95))",
                }}
                initial={{ opacity: 0, y: 30 }}
                animate={isStepsInView ? { opacity: 1, y: 0 } : {}}
                transition={{
                  duration: 0.7,
                  delay: 0.1 + i * 0.1,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <span
                  className="block text-[4rem] font-display font-normal leading-none absolute -top-1 -right-1 pointer-events-none select-none"
                  style={{ color: "#c8a96e", opacity: 0.18 }}
                >
                  {s.n}
                </span>
                <div className="h-px w-10 mb-6 bg-gradient-to-r from-crimson to-gold/30" />
                <h3 className="font-display text-[1.4rem] tracking-wide text-cream mb-3">
                  {s.title}
                </h3>
                <p className="text-[0.85rem] leading-[1.85] text-cream/55 font-sans">
                  {s.text}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ─────────── FAQ */}
      <section className="relative py-16 lg:py-24 overflow-hidden bg-noir">
        <div className="section-divider" />

        <div className="relative mx-auto max-w-4xl px-6 lg:px-12">
          <motion.div
            ref={faqRef}
            className="text-center mb-12 lg:mb-14"
            initial={{ opacity: 0, y: 30 }}
            animate={isFaqInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="flex items-center justify-center gap-4 mb-7">
              <div className="h-px w-12 bg-gold/30" />
              <span className="text-[0.55rem] tracking-[0.5em] uppercase text-gold/50 font-sans">
                Gift Card · Questions
              </span>
              <div className="h-px w-12 bg-gold/30" />
            </div>
            <h2 className="font-display text-[clamp(2rem,4.5vw,3.25rem)] font-normal leading-[1.05] tracking-wide text-cream">
              The Fine
              <br />
              <span className="text-gradient-gold italic">Print, Simply</span>
            </h2>
          </motion.div>

          <div className="space-y-3 lg:space-y-4">
            {GIFT_CARD_FAQS.map((faq, i) => {
              const item = { q: faq.question, a: faq.answer };
              const isOpen = faqOpen === i;
              return (
                <div
                  key={item.q}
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
                    aria-expanded={isOpen}
                    onClick={() =>
                      setFaqOpen((prev) => (prev === i ? null : i))
                    }
                    className="relative w-full flex items-center justify-between gap-6 px-6 py-5 lg:px-8 lg:py-6 text-left cursor-pointer"
                  >
                    <div className="flex items-center gap-5 min-w-0">
                      <span
                        className="hidden sm:inline-block font-display text-[1rem] leading-none flex-shrink-0 transition-colors duration-500"
                        style={{
                          color: isOpen ? "#c8a96e" : "rgba(200,169,110,0.45)",
                        }}
                      >
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <h3
                        className={`font-display text-[clamp(0.95rem,1.5vw,1.15rem)] tracking-wide leading-snug transition-colors duration-500 ${
                          isOpen ? "text-cream" : "text-cream/80"
                        }`}
                      >
                        {item.q}
                      </h3>
                    </div>
                    <span
                      aria-hidden
                      className="relative flex-shrink-0 w-5 h-5 flex items-center justify-center"
                    >
                      <span
                        className={`absolute h-px w-4 transition-colors duration-500 ${
                          isOpen ? "bg-gold" : "bg-cream/55"
                        }`}
                      />
                      <motion.span
                        className={`absolute h-px w-4 transition-colors duration-500 ${
                          isOpen ? "bg-gold" : "bg-cream/55"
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
                          opacity: { duration: 0.3 },
                        }}
                        className="overflow-hidden"
                      >
                        <div className="px-6 lg:px-8 pb-6 lg:pb-7">
                          <div className="h-px w-full bg-gradient-to-r from-gold/30 via-gold/10 to-transparent mb-5" />
                          <p className="text-[0.88rem] leading-[1.9] text-cream/65 font-sans max-w-3xl">
                            {item.a}
                          </p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ─────────── TERMS strip */}
      <section id="terms" className="relative py-16 lg:py-20 overflow-hidden bg-noir">
        <div className="section-divider" />
        <div className="mx-auto max-w-4xl px-6 lg:px-12">
          <div className="flex items-center gap-4 mb-7 justify-center">
            <div className="h-px w-10 bg-gold/30" />
            <span className="text-[0.55rem] tracking-[0.5em] uppercase text-gold/55 font-sans">
              Terms &amp; Conditions
            </span>
            <div className="h-px w-10 bg-gold/30" />
          </div>

          <ul className="space-y-3 text-[0.78rem] leading-[1.85] text-cream/55 font-sans list-none">
            {[
              "Voulez-Vous gift cards are issued in US Dollars and redeemable only at participating Voulez-Vous venues.",
              "Cards are valid for 24 months from the date of issue. Expired cards cannot be reissued or extended.",
              "Cards are non-refundable, non-exchangeable for cash, and cannot be replaced if lost or stolen, except where the original purchase can be verified and the unused balance confirmed.",
              "The cardholder is responsible for ensuring all recipient details (email or shipping address) are accurate at the point of purchase.",
              "Voulez-Vous reserves the right to amend these terms at any time. Cards already purchased remain subject to the terms in effect at the date of purchase.",
            ].map((t, i) => (
              <li key={i} className="flex gap-3">
                <span className="mt-[10px] h-1 w-1 rotate-45 bg-gold/40 flex-shrink-0" />
                <span>{t}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ─────────── Confirmation modal */}
      <AnimatePresence>
        {submitted && (
          <motion.div
            className="fixed inset-0 z-[60] flex items-center justify-center px-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            style={{ background: "rgba(10,10,10,0.85)", backdropFilter: "blur(8px)" }}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              initial={{ opacity: 0, y: 20, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.98 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="relative w-full max-w-lg border border-gold/40 bg-noir/95 px-8 py-10 text-center"
            >
              <div className="absolute top-0 left-0 w-4 h-4 border-t border-l border-gold/60" />
              <div className="absolute top-0 right-0 w-4 h-4 border-t border-r border-gold/60" />
              <div className="absolute bottom-0 left-0 w-4 h-4 border-b border-l border-gold/60" />
              <div className="absolute bottom-0 right-0 w-4 h-4 border-b border-r border-gold/60" />

              <div className="mx-auto flex items-center justify-center gap-3 mb-5">
                <div className="h-px w-10 bg-gradient-to-r from-transparent to-gold/40" />
                <div className="h-1 w-1 rotate-45 bg-gold/55" />
                <div className="h-px w-10 bg-gradient-to-l from-transparent to-gold/40" />
              </div>

              <span className="block text-[0.55rem] tracking-[0.55em] uppercase text-gold/60 mb-3 font-sans">
                Voulez-Vous · Gift Cards
              </span>

              <h3 className="font-display text-[clamp(1.5rem,3vw,2rem)] tracking-wide text-cream mb-4">
                Checkout is launching soon.
              </h3>

              <p className="text-[0.88rem] leading-[1.85] text-cream/60 font-sans mb-7">
                Our online gift card checkout is being finalised. Until it goes
                live, our team will personally process orders. Email us with
                your selection below and we&apos;ll confirm within 24 hours.
              </p>

              <div className="text-left bg-noir/60 border border-cream/[0.08] px-5 py-4 mb-7 text-[0.78rem] leading-[1.8] text-cream/65 font-sans">
                <div className="flex justify-between">
                  <span className="text-cream/45">Design</span>
                  <span>{design.name}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-cream/45">Type</span>
                  <span>{cardType === "digital" ? "Digital eGift" : "Physical Card"}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-cream/45">Amount</span>
                  <span>{formatUSD(amount)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-cream/45">Quantity</span>
                  <span>× {quantity}</span>
                </div>
                <div className="flex justify-between text-cream">
                  <span className="text-cream/45">Total</span>
                  <span className="text-gold">{formatUSD(total)}</span>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-3">
                <a
                  href={`mailto:gifts@voulezvous.com?subject=${encodeURIComponent(
                    `Gift Card Order — ${formatUSD(total)} (${cardType === "digital" ? "Digital" : "Physical"})`
                  )}&body=${encodeURIComponent(
                    [
                      `Design: ${design.name}`,
                      `Type: ${cardType === "digital" ? "Digital eGift" : "Physical Card"}`,
                      `Amount: ${formatUSD(amount)}  ×  ${quantity}`,
                      `Total: ${formatUSD(total)}`,
                      "",
                      `Recipient: ${recipientName || "(name)"}`,
                      cardType === "digital"
                        ? `Recipient Email: ${recipientEmail || "(email)"}`
                        : `Shipping Address: ${shippingAddress || "(address)"}`,
                      `Sender: ${senderName || "(your name)"}`,
                      `Delivery: ${deliveryMode === "now" ? (cardType === "digital" ? "Send Now" : "Ship Soonest") : `Schedule — ${deliveryDate || "(date)"}`}`,
                      "",
                      `Message: ${message || "—"}`,
                    ].join("\n")
                  )}`}
                  className="inline-flex items-center gap-3 px-7 py-3.5 border border-gold/60 bg-gold/[0.08] text-[0.62rem] tracking-[0.45em] uppercase text-gold hover:bg-gold/[0.15] hover:border-gold transition-all duration-500"
                >
                  <span>Email Our Team</span>
                  <span aria-hidden className="h-px w-6 bg-gold/50" />
                </a>

                <button
                  type="button"
                  onClick={resetForm}
                  className="px-5 py-3.5 text-[0.6rem] tracking-[0.4em] uppercase text-cream/55 hover:text-gold transition-colors duration-500 font-sans"
                >
                  Edit Order
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
