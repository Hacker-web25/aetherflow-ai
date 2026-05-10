"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";

const plans = [
  {
    name: "Starter",
    price: "2,499",
    period: "/month",
    tag: "Best for early-stage",
    desc: "Automate your first critical workflow. Perfect for teams ready to eliminate their #1 bottleneck.",
    features: [
      "1 custom AI workflow",
      "Up to 3 tool integrations",
      "Lead qualification system",
      "Weekly performance report",
      "Email + Slack support",
      "14-day onboarding",
    ],
    cta: "Start Automating",
    highlight: false,
    accentColor: "#00C8FF",
  },
  {
    name: "Growth",
    price: "4,999",
    period: "/month",
    tag: "Most popular",
    desc: "Deploy a full automation stack across sales, ops, and support. Built for teams scaling fast.",
    features: [
      "3 custom AI workflows",
      "Unlimited integrations",
      "Lead qual + auto-reporting",
      "Customer interaction AI",
      "Daily performance sync",
      "Dedicated automation engineer",
      "Priority Slack support",
    ],
    cta: "Book a Discovery Call",
    highlight: true,
    accentColor: "#8B5CF6",
  },
  {
    name: "Scale",
    price: "9,999",
    period: "/month",
    tag: "For high-growth teams",
    desc: "Enterprise-grade automation with custom AI agents, dedicated infra, and white-glove service.",
    features: [
      "Unlimited AI workflows",
      "Custom AI agents",
      "Full-stack automation",
      "Real-time monitoring",
      "Weekly strategy sessions",
      "SLA guarantee (99.9%)",
      "Dedicated team of 3",
      "Custom integrations",
    ],
    cta: "Contact Sales",
    highlight: false,
    accentColor: "#06FFF0",
  },
];

