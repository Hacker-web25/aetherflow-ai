"use client";

import { motion } from "framer-motion";
import Nav from "@/components/Nav";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

export default function ContactPage() {
  return (
    <main style={{ background: "var(--bg)" }}>
      <Nav />

      {/* Header */}
      <section className="relative pt-44 pb-16 overflow-hidden grid-bg">
        <div
          className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[350px] pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse, rgba(139,92,246,0.07) 0%, transparent 65%)",
          }}
        />
        <div className="max-w-3xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <div
              className="inline-flex items-center gap-2 mb-6 px-4 py-2 rounded-full"
              style={{
                background: "rgba(139,92,246,0.07)",
                border: "1px solid rgba(139,92,246,0.18)",
              }}
            >
              <span
                style={{
                  fontFamily: "var(--font-jetbrains)",
                  fontSize: "11px",
                  letterSpacing: "0.1em",
                  color: "rgba(139,92,246,0.9)",
                }}
              >
                CONTACT US
              </span>
            </div>
            <h1
              className="font-display font-800 mb-5"
              style={{
                fontSize: "clamp(36px, 4.5vw, 60px)",
                color: "var(--text-primary)",
                lineHeight: 1.08,
              }}
            >
              Start your automation
              <br />
              <span
                style={{
                  background:
                    "linear-gradient(135deg, #8B5CF6 0%, #00C8FF 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                journey today.
              </span>
            </h1>
            <p
              style={{
                fontSize: "17px",
                color: "var(--text-secondary)",
                fontFamily: "var(--font-dm-sans)",
                lineHeight: 1.7,
              }}
            >
              Fill out the form below or book a discovery call directly. We
              typically respond within 24 hours with a personalized automation
              roadmap.
            </p>
          </motion.div>
        </div>
      </section>

      <ContactSection />

      {/* Calendly booking section */}
      <section
        className="py-20"
        style={{ background: "var(--surface)", borderTop: "1px solid var(--border)" }}
      >
        <div className="max-w-3xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2
              className="font-display font-800 mb-4"
              style={{ fontSize: "32px", color: "var(--text-primary)" }}
            >
              Prefer to book directly?
            </h2>
            <p
              className="mb-10"
              style={{
                fontSize: "16px",
                color: "var(--text-secondary)",
                fontFamily: "var(--font-dm-sans)",
              }}
            >
              Use the calendar below to schedule a 60-minute discovery call at a
              time that works for you.
            </p>

            {/* Calendly embed placeholder */}
            <div
              className="rounded-2xl flex flex-col items-center justify-center gap-5 py-16 px-8"
              style={{
                background: "var(--surface-2)",
                border: "1px solid var(--border)",
              }}
            >
              <div
                className="w-14 h-14 rounded-2xl flex items-center justify-center"
                style={{
                  background:
                    "linear-gradient(135deg, rgba(0,200,255,0.12), rgba(139,92,246,0.12))",
                  border: "1px solid rgba(0,200,255,0.2)",
                }}
              >
                <svg width="26" height="26" viewBox="0 0 26 26" fill="none">
                  <rect
                    x="3"
                    y="4"
                    width="20"
                    height="19"
                    rx="3"
                    stroke="url(#calGrad)"
                    strokeWidth="1.5"
                  />
                  <path
                    d="M3 10h20"
                    stroke="url(#calGrad)"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  />
                  <path
                    d="M8 2v4M18 2v4"
                    stroke="url(#calGrad)"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  />
                  <rect
                    x="8"
                    y="14"
                    width="4"
                    height="4"
                    rx="1"
                    fill="url(#calGrad)"
                    opacity="0.5"
                  />
                  <defs>
                    <linearGradient
                      id="calGrad"
                      x1="3"
                      y1="2"
                      x2="23"
                      y2="23"
                      gradientUnits="userSpaceOnUse"
                    >
                      <stop stopColor="#00C8FF" />
                      <stop offset="1" stopColor="#8B5CF6" />
                    </linearGradient>
                  </defs>
                </svg>
              </div>

              <div>
                <p
                  className="font-display font-700 mb-2"
                  style={{ fontSize: "18px", color: "var(--text-primary)" }}
                >
                  Calendly Integration
                </p>
                <p
                  style={{
                    fontSize: "14px",
                    color: "var(--text-muted)",
                    fontFamily: "var(--font-dm-sans)",
                    lineHeight: 1.65,
                  }}
                >
                  Replace this block with your Calendly embed code.
                  <br />
                  Use{" "}
                  <code
                    style={{
                      fontFamily: "var(--font-jetbrains)",
                      color: "#00C8FF",
                      fontSize: "12px",
                    }}
                  >
                    {'<Script src="https://assets.calendly.com/..." />'}
                  </code>
                </p>
              </div>

              <a
                href="https://calendly.com"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary inline-flex items-center gap-2 px-6 py-3 rounded-xl text-white text-sm font-medium"
                style={{
                  background:
                    "linear-gradient(135deg, #00C8FF 0%, #8B5CF6 100%)",
                  fontFamily: "var(--font-dm-sans)",
                  fontWeight: 500,
                }}
              >
                Set Up Calendly →
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
