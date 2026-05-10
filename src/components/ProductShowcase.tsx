"use client";

import { useState, useRef } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";

const scenarios = [
  {
    id: "leads",
    label: "Lead Qualification",
    tag: "Sales Ops",
    headline: "Close More. Chase Less.",
    description:
      "Incoming leads get automatically scored, enriched with company data, categorized by intent, and routed to the right rep — before your team even sees them.",
    steps: [
      { label: "Lead submits form", color: "#00C8FF" },
      { label: "AI enriches + scores", color: "#8B5CF6" },
      { label: "CRM updated instantly", color: "#06FFF0" },
      { label: "Rep notified in Slack", color: "#00C8FF" },
    ],
    stat: { value: "87%", label: "Faster response time" },
  },
  {
    id: "reports",
    label: "Auto-Reporting",
    tag: "Analytics",
    headline: "Insights Without the Grind.",
    description:
      "Weekly KPI reports, customer health summaries, and financial snapshots are generated, formatted, and delivered — automatically. Zero manual pulling.",
    steps: [
      { label: "Data sources connected", color: "#8B5CF6" },
      { label: "AI compiles & analyzes", color: "#00C8FF" },
      { label: "Report formatted", color: "#06FFF0" },
      { label: "Delivered to stakeholders", color: "#8B5CF6" },
    ],
    stat: { value: "12hrs", label: "Saved per week" },
  },
  {
    id: "customer",
    label: "Customer Interactions",
    tag: "Support",
    headline: "24/7 Support. Zero Headcount.",
    description:
      "AI handles tier-1 support, qualifies escalations, drafts personalized responses, and updates your help desk — all without a single human touchpoint.",
    steps: [
      { label: "Customer reaches out", color: "#06FFF0" },
      { label: "AI understands intent", color: "#00C8FF" },
      { label: "Responds or escalates", color: "#8B5CF6" },
      { label: "Ticket logged + closed", color: "#06FFF0" },
    ],
    stat: { value: "3.2min", label: "Avg resolution time" },
  },
];

