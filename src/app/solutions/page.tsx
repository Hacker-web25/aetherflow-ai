"use client";

import { motion } from "framer-motion";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";

const solutions = [
  {
    id: "engine",
    tag: "Core Product",
    title: "Autonomous Workflow Engine",
    subtitle: "The brain of your entire operation.",
    desc: "A custom-built AI orchestration layer that sits on top of your existing tools and automates the logic between them. Not a no-code tool. Not a Zapier clone. A real AI system that understands context, handles exceptions, and improves over time.",
    color: "#00C8FF",
    features: [
      {
        title: "Multi-step AI Reasoning",
        desc: "Chains of AI logic that understand context and make intelligent decisions at each step — not just simple if/then rules.",
      },
      {
        title: "Native Tool Integration",
        desc: "Deep integrations with your CRM, helpdesk, inbox, Slack, analytics, and billing systems out of the box.",
      },
      {
        title: "Exception Handling",
        desc: "When something unexpected happens, the system either resolves it automatically or escalates intelligently to a human.",
      },
      {
        title: "Continuous Learning",
        desc: "Performance data feeds back into system behavior. The longer it runs, the smarter and more accurate it gets.",
      },
    ],
  },
  {
    id: "leads",
    tag: "Sales Automation",
    title: "Lead Intelligence System",
    subtitle: "Your sales team's unfair advantage.",
    desc: "Every inbound lead gets automatically enriched, scored, and routed within seconds. High-intent prospects get instant personalized outreach. Low-quality leads get filtered. Your reps only touch leads that are actually worth their time.",
    color: "#8B5CF6",
    features: [
      {
        title: "Real-Time Enrichment",
        desc: "Auto-pull company size, funding status, tech stack, and contact details the moment a lead enters your system.",
      },
      {
        title: "AI Scoring",
        desc: "ML-based lead scoring trained on your historical conversion data — not generic rules.",
      },
      {
        title: "Personalized Sequences",
        desc: "AI-generated outreach emails tailored to each lead's profile, company stage, and intent signals.",
      },
      {
        title: "CRM Auto-Update",
        desc: "Every touchpoint, status change, and activity gets logged automatically. Zero manual data entry.",
      },
    ],
  },
  {
    id: "ops",
    tag: "Ops Automation",
    title: "Operations Command Center",
    subtitle: "Replace the coordinator. Keep the clarity.",
    desc: "Automate your internal operations: status updates, cross-team handoffs, approvals, reminders, and recurring reports. Everything that slips through the cracks gets caught by the system.",
    color: "#06FFF0",
    features: [
      {
        title: "Auto-Reporting",
        desc: "Daily, weekly, and monthly reports assembled from all your data sources and delivered to the right people automatically.",
      },
      {
        title: "Approval Workflows",
        desc: "Multi-step approval chains with reminders, escalations, and automatic execution once approved.",
      },
      {
        title: "Cross-Tool Sync",
        desc: "Keep Notion, Jira, HubSpot, Slack, and your other tools in sync without anyone manually updating anything.",
      },
      {
        title: "Anomaly Detection",
        desc: "AI flags unusual patterns in your metrics — churn risk, revenue dips, support spikes — before they become problems.",
      },
    ],
  },
];

const integrations = [
  "HubSpot", "Salesforce", "Slack", "Gmail",
  "Notion", "Jira", "Stripe", "Intercom",
  "Airtable", "Linear", "Zapier", "OpenAI",
  "Twilio", "Typeform", "Calendly", "Webflow",
];

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.65, ease: [0.22, 1, 0.36, 1] },
  }),
};

