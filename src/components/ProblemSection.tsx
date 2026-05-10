"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const problems = [
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
        <path d="M11 2v4M11 16v4M4.22 4.22l2.83 2.83M14.95 14.95l2.83 2.83M2 11h4M16 11h4M4.22 17.78l2.83-2.83M14.95 7.05l2.83-2.83" stroke="#FF6B6B" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    ),
    title: "Scattered Tool Stack",
    desc: "Your team switches between 14 different tools to complete one task. Context lost, time wasted.",
    color: "#FF6B6B",
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 14H9V8h2v8zm4 0h-2V8h2v8z" fill="none" stroke="#FFA235" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M11 6V3M11 21v-3" stroke="#FFA235" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    ),
    title: "Manual Everything",
    desc: "Hours vanish into copy-paste work, manual follow-ups, and repetitive data entry. Every. Single. Day.",
    color: "#FFA235",
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" stroke="#FF6B9D" strokeWidth="1.5" strokeLinecap="round"/>
        <circle cx="9" cy="7" r="4" stroke="#FF6B9D" strokeWidth="1.5"/>
        <path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" stroke="#FF6B9D" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    ),
    title: "Small Team, Big Workload",
    desc: "Your 5-person team is doing the work of 20. Burnout is not a bug in your process — it&apos;s a feature.",
    color: "#FF6B9D",
  },
];

export default function ProblemSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      ref={ref}
      className="relative py-28 overflow-hidden"
      style={{ background: "var(--bg)" }}
    >
      {/* Background texture */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            "radial-gradient(rgba(255,255,255,0.015) 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
      />

      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <div
            className="inline-flex items-center gap-2 mb-5 px-4 py-2 rounded-full"
            style={{
              background: "rgba(255,107,107,0.07)",
              border: "1px solid rgba(255,107,107,0.18)",
            }}
          >
            <span
              style={{
                fontFamily: "var(--font-jetbrains)",
                fontSize: "11px",
                letterSpacing: "0.1em",
                color: "rgba(255,107,107,0.9)",
              }}
            >
              THE PROBLEM
            </span>
          </div>
          <h2
            className="font-display font-800 mb-5"
            style={{
              fontSize: "clamp(32px, 4vw, 52px)",
              color: "var(--text-primary)",
              lineHeight: 1.1,
            }}
          >
            Your ops are holding you
            <br />
            <span
              style={{
                background: "linear-gradient(135deg, #FF6B6B, #FF6B9D)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              hostage.
            </span>
          </h2>
          <p
            className="max-w-xl mx-auto"
            style={{
              fontSize: "17px",
              color: "var(--text-secondary)",
              fontFamily: "var(--font-dm-sans)",
              lineHeight: 1.7,
            }}
          >
            Lean startups shouldn&apos;t be buried in operational debt. Every hour
            spent on repetitive work is an hour not spent building.
          </p>
        </motion.div>

        {/* Problem cards */}
        <div className="grid md:grid-cols-3 gap-5 mb-16">
          {problems.map((p, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 32 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.12 + 0.2, duration: 0.7 }}
              className="card-glow rounded-2xl p-7 relative"
              style={{
                background: "var(--surface)",
                border: "1px solid var(--border)",
              }}
            >
              <div
                className="w-11 h-11 rounded-xl flex items-center justify-center mb-5"
                style={{
                  background: `rgba(${
                    p.color === "#FF6B6B"
                      ? "255,107,107"
                      : p.color === "#FFA235"
                      ? "255,162,53"
                      : "255,107,157"
                  },0.1)`,
                  border: `1px solid ${p.color}22`,
                }}
              >
                {p.icon}
              </div>
              <h3
                className="font-display font-700 mb-3"
                style={{ fontSize: "17px", color: "var(--text-primary)" }}
              >
                {p.title}
              </h3>
              <p
                style={{
                  fontSize: "14px",
                  color: "var(--text-secondary)",
                  fontFamily: "var(--font-dm-sans)",
                  lineHeight: 1.65,
                }}
              >
                {p.desc}
              </p>

              {/* Bottom accent */}
              <div
                className="absolute bottom-0 left-6 right-6 h-px"
                style={{
                  background: `linear-gradient(90deg, transparent, ${p.color}40, transparent)`,
                }}
              />
            </motion.div>
          ))}
        </div>

        {/* Transition arrow → solution */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ delay: 0.7, duration: 0.6 }}
          className="flex flex-col items-center gap-4"
        >
          <div
            className="w-px h-12"
            style={{
              background:
                "linear-gradient(to bottom, rgba(255,107,107,0.4), rgba(0,200,255,0.4))",
            }}
          />
          <div
            className="px-6 py-3 rounded-full font-medium text-sm"
            style={{
              background: "rgba(0,200,255,0.07)",
              border: "1px solid rgba(0,200,255,0.2)",
              color: "#00C8FF",
              fontFamily: "var(--font-dm-sans)",
            }}
          >
            AetherFlow AI eliminates all of this
          </div>
          <div
            className="w-px h-12"
            style={{
              background:
                "linear-gradient(to bottom, rgba(0,200,255,0.4), transparent)",
            }}
          />
        </motion.div>
      </div>
    </section>
  );
}
