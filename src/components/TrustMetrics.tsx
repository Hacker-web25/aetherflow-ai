"use client";

import { useRef, useEffect, useState } from "react";
import { motion, useInView } from "framer-motion";

function AnimatedNumber({
  target,
  suffix = "",
  prefix = "",
  duration = 1800,
  isInView,
}: {
  target: number;
  suffix?: string;
  prefix?: string;
  duration?: number;
  isInView: boolean;
}) {
  const [current, setCurrent] = useState(0);
  const started = useRef(false);

  useEffect(() => {
    if (!isInView || started.current) return;
    started.current = true;

    const start = performance.now();
    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCurrent(Math.round(eased * target));
      if (progress < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }, [isInView, target, duration]);

  return (
    <span>
      {prefix}
      {current.toLocaleString()}
      {suffix}
    </span>
  );
}

const metrics = [
  {
    label: "Hours Saved Per Client / Month",
    value: 160,
    suffix: "h",
    desc: "Average operational time recovered across lead handling, reporting, and support workflows.",
  },
  {
    label: "Uptime SLA",
    value: 99,
    suffix: ".9%",
    desc: "Enterprise-grade reliability. Your automations run continuously with zero downtime windows.",
  },
  {
    label: "Days to First Deployment",
    value: 3,
    suffix: "",
    desc: "From discovery call to live automation. We ship fast so you can start seeing ROI immediately.",
  },
  {
    label: "Avg. Error Rate",
    value: 0,
    prefix: "<",
    suffix: ".2%",
    desc: "AI-validated pipelines with exception handling, retry logic, and human fallbacks built in.",
  },
];

const trustSignals = [
  { icon: "🔒", label: "SOC 2 Compliant Architecture" },
  { icon: "🔄", label: "99.9% Uptime SLA" },
  { icon: "⚡", label: "3-Day Deployment" },
  { icon: "🛡️", label: "Data Privacy First" },
  { icon: "📊", label: "Weekly Performance Reports" },
  { icon: "🤝", label: "Dedicated Automation Engineer" },
];

export default function TrustMetrics() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      ref={ref}
      className="relative py-28 overflow-hidden"
      style={{ background: "var(--surface)" }}
    >
      {/* BG accent */}
      <div
        className="absolute top-0 left-0 w-[500px] h-[500px] pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse, rgba(0,200,255,0.05) 0%, transparent 65%)",
        }}
      />

      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-18"
        >
          <div
            className="inline-flex items-center gap-2 mb-5 px-4 py-2 rounded-full"
            style={{
              background: "rgba(6,255,240,0.06)",
              border: "1px solid rgba(6,255,240,0.15)",
            }}
          >
            <span
              style={{
                fontFamily: "var(--font-jetbrains)",
                fontSize: "11px",
                letterSpacing: "0.1em",
                color: "rgba(6,255,240,0.9)",
              }}
            >
              BY THE NUMBERS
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
            Built to perform.
            <br />
            <span
              style={{
                background: "linear-gradient(135deg, #06FFF0 0%, #00C8FF 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Engineered to scale.
            </span>
          </h2>
        </motion.div>

        {/* Metrics grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-16">
          {metrics.map((m, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 24 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.1 + 0.2, duration: 0.6 }}
              className="card-glow rounded-2xl p-7 relative overflow-hidden"
              style={{
                background: "var(--surface-2)",
                border: "1px solid var(--border)",
              }}
            >
              {/* Glow accent top */}
              <div
                className="absolute top-0 left-0 right-0 h-px"
                style={{
                  background:
                    "linear-gradient(90deg, transparent, rgba(0,200,255,0.4), transparent)",
                }}
              />

              <div
                className="font-display font-800 mb-2"
                style={{
                  fontSize: "clamp(32px, 3vw, 44px)",
                  background: "linear-gradient(135deg, #00C8FF 0%, #8B5CF6 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                  lineHeight: 1,
                }}
              >
                <AnimatedNumber
                  target={m.value}
                  suffix={m.suffix}
                  prefix={m.prefix || ""}
                  isInView={isInView}
                />
              </div>
              <div
                className="mb-3 text-xs font-medium uppercase tracking-wider"
                style={{
                  color: "var(--text-muted)",
                  fontFamily: "var(--font-jetbrains)",
                  letterSpacing: "0.08em",
                }}
              >
                {m.label}
              </div>
              <p
                style={{
                  fontSize: "12.5px",
                  color: "var(--text-muted)",
                  fontFamily: "var(--font-dm-sans)",
                  lineHeight: 1.65,
                }}
              >
                {m.desc}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Trust signals strip */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="flex flex-wrap justify-center gap-3"
        >
          {trustSignals.map((ts, i) => (
            <div
              key={i}
              className="flex items-center gap-2 px-5 py-2.5 rounded-full"
              style={{
                background: "rgba(255,255,255,0.03)",
                border: "1px solid rgba(255,255,255,0.08)",
              }}
            >
              <span className="text-base">{ts.icon}</span>
              <span
                style={{
                  fontSize: "13px",
                  color: "var(--text-secondary)",
                  fontFamily: "var(--font-dm-sans)",
                }}
              >
                {ts.label}
              </span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