export default function PricingSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });
  const [hovered, setHovered] = useState<number | null>(null);

  return (
    <section
      ref={ref}
      className="relative py-28 overflow-hidden"
      id="pricing"
      style={{ background: "var(--bg)" }}
    >
      {/* BG */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] pointer-events-none"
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
              PRICING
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
            Transparent pricing.
            <br />
            <span
              style={{
                background: "linear-gradient(135deg, #8B5CF6 0%, #06FFF0 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Real ROI.
            </span>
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
            All plans include a 30-day money-back guarantee. Cancel anytime.
            No setup fees. No surprise invoices.
          </p>
        </motion.div>

        {/* Pricing cards */}
        <div className="grid lg:grid-cols-3 gap-6 items-start">
          {plans.map((plan, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 32 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.12 + 0.2, duration: 0.7 }}
              onMouseEnter={() => setHovered(i)}
              onMouseLeave={() => setHovered(null)}
              className="relative rounded-2xl p-8 transition-all duration-300"
              style={{
                background: plan.highlight
                  ? "linear-gradient(135deg, rgba(139,92,246,0.12) 0%, rgba(0,200,255,0.06) 100%)"
                  : "var(--surface)",
                border: plan.highlight
                  ? "1px solid rgba(139,92,246,0.4)"
                  : hovered === i
                  ? `1px solid ${plan.accentColor}25`
                  : "1px solid var(--border)",
                boxShadow: plan.highlight
                  ? "0 0 60px rgba(139,92,246,0.15), 0 0 120px rgba(139,92,246,0.05)"
                  : hovered === i
                  ? `0 0 40px ${plan.accentColor}10`
                  : "none",
                transform: plan.highlight
                  ? "translateY(-8px)"
                  : hovered === i
                  ? "translateY(-4px)"
                  : "none",
              }}
            >
              {/* Popular badge */}
              {plan.highlight && (
                <div
                  className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1.5 rounded-full text-xs font-medium"
                  style={{
                    background: "linear-gradient(135deg, #8B5CF6, #00C8FF)",
                    color: "white",
                    fontFamily: "var(--font-dm-sans)",
                    fontWeight: 600,
                    letterSpacing: "0.03em",
                    whiteSpace: "nowrap",
                  }}
                >
                  ✦ Most Popular
                </div>
              )}

              {/* Tag */}
              <div
                className="inline-block px-3 py-1 rounded-full mb-5 text-xs font-medium"
                style={{
                  background: `${plan.accentColor}12`,
                  border: `1px solid ${plan.accentColor}25`,
                  color: plan.accentColor,
                  fontFamily: "var(--font-jetbrains)",
                  letterSpacing: "0.05em",
                }}
              >
                {plan.tag}
              </div>

              <h3
                className="font-display font-700 mb-1"
                style={{ fontSize: "22px", color: "var(--text-primary)" }}
              >
                {plan.name}
              </h3>

              <p
                className="mb-6"
                style={{
                  fontSize: "13px",
                  color: "var(--text-muted)",
                  fontFamily: "var(--font-dm-sans)",
                  lineHeight: 1.6,
                }}
              >
                {plan.desc}
              </p>

              {/* Price */}
              <div className="flex items-baseline gap-1 mb-8">
                <span
                  style={{
                    fontSize: "14px",
                    color: "var(--text-muted)",
                    fontFamily: "var(--font-dm-sans)",
                  }}
                >
                  $
                </span>
                <span
                  className="font-display font-800"
                  style={{
                    fontSize: "44px",
                    background: `linear-gradient(135deg, ${plan.accentColor}, #8B5CF6)`,
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                    lineHeight: 1,
                  }}
                >
                  {plan.price}
                </span>
                <span
                  style={{
                    fontSize: "14px",
                    color: "var(--text-muted)",
                    fontFamily: "var(--font-dm-sans)",
                  }}
                >
                  {plan.period}
                </span>
              </div>

              {/* CTA */}
              <a
                href="/contact"
                className="block text-center py-3.5 px-5 rounded-xl mb-8 text-sm font-medium transition-all duration-200"
                style={{
                  background: plan.highlight
                    ? "linear-gradient(135deg, #8B5CF6, #00C8FF)"
                    : `${plan.accentColor}12`,
                  border: plan.highlight
                    ? "none"
                    : `1px solid ${plan.accentColor}30`,
                  color: plan.highlight ? "white" : plan.accentColor,
                  fontFamily: "var(--font-dm-sans)",
                  fontWeight: 500,
                  boxShadow: plan.highlight
                    ? "0 8px 30px rgba(139,92,246,0.3)"
                    : "none",
                }}
              >
                {plan.cta}
              </a>

              {/* Divider */}
              <div
                className="h-px mb-7"
                style={{
                  background: `linear-gradient(90deg, transparent, ${plan.accentColor}30, transparent)`,
                }}
              />

              {/* Features */}
              <ul className="flex flex-col gap-3">
                {plan.features.map((f, fi) => (
                  <li key={fi} className="flex items-start gap-3">
                    <svg
                      width="15"
                      height="15"
                      viewBox="0 0 15 15"
                      fill="none"
                      className="flex-shrink-0 mt-0.5"
                    >
                      <circle cx="7.5" cy="7.5" r="6.5" fill={`${plan.accentColor}18`} />
                      <path
                        d="M4.5 7.5l2 2 4-4"
                        stroke={plan.accentColor}
                        strokeWidth="1.3"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                    <span
                      style={{
                        fontSize: "13.5px",
                        color: "var(--text-secondary)",
                        fontFamily: "var(--font-dm-sans)",
                        lineHeight: 1.5,
                      }}
                    >
                      {f}
                    </span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Footer note */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="text-center mt-10"
          style={{
            fontSize: "13px",
            color: "var(--text-muted)",
            fontFamily: "var(--font-dm-sans)",
          }}
        >
          All prices in USD. Custom enterprise pricing available for larger
          teams.{" "}
          <a
            href="/contact"
            style={{ color: "#00C8FF", textDecoration: "underline" }}
          >
            Talk to us →
          </a>
        </motion.p>
      </div>
    </section>
  );
}
