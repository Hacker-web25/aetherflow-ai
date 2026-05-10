"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  { label: "Solutions", href: "/solutions" },
  { label: "Pricing", href: "/pricing" },
  { label: "Contact", href: "/contact" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="fixed top-0 left-0 right-0 z-50"
    >
      <div
        className="mx-4 mt-4"
        style={{
          background: scrolled
            ? "rgba(5,5,8,0.85)"
            : "rgba(5,5,8,0.4)",
          backdropFilter: scrolled ? "blur(20px)" : "blur(8px)",
          border: "1px solid rgba(255,255,255,0.07)",
          borderRadius: "16px",
          transition: "all 0.4s ease",
          boxShadow: scrolled ? "0 4px 40px rgba(0,0,0,0.4)" : "none",
        }}
      >
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="relative w-8 h-8">
              <div
                className="absolute inset-0 rounded-lg"
                style={{
                  background:
                    "linear-gradient(135deg, #00C8FF 0%, #8B5CF6 100%)",
                }}
              />
              <div className="absolute inset-[2px] rounded-[6px] bg-bg flex items-center justify-center">
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 16 16"
                  fill="none"
                >
                  <path
                    d="M8 2L13 5V11L8 14L3 11V5L8 2Z"
                    stroke="url(#logoGrad)"
                    strokeWidth="1.5"
                    fill="none"
                  />
                  <circle cx="8" cy="8" r="2" fill="url(#logoGrad)" />
                  <defs>
                    <linearGradient
                      id="logoGrad"
                      x1="3"
                      y1="2"
                      x2="13"
                      y2="14"
                      gradientUnits="userSpaceOnUse"
                    >
                      <stop stopColor="#00C8FF" />
                      <stop offset="1" stopColor="#8B5CF6" />
                    </linearGradient>
                  </defs>
                </svg>
              </div>
            </div>
            <span
              className="font-display font-700 text-lg tracking-tight"
              style={{
                background: "linear-gradient(135deg, #F0F0FF 0%, rgba(240,240,255,0.7) 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              AetherFlow
              <span
                className="ml-1"
                style={{
                  background: "linear-gradient(135deg, #00C8FF, #8B5CF6)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                AI
              </span>
            </span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="px-4 py-2 rounded-lg text-sm font-body transition-all duration-200"
                style={{
                  color: "var(--text-secondary)",
                  fontFamily: "var(--font-dm-sans)",
                }}
                onMouseEnter={(e) => {
                  (e.target as HTMLElement).style.color = "var(--text-primary)";
                  (e.target as HTMLElement).style.background =
                    "rgba(255,255,255,0.05)";
                }}
                onMouseLeave={(e) => {
                  (e.target as HTMLElement).style.color =
                    "var(--text-secondary)";
                  (e.target as HTMLElement).style.background = "transparent";
                }}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* CTA */}
          <div className="flex items-center gap-3">
            <a
              href="/contact"
              className="btn-primary hidden md:flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium text-white"
              style={{
                background: "linear-gradient(135deg, #00C8FF 0%, #8B5CF6 100%)",
                fontFamily: "var(--font-dm-sans)",
                fontWeight: 500,
              }}
            >
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <path
                  d="M2 7h10M8 3l4 4-4 4"
                  stroke="white"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              Book a Call
            </a>

            {/* Mobile menu toggle */}
            <button
              className="md:hidden w-9 h-9 flex items-center justify-center rounded-lg"
              style={{
                background: "rgba(255,255,255,0.05)",
                border: "1px solid var(--border)",
              }}
              onClick={() => setMenuOpen(!menuOpen)}
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 18 18"
                fill="none"
              >
                {menuOpen ? (
                  <>
                    <path
                      d="M4 4L14 14M14 4L4 14"
                      stroke="white"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                    />
                  </>
                ) : (
                  <>
                    <path
                      d="M3 5h12M3 9h12M3 13h12"
                      stroke="white"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                    />
                  </>
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25, ease: "easeInOut" }}
              className="overflow-hidden md:hidden"
            >
              <div
                className="px-6 pb-5 pt-1 border-t flex flex-col gap-1"
                style={{ borderColor: "var(--border)" }}
              >
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="py-3 px-3 rounded-lg text-sm"
                    style={{
                      color: "var(--text-secondary)",
                      fontFamily: "var(--font-dm-sans)",
                    }}
                    onClick={() => setMenuOpen(false)}
                  >
                    {link.label}
                  </Link>
                ))}
                <a
                  href="/contact"
                  className="mt-2 py-3 px-4 rounded-xl text-sm font-medium text-center text-white"
                  style={{
                    background:
                      "linear-gradient(135deg, #00C8FF 0%, #8B5CF6 100%)",
                    fontFamily: "var(--font-dm-sans)",
                  }}
                >
                  Book a Call
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.header>
  );
}
