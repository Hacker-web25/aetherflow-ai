"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

export default function DiscoveryCTA() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section
      ref={ref}
      className="relative py-28 overflow-hidden"
      style={{ background: "var(--surface)" }}
    >
      {/* Background */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at 50% 50%, rgba(0,200,255,0.06) 0%, rgba(139,92,246,0.06) 40%, transparent 70%)",
        }}
      />
      <div
        className="absolute inset-0 pointer-events-none grid-bg opacity-40"
      />

      {/* Top border glow */}
      <div
        className="absolute top-0 left-0 right-0 h-px pointer-events-none"
        style={{
          background:
            "linear-gradient(90deg, transparent, rgba(0,200,255,0.4), rgba(139,92,246,0.4), transparent)",
        }}
      />

      <div className="max-w-4xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          {/* Badge */}
          <div
            className="inline-flex items-center gap-2 mb-7 px-4 py-2 rounded-full"
            style={{
              background: "rgba(0,200,255,0.07)",
              border: "1px solid rgba(0,200,255,0.2)",
            }}
          >
            <span
              className="w-1.5 h-1.5 rounded-full"
              style={{
                background: "#00C8FF",
                boxShadow: "0 0 6px rgba(0,200,255,0.8)",
                animation: "pulse 2s ease infinite",
              }}
            />
            <span
              style={{
                fontFamily: "var(--font-jetbrains)",
                fontSize: "11px",
                letterSpacing: "0.08em",
                color: "rgba(0,200,255,0.9)",
              }}
            >
              FREE 60-MIN DISCOVERY CALL
            </span>
          </div>

          <h2
            className="font-display font-800 mb-6"
            style={{
              fontSize: "clamp(36px, 5vw, 64px)",
              color: "var(--text-primary)",
              lineHeight: 1.05,
            }}
          >
            Ready to stop doing
            <br />
            <span
              style={{
                background:
                  "linear-gradient(135deg, #00C8FF 0%, #8B5CF6 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              everything manually?
            </span>
          </h2>

          <p
            className="mb-10 max-w-2xl mx-auto"
            style={{
              fontSize: "18px",
              color: "var(--text-secondary)",
              fontFamily: "var(--font-dm-sans)",
              lineHeight: 1.7,
            }}
          >
            Book a free 60-minute strategy session. We&apos;ll map your biggest
            operational bottlenecks, identify automation opportunities, and
            show you exactly how AetherFlow AI would transform your workflow —
            no obligation.
          </p>

          {/* CTA buttons */}
          <div className="flex flex-wrap items-center justify-center gap-4 mb-12">
            <a
              href="/contact"
              className="btn-primary inline-flex items-center gap-3 px-8 py-4 rounded-xl text-white font-medium"
              style={{
                background:
                  "linear-gradient(135deg, #00C8FF 0%, #8B5CF6 100%)",
                fontFamily: "var(--font-dm-sans)",
                fontSize: "16px",
                fontWeight: 500,
              }}
            >
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                <rect x="2" y="3" width="14" height="13" rx="2" stroke="white" strokeWidth="1.5"/>
                <path d="M6 1v4M12 1v4M2 7h14" stroke="white" strokeWidth="1.5" strokeLinecap="round"/>
              </svg>
              Book Discovery Call
            </a>
            <a
              href="/solutions"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-xl font-medium transition-all duration-200 hover:bg-white/5"
              style={{
                border: "1px solid rgba(255,255,255,0.12)",
                fontFamily: "var(--font-dm-sans)",
                fontSize: "16px",
                color: "var(--text-secondary)",
              }}
            >
              View Case Studies
            </a>
          </div>

          {/* Reassurance row */}
          <div className="flex flex-wrap items-center justify-center gap-6">
            {[
              "No credit card required",
              "60-min strategy session",
              "Results within 3 days",
            ].map((text, i) => (
              <div key={i} className="flex items-center gap-2">
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <path
                    d="M2 7l3.5 3.5L12 3"
                    stroke="#00C8FF"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                <span
                  style={{
                    fontSize: "13px",
                    color: "var(--text-muted)",
                    fontFamily: "var(--font-dm-sans)",
                  }}
                >
                  {text}
                </span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Calendly embed placeholder */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.3, duration: 0.7 }}
          className="mt-16 rounded-2xl overflow-hidden"
          style={{
            background: "var(--surface-2)",
            border: "1px solid var(--border)",
            minHeight: "120px",
          }}
        >
          <div className="p-10 flex flex-col items-center justify-center gap-4">
            <div
              className="w-12 h-12 rounded-xl flex items-center justify-center"
              style={{
                background: "rgba(0,200,255,0.08)",
                border: "1px solid rgba(0,200,255,0.15)",
              }}
            >
              <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
                <rect x="2" y="3" width="18" height="17" rx="3" stroke="#00C8FF" strokeWidth="1.5"/>
                <path d="M7 1v4M15 1v4M2 8h18" stroke="#00C8FF" strokeWidth="1.5" strokeLinecap="round"/>
                <path d="M6 12h4v4H6z" fill="rgba(0,200,255,0.2)" stroke="#00C8FF" strokeWidth="1"/>
              </svg>
            </div>
            <p
              style={{
                fontSize: "14px",
                color: "var(--text-muted)",
                fontFamily: "var(--font-dm-sans)",
              }}
            >
              Calendly embed goes here. Add your Calendly URL to the Contact
              page or replace this with an inline scheduler.
            </p>
            <a
              href="https://calendly.com"
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2.5 rounded-lg text-sm font-medium"
              style={{
                background: "rgba(0,200,255,0.08)",
                border: "1px solid rgba(0,200,255,0.2)",
                color: "#00C8FF",
                fontFamily: "var(--font-dm-sans)",
              }}
            >
              → Configure Calendly Integration
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
