"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const steps = [
  {
    num: "01",
    title: "Map Your Operations",
    desc: "We audit your workflows, tool stack, and team bottlenecks in a 60-minute strategy session. We identify every manual touchpoint worth automating.",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <path d="M9 20l-5.447-2.724A1 1 0 0 1 3 16.382V5.618a1 1 0 0 1 1.447-.894L9 7m0 13V7m0 13 6-3m-6-10 6-3m6 16.382-5.553-2.776A1 1 0 0 1 15 19.618V8.382a1 1 0 0 1 .553-.894L21 5v13.382z" stroke="url(#stepGrad0)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        <defs>
          <linearGradient id="stepGrad0" x1="3" y1="4" x2="21" y2="21" gradientUnits="userSpaceOnUse">
            <stop stopColor="#00C8FF"/>
            <stop offset="1" stopColor="#8B5CF6"/>
          </linearGradient>
        </defs>
      </svg>
    ),
    details: ["Workflow audit", "Tool stack analysis", "ROI projection", "Automation roadmap"],
  },
  {
    num: "02",
    title: "Deploy AI Systems",
    desc: "We build and deploy your custom automation infrastructure in days — not months. No internal devs needed. No disruption to current ops.",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <path d="M13 10V3L4 14h7v7l9-11h-7z" stroke="url(#stepGrad1)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        <defs>
          <linearGradient id="stepGrad1" x1="4" y1="3" x2="20" y2="21" gradientUnits="userSpaceOnUse">
            <stop stopColor="#8B5CF6"/>
            <stop offset="1" stopColor="#06FFF0"/>
          </linearGradient>
        </defs>
      </svg>
    ),
    details: ["Custom AI agents", "Tool integrations", "Live testing", "3-day deployment"],
  },
  {
    num: "03",
    title: "Scale on Autopilot",
    desc: "Your systems run continuously, self-monitor, and adapt. You get weekly performance reports. We iterate. Your operations compound.",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <path d="M22 12h-4l-3 9L9 3l-3 9H2" stroke="url(#stepGrad2)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        <defs>
          <linearGradient id="stepGrad2" x1="2" y1="3" x2="22" y2="21" gradientUnits="userSpaceOnUse">
            <stop stopColor="#06FFF0"/>
            <stop offset="1" stopColor="#00C8FF"/>
          </linearGradient>
        </defs>
      </svg>
    ),
    details: ["24/7 monitoring", "Auto-optimization", "Weekly reports", "Continuous scaling"],
  },
];

export default function HowItWorks() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section
      ref={ref}
      className="relative py-28 overflow-hidden"
      style={{ background: "var(--bg)" }}
    >
      {/* BG */}
      <div
        className="absolute bottom-0 right-0 w-[600px] h-[600px] pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse, rgba(139,92,246,0.05) 0%, transparent 65%)",
        }}
      />

      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-18"
        >
          <div
            className="inline-flex items-center gap-2 mb-5 px-4 py-2 rounded-full"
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
              HOW IT WORKS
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
            From chaos to{" "}
            <span
              style={{
                background: "linear-gradient(135deg, #8B5CF6, #06FFF0)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              autonomous
            </span>{" "}
            in 3 steps.
          </h2>
          <p
            className="max-w-lg mx-auto"
            style={{
              fontSize: "17px",
              color: "var(--text-secondary)",
              fontFamily: "var(--font-dm-sans)",
              lineHeight: 1.7,
            }}
          >
            No complex onboarding. No months of setup. Just rapid deployment of
            intelligence into your business.
          </p>
        </motion.div>

        {/* Steps */}
        <div className="relative">
          {/* Connecting line */}
          <div
            className="absolute left-1/2 top-16 bottom-0 w-px hidden lg:block"
            style={{
              background:
                "linear-gradient(to bottom, rgba(0,200,255,0.2), rgba(139,92,246,0.2), rgba(6,255,240,0.2))",
              transform: "translateX(-50%)",
            }}
          />

          <div className="grid lg:grid-cols-3 gap-8">
            {steps.map((step, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 36 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: i * 0.18 + 0.2, duration: 0.7 }}
                className="relative"
              >
                {/* Step number + icon */}
                <div className="flex items-start gap-5 mb-6">
                  <div className="flex flex-col items-center gap-1">
                    <div
                      className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                      style={{
                        background: "var(--surface-2)",
                        border: "1px solid var(--border)",
                        boxShadow: "0 0 20px rgba(0,200,255,0.05)",
                      }}
                    >
                      {step.icon}
                    </div>
                    {/* Circle connector for mobile */}
                    {i < 2 && (
                      <div
                        className="w-px h-8 lg:hidden"
                        style={{
                          background:
                            "linear-gradient(to bottom, rgba(0,200,255,0.3), transparent)",
                        }}
                      />
                    )}
                  </div>
                  <div>
                    <span
                      className="font-display font-800 text-5xl leading-none"
                      style={{
                        background:
                          i === 0
                            ? "linear-gradient(135deg, #00C8FF, #8B5CF6)"
                            : i === 1
                            ? "linear-gradient(135deg, #8B5CF6, #06FFF0)"
                            : "linear-gradient(135deg, #06FFF0, #00C8FF)",
                        WebkitBackgroundClip: "text",
                        WebkitTextFillColor: "transparent",
                        backgroundClip: "text",
                        opacity: 0.25,
                      }}
                    >
                      {step.num}
                    </span>
                  </div>
                </div>

                <div
                  className="rounded-2xl p-7 card-glow"
                  style={{
                    background: "var(--surface)",
                    border: "1px solid var(--border)",
                  }}
                >
                  <h3
                    className="font-display font-700 mb-3"
                    style={{ fontSize: "20px", color: "var(--text-primary)" }}
                  >
                    {step.title}
                  </h3>
                  <p
                    className="mb-6"
                    style={{
                      fontSize: "14px",
                      color: "var(--text-secondary)",
                      fontFamily: "var(--font-dm-sans)",
                      lineHeight: 1.75,
                    }}
                  >
                    {step.desc}
                  </p>

                  <div className="flex flex-col gap-2">
                    {step.details.map((d, di) => (
                      <div key={di} className="flex items-center gap-3">
                        <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                          <path
                            d="M2 6l3 3 5-5"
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
                          {d}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
