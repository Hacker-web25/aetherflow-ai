"use client";

import { motion } from "framer-motion";
import WorkflowDiagram from "./WorkflowDiagram";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.12, duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  }),
};

const words = ["Automate", "the", "Busywork.", "Scale", "What", "Matters."];

export default function Hero() {
  return (
    <section
      className="relative min-h-screen flex items-center overflow-hidden grid-bg"
      style={{ paddingTop: "120px", paddingBottom: "80px" }}
    >
      {/* Background orbs */}
      <div
        className="orb w-[700px] h-[500px]"
        style={{
          top: "-200px",
          left: "-200px",
          background:
            "radial-gradient(ellipse, rgba(0,200,255,0.07) 0%, transparent 70%)",
        }}
      />
      <div
        className="orb w-[600px] h-[600px]"
        style={{
          bottom: "-200px",
          right: "-150px",
          background:
            "radial-gradient(ellipse, rgba(139,92,246,0.08) 0%, transparent 70%)",
        }}
      />

      {/* Scan line */}
      <div
        className="absolute top-0 left-0 right-0 h-px pointer-events-none"
        style={{
          background:
            "linear-gradient(90deg, transparent, rgba(0,200,255,0.4), transparent)",
        }}
      />

      <div className="max-w-7xl mx-auto px-6 w-full">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: Copy */}
          <div>
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.6 }}
              className="inline-flex items-center gap-2 mb-8"
            >
              <div
                className="flex items-center gap-2 px-4 py-2 rounded-full"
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
                  AUTONOMOUS WORKFLOW ENGINE v2.0
                </span>
              </div>
            </motion.div>

            {/* Headline */}
            <h1
              className="font-display mb-6 leading-[1.05]"
              style={{ fontSize: "clamp(42px, 5.5vw, 72px)", fontWeight: 800 }}
            >
              {words.map((word, i) => (
                <motion.span
                  key={i}
                  custom={i}
                  variants={fadeUp}
                  initial="hidden"
                  animate="visible"
                  className="inline-block mr-[0.22em]"
                  style={
                    i === 2 || i === 5
                      ? {
                          background:
                            "linear-gradient(135deg, #00C8FF 0%, #8B5CF6 100%)",
                          WebkitBackgroundClip: "text",
                          WebkitTextFillColor: "transparent",
                          backgroundClip: "text",
                        }
                      : { color: "var(--text-primary)" }
                  }
                >
                  {word}
                </motion.span>
              ))}
            </h1>

            {/* Subheadline */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.7 }}
              className="mb-10 leading-relaxed max-w-lg"
              style={{
                fontSize: "18px",
                color: "var(--text-secondary)",
                fontFamily: "var(--font-dm-sans)",
                fontWeight: 400,
              }}
            >
              AetherFlow AI deploys intelligent automation systems that handle
              your repetitive ops — so your team can focus on what actually
              drives growth.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.0, duration: 0.6 }}
              className="flex flex-wrap gap-4"
            >
              <a
                href="/contact"
                className="btn-primary inline-flex items-center gap-3 px-7 py-3.5 rounded-xl text-white font-medium"
                style={{
                  background:
                    "linear-gradient(135deg, #00C8FF 0%, #8B5CF6 100%)",
                  fontFamily: "var(--font-dm-sans)",
                  fontSize: "15px",
                  fontWeight: 500,
                }}
              >
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path
                    d="M3 8h10M9 4l4 4-4 4"
                    stroke="white"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                Book Discovery Call
              </a>

              <a
                href="/solutions"
                className="inline-flex items-center gap-3 px-7 py-3.5 rounded-xl font-medium transition-all duration-200 hover:bg-white/5"
                style={{
                  border: "1px solid rgba(255,255,255,0.1)",
                  fontFamily: "var(--font-dm-sans)",
                  fontSize: "15px",
                  fontWeight: 500,
                  color: "var(--text-secondary)",
                }}
              >
                Explore Solutions
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <path
                    d="M3 7h8M8 4l3 3-3 3"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </a>
            </motion.div>

            {/* Social proof metrics */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.3, duration: 0.8 }}
              className="mt-12 flex items-center gap-8"
            >
              {[
                { value: "40+", label: "hrs saved/week" },
                { value: "99.9%", label: "uptime SLA" },
                { value: "3 days", label: "to first deploy" },
              ].map((stat, i) => (
                <div key={i} className="flex flex-col">
                  <span
                    className="font-display text-xl font-700"
                    style={{
                      background: "linear-gradient(135deg, #00C8FF, #8B5CF6)",
                      WebkitBackgroundClip: "text",
                      WebkitTextFillColor: "transparent",
                      backgroundClip: "text",
                    }}
                  >
                    {stat.value}
                  </span>
                  <span
                    style={{
                      fontSize: "12px",
                      color: "var(--text-muted)",
                      fontFamily: "var(--font-dm-sans)",
                    }}
                  >
                    {stat.label}
                  </span>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right: Workflow diagram */}
          <motion.div
            initial={{ opacity: 0, x: 40, scale: 0.97 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={{ delay: 0.4, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="animate-float hidden lg:block"
            style={{ animationDelay: "0.5s" }}
          >
            <WorkflowDiagram />
          </motion.div>
        </div>
      </div>

      {/* Bottom fade */}
      <div
        className="absolute bottom-0 left-0 right-0 h-32 pointer-events-none"
        style={{
          background:
            "linear-gradient(to bottom, transparent, var(--bg))",
        }}
      />
    </section>
  );
}