export default function SolutionsPage() {
  return (
    <main style={{ background: "var(--bg)" }}>
      <Nav />

      {/* Hero */}
      <section className="relative pt-44 pb-24 overflow-hidden grid-bg">
        <div
          className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse, rgba(0,200,255,0.07) 0%, transparent 65%)",
          }}
        />
        <div className="max-w-4xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <div
              className="inline-flex items-center gap-2 mb-6 px-4 py-2 rounded-full"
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
                OUR SOLUTIONS
              </span>
            </div>
            <h1
              className="font-display font-800 mb-6"
              style={{
                fontSize: "clamp(40px, 5vw, 68px)",
                color: "var(--text-primary)",
                lineHeight: 1.05,
              }}
            >
              AI systems built for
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
                how startups actually work.
              </span>
            </h1>
            <p
              className="max-w-2xl mx-auto"
              style={{
                fontSize: "18px",
                color: "var(--text-secondary)",
                fontFamily: "var(--font-dm-sans)",
                lineHeight: 1.7,
              }}
            >
              Every solution is custom-built for your stack, your team size, and
              your specific bottlenecks. Not templates. Not plug-ins. Real
              engineering.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Solution cards */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6 flex flex-col gap-16">
          {solutions.map((sol, i) => (
            <motion.div
              key={sol.id}
              id={sol.id}
              custom={i}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-60px" }}
              className="rounded-2xl overflow-hidden"
              style={{
                background: "var(--surface)",
                border: "1px solid var(--border)",
              }}
            >
              <div className="grid lg:grid-cols-2">
                {/* Info side */}
                <div className="p-10 lg:p-14">
                  <div
                    className="inline-block px-3 py-1 rounded-full mb-5 text-xs font-medium"
                    style={{
                      background: `${sol.color}12`,
                      border: `1px solid ${sol.color}25`,
                      color: sol.color,
                      fontFamily: "var(--font-jetbrains)",
                      letterSpacing: "0.08em",
                    }}
                  >
                    {sol.tag}
                  </div>
                  <h2
                    className="font-display font-800 mb-2"
                    style={{ fontSize: "28px", color: "var(--text-primary)" }}
                  >
                    {sol.title}
                  </h2>
                  <p
                    className="mb-5 font-medium"
                    style={{
                      fontSize: "16px",
                      color: sol.color,
                      fontFamily: "var(--font-dm-sans)",
                    }}
                  >
                    {sol.subtitle}
                  </p>
                  <p
                    className="mb-8"
                    style={{
                      fontSize: "15px",
                      color: "var(--text-secondary)",
                      fontFamily: "var(--font-dm-sans)",
                      lineHeight: 1.75,
                    }}
                  >
                    {sol.desc}
                  </p>
                  <a
                    href="/contact"
                    className="btn-primary inline-flex items-center gap-3 px-6 py-3 rounded-xl text-white text-sm font-medium"
                    style={{
                      background: `linear-gradient(135deg, ${sol.color} 0%, #8B5CF6 100%)`,
                      fontFamily: "var(--font-dm-sans)",
                      fontWeight: 500,
                    }}
                  >
                    Get This Solution
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                      <path
                        d="M2 7h10M8 3l4 4-4 4"
                        stroke="white"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </a>
                </div>

                {/* Feature grid side */}
                <div
                  className="p-8 lg:p-12 grid sm:grid-cols-2 gap-5 content-start"
                  style={{
                    background: "rgba(0,0,0,0.15)",
                    borderLeft: "1px solid var(--border)",
                  }}
                >
                  {sol.features.map((f, fi) => (
                    <div
                      key={fi}
                      className="p-5 rounded-xl"
                      style={{
                        background: "rgba(255,255,255,0.03)",
                        border: "1px solid rgba(255,255,255,0.06)",
                      }}
                    >
                      <div
                        className="w-1.5 h-1.5 rounded-full mb-3"
                        style={{
                          background: sol.color,
                          boxShadow: `0 0 6px ${sol.color}`,
                        }}
                      />
                      <h4
                        className="font-display font-700 mb-2"
                        style={{ fontSize: "14px", color: "var(--text-primary)" }}
                      >
                        {f.title}
                      </h4>
                      <p
                        style={{
                          fontSize: "12.5px",
                          color: "var(--text-muted)",
                          fontFamily: "var(--font-dm-sans)",
                          lineHeight: 1.65,
                        }}
                      >
                        {f.desc}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Integrations section */}
      <section
        className="py-20"
        style={{ background: "var(--surface)", borderTop: "1px solid var(--border)" }}
      >
        <div className="max-w-4xl mx-auto px-6 text-center">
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
              Works with your existing stack.
            </h2>
            <p
              className="mb-12"
              style={{
                fontSize: "16px",
                color: "var(--text-secondary)",
                fontFamily: "var(--font-dm-sans)",
              }}
            >
              Native integrations with the tools you already use. No rip and
              replace. No retraining your team.
            </p>

            <div className="flex flex-wrap justify-center gap-3">
              {integrations.map((tool, i) => (
                <motion.div
                  key={tool}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.04, duration: 0.4 }}
                  className="px-5 py-2.5 rounded-full"
                  style={{
                    background: "rgba(255,255,255,0.03)",
                    border: "1px solid rgba(255,255,255,0.08)",
                    fontSize: "13px",
                    color: "var(--text-secondary)",
                    fontFamily: "var(--font-dm-sans)",
                  }}
                >
                  {tool}
                </motion.div>
              ))}
              <div
                className="px-5 py-2.5 rounded-full"
                style={{
                  background: "rgba(0,200,255,0.06)",
                  border: "1px solid rgba(0,200,255,0.15)",
                  fontSize: "13px",
                  color: "#00C8FF",
                  fontFamily: "var(--font-dm-sans)",
                }}
              >
                + 100 more via API
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
