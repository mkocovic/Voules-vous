"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "motion/react";

const navLinks = [
  { label: "Chicago", href: "/chicago" },
  { label: "Naples", href: "/naples" },
  { label: "Menu", href: "/meni" },
  { label: "Private Events", href: "/private-events" },
  { label: "Gift Cards", href: "/gift-cards" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export default function Navigation() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleReserve = () => {
    setMobileOpen(false);
    window.location.href = "mailto:reserve@voulezvous.com";
  };

  return (
    <>
      <motion.nav
        className="fixed top-0 left-0 right-0 z-50"
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      >
        <div
          className="absolute inset-0 backdrop-blur-xl"
          style={{
            background:
              "linear-gradient(to bottom, rgba(10,10,10,0.92), rgba(10,10,10,0.75))",
          }}
        />

        <div className="relative mx-auto flex h-20 max-w-7xl items-center justify-between px-6 lg:px-12">
          <Link href="/" className="group flex items-center transition-opacity duration-300 hover:opacity-85" aria-label="Voulez-Vous">
            <Image
              src="/logo.png"
              alt="Voulez-Vous Cabaret Lounge"
              width={400}
              height={200}
              priority
              className="h-9 md:h-11 w-auto object-contain"
            />
          </Link>

          <div className="hidden md:flex items-center gap-10">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="relative text-[0.65rem] tracking-[0.35em] uppercase text-cream/50 hover:text-cream transition-colors duration-500 group py-1"
              >
                {link.label}
                <span className="absolute -bottom-0.5 left-0 w-0 h-px bg-gradient-to-r from-gold to-gold/50 group-hover:w-full transition-all duration-500 ease-out" />
              </Link>
            ))}
          </div>

          <div className="hidden md:flex items-center gap-6">
            <button
              onClick={handleReserve}
              className="text-[0.6rem] tracking-[0.35em] uppercase text-gold/80 border border-gold/25 px-6 py-2.5 hover:bg-gold/[0.06] hover:border-gold/50 hover:text-gold transition-all duration-500"
            >
              Reserve
            </button>
          </div>

          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden flex flex-col gap-1.5 p-3"
            aria-label="Toggle menu"
          >
            <motion.span
              className="block w-5 h-px bg-cream origin-center"
              animate={mobileOpen ? { rotate: 45, y: 3.5 } : { rotate: 0, y: 0 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
            />
            <motion.span
              className="block w-5 h-px bg-cream"
              animate={mobileOpen ? { opacity: 0, scaleX: 0 } : { opacity: 1, scaleX: 1 }}
              transition={{ duration: 0.2 }}
            />
            <motion.span
              className="block w-5 h-px bg-cream origin-center"
              animate={mobileOpen ? { rotate: -45, y: -3.5 } : { rotate: 0, y: 0 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
            />
          </button>
        </div>

        <div
          className="h-px"
          style={{
            background:
              "linear-gradient(to right, transparent, rgba(200,169,110,0.15), rgba(139,0,0,0.2), rgba(200,169,110,0.15), transparent)",
          }}
        />
      </motion.nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="fixed inset-0 z-40 flex flex-col items-center justify-center gap-10"
            style={{ background: "rgba(10,10,10,0.97)" }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
          >
            {navLinks.map((link, i) => (
              <motion.div
                key={link.href}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ delay: i * 0.08, duration: 0.4 }}
              >
                <Link
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="font-display text-3xl tracking-[0.2em] text-cream/70 hover:text-gold transition-colors duration-500"
                >
                  {link.label}
                </Link>
              </motion.div>
            ))}

            <motion.button
              onClick={handleReserve}
              className="mt-4 text-[0.7rem] tracking-[0.35em] uppercase text-gold/80 border border-gold/25 px-8 py-3"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ delay: navLinks.length * 0.08, duration: 0.4 }}
            >
              Reserve
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