export default function ProductShowcase() {
  const [active, setActive] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });
  const scenario = scenarios[active];

  return (
    <section
      ref={ref}
      className="relative py-28 overflow-hidden"
      style={{ background: "var(--surface)" }}
    >
      {/* BG gradient */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[400px] pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse, rgba(0,200,255,0.05) 0%, transparent 70%)",
          top: "0",
        }}
      />

      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-14"
        >
          <div
            className="inline-flex items-center gap-2 mb-5 px-4 py-2 rounded-full"
            style={{
              background: "rgba(0,200,255,0.07)",
              border: "1px solid rgba(0,200,255,0.18)",
            }}
          >
            <span
              style={{
                fontFamily: "var(--font-jetbrains)",
                fontSize: "11px",
                letterSpacing: "0.1em",
                color: "rgba(0,200,255,0.9)",
              }}
            >
              AUTONOMOUS WORKFLOW ENGINE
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
            One engine.
            <br />
            <span
              style={{
                background: "linear-gradient(135deg, #00C8FF 0%, #8B5CF6 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Infinite workflows.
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
            The Autonomous Workflow Engine connects your existing stack and
            orchestrates AI across every repetitive operation.
          </p>
        </motion.div>

        {/* Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="flex flex-wrap justify-center gap-2 mb-12"
        >
          {scenarios.map((s, i) => (
            <button
              key={s.id}
              onClick={() => setActive(i)}
              className="px-5 py-2.5 rounded-xl text-sm font-medium transition-all duration-250"
              style={{
                fontFamily: "var(--font-dm-sans)",
                background:
                  active === i
                    ? "rgba(0,200,255,0.12)"
                    : "rgba(255,255,255,0.03)",
                border:
                  active === i
                    ? "1px solid rgba(0,200,255,0.35)"
                    : "1px solid rgba(255,255,255,0.07)",
                color:
                  active === i ? "#00C8FF" : "var(--text-secondary)",
                boxShadow: active === i ? "0 0 20px rgba(0,200,255,0.1)" : "none",
              }}
            >
              {s.label}
            </button>
          ))}
        </motion.div>

        {/* Showcase card */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.3, duration: 0.7 }}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.35 }}
              className="rounded-2xl overflow-hidden"
              style={{
                background: "var(--surface-2)",
                border: "1px solid var(--border)",
                boxShadow: "0 0 0 1px rgba(0,200,255,0.05), 0 40px 80px rgba(0,0,0,0.3)",
              }}
            >
              <div className="grid lg:grid-cols-2">
                {/* Left: text */}
                <div className="p-10 lg:p-14">
                  <div
                    className="inline-block px-3 py-1 rounded-full mb-5 text-xs font-medium"
                    style={{
                      background: "rgba(139,92,246,0.1)",
                      border: "1px solid rgba(139,92,246,0.2)",
                      color: "#8B5CF6",
                      fontFamily: "var(--font-jetbrains)",
                      letterSpacing: "0.08em",
                    }}
                  >
                    {scenario.tag}
                  </div>
                  <h3
                    className="font-display font-800 mb-4"
                    style={{ fontSize: "28px", color: "var(--text-primary)" }}
                  >
                    {scenario.headline}
                  </h3>
                  <p
                    className="mb-8"
                    style={{
                      fontSize: "15px",
                      color: "var(--text-secondary)",
                      fontFamily: "var(--font-dm-sans)",
                      lineHeight: 1.75,
                    }}
                  >
                    {scenario.description}
                  </p>

                  {/* Stat */}
                  <div
                    className="inline-flex flex-col p-5 rounded-xl"
                    style={{
                      background: "rgba(0,200,255,0.06)",
                      border: "1px solid rgba(0,200,255,0.15)",
                    }}
                  >
                    <span
                      className="font-display font-800 text-3xl gradient-text-blue"
                    >
                      {scenario.stat.value}
                    </span>
                    <span
                      style={{
                        fontSize: "12px",
                        color: "var(--text-muted)",
                        fontFamily: "var(--font-dm-sans)",
                        marginTop: "2px",
                      }}
                    >
                      {scenario.stat.label}
                    </span>
                  </div>
                </div>

                {/* Right: flow visualization */}
                <div
                  className="relative flex items-center justify-center p-10 lg:p-14"
                  style={{
                    background: "rgba(0,0,0,0.2)",
                    borderLeft: "1px solid var(--border)",
                  }}
                >
                  {/* Glow */}
                  <div
                    className="absolute inset-0 pointer-events-none"
                    style={{
                      background:
                        "radial-gradient(ellipse at center, rgba(139,92,246,0.06) 0%, transparent 70%)",
                    }}
                  />

                  <div className="flex flex-col gap-3 w-full max-w-xs">
                    {scenario.steps.map((step, si) => (
                      <motion.div
                        key={si}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: si * 0.1, duration: 0.4 }}
                        className="flex items-center gap-4"
                      >
                        {/* Connector line */}
                        {si > 0 && (
                          <div className="absolute" />
                        )}

                        <div
                          className="flex-shrink-0 w-8 h-8 rounded-lg flex items-center justify-center text-xs font-mono font-500"
                          style={{
                            background: `${step.color}15`,
                            border: `1px solid ${step.color}35`,
                            color: step.color,
                            fontFamily: "var(--font-jetbrains)",
                          }}
                        >
                          {String(si + 1).padStart(2, "0")}
                        </div>

                        <div
                          className="flex-1 py-3 px-4 rounded-xl flex items-center justify-between"
                          style={{
                            background: "rgba(255,255,255,0.03)",
                            border: "1px solid rgba(255,255,255,0.07)",
                          }}
                        >
                          <span
                            style={{
                              fontSize: "13px",
                              color: "var(--text-secondary)",
                              fontFamily: "var(--font-dm-sans)",
                            }}
                          >
                            {step.label}
                          </span>
                          {/* Status dot */}
                          <span
                            className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                            style={{
                              background: step.color,
                              boxShadow: `0 0 6px ${step.color}`,
                              animation: `pulse ${1.5 + si * 0.3}s ease infinite`,
                            }}
                          />
                        </div>
                      </motion.div>
                    ))}

                    {/* Arrow down between steps */}
                    <div className="flex justify-center ml-4 mt-1">
                      <div
                        className="w-px h-4"
                        style={{
                          background:
                            "linear-gradient(to bottom, rgba(0,200,255,0.4), transparent)",
                        }}
                      />
                    </div>
                    <div
                      className="ml-12 py-2.5 px-4 rounded-xl text-center"
                      style={{
                        background:
                          "linear-gradient(135deg, rgba(0,200,255,0.08), rgba(139,92,246,0.08))",
                        border: "1px solid rgba(0,200,255,0.15)",
                      }}
                    >
                      <span
                        style={{
                          fontSize: "12px",
                          color: "#00C8FF",
                          fontFamily: "var(--font-jetbrains)",
                          letterSpacing: "0.08em",
                        }}
                      >
                        ✓ AUTOMATED COMPLETE
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
