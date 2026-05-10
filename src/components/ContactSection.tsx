"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";

export default function ContactSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const [form, setForm] = useState({
    name: "",
    email: "",
    company: "",
    message: "",
    budget: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    // Simulate submit
    setTimeout(() => setStatus("sent"), 1500);
  };

  return (
    <section
      ref={ref}
      className="relative py-28 overflow-hidden"
      id="contact"
      style={{ background: "var(--bg)" }}
    >
      {/* BG */}
      <div
        className="absolute bottom-0 right-0 w-[500px] h-[500px] pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse, rgba(0,200,255,0.04) 0%, transparent 65%)",
        }}
      />

      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left: copy */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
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
                GET IN TOUCH
              </span>
            </div>
            <h2
              className="font-display font-800 mb-6"
              style={{
                fontSize: "clamp(32px, 3.5vw, 48px)",
                color: "var(--text-primary)",
                lineHeight: 1.1,
              }}
            >
              Let&apos;s build your
              <br />
              <span
                style={{
                  background: "linear-gradient(135deg, #00C8FF, #8B5CF6)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                automation system.
              </span>
            </h2>
            <p
              className="mb-10"
              style={{
                fontSize: "16px",
                color: "var(--text-secondary)",
                fontFamily: "var(--font-dm-sans)",
                lineHeight: 1.75,
              }}
            >
              Tell us about your startup and your biggest operational headache.
              We&apos;ll respond within 24 hours with a tailored automation
              strategy.
            </p>

            {/* Contact info */}
            <div className="flex flex-col gap-4">
              {[
                {
                  icon: (
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                      <path d="M2 4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v8a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V4z" stroke="#00C8FF" strokeWidth="1.3"/>
                      <path d="M2 4l6 5 6-5" stroke="#00C8FF" strokeWidth="1.3" strokeLinecap="round"/>
                    </svg>
                  ),
                  label: "hello@aetherflow.ai",
                },
                {
                  icon: (
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                      <path d="M3 3h10v10H3V3zm0 3.5h10M6.5 3v10" stroke="#8B5CF6" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  ),
                  label: "Response within 24 hours",
                },
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div
                    className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
                    style={{
                      background: "rgba(255,255,255,0.04)",
                      border: "1px solid var(--border)",
                    }}
                  >
                    {item.icon}
                  </div>
                  <span
                    style={{
                      fontSize: "14px",
                      color: "var(--text-secondary)",
                      fontFamily: "var(--font-dm-sans)",
                    }}
                  >
                    {item.label}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right: form */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.2, duration: 0.7 }}
            className="rounded-2xl p-8"
            style={{
              background: "var(--surface)",
              border: "1px solid var(--border)",
            }}
          >
            {status === "sent" ? (
              <div className="flex flex-col items-center justify-center py-12 gap-5 text-center">
                <div
                  className="w-16 h-16 rounded-full flex items-center justify-center"
                  style={{
                    background: "rgba(0,200,255,0.1)",
                    border: "2px solid rgba(0,200,255,0.3)",
                  }}
                >
                  <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
                    <path
                      d="M5 14l7 7L23 7"
                      stroke="#00C8FF"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
                <h3
                  className="font-display font-700"
                  style={{ fontSize: "22px", color: "var(--text-primary)" }}
                >
                  Message received!
                </h3>
                <p
                  style={{
                    fontSize: "14px",
                    color: "var(--text-secondary)",
                    fontFamily: "var(--font-dm-sans)",
                    lineHeight: 1.65,
                  }}
                >
                  We&apos;ll be in touch within 24 hours with a personalized
                  automation strategy for your business.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="flex flex-col gap-2">
                    <label
                      style={{
                        fontSize: "12px",
                        color: "var(--text-muted)",
                        fontFamily: "var(--font-dm-sans)",
                        letterSpacing: "0.04em",
                      }}
                    >
                      Full Name
                    </label>
                    <input
                      type="text"
                      className="input-field"
                      placeholder="Alex Chen"
                      value={form.name}
                      onChange={(e) =>
                        setForm({ ...form, name: e.target.value })
                      }
                      required
                    />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label
                      style={{
                        fontSize: "12px",
                        color: "var(--text-muted)",
                        fontFamily: "var(--font-dm-sans)",
                        letterSpacing: "0.04em",
                      }}
                    >
                      Work Email
                    </label>
                    <input
                      type="email"
                      className="input-field"
                      placeholder="alex@startup.com"
                      value={form.email}
                      onChange={(e) =>
                        setForm({ ...form, email: e.target.value })
                      }
                      required
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <label
                    style={{
                      fontSize: "12px",
                      color: "var(--text-muted)",
                      fontFamily: "var(--font-dm-sans)",
                      letterSpacing: "0.04em",
                    }}
                  >
                    Company
                  </label>
                  <input
                    type="text"
                    className="input-field"
                    placeholder="Startup Inc."
                    value={form.company}
                    onChange={(e) =>
                      setForm({ ...form, company: e.target.value })
                    }
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <label
                    style={{
                      fontSize: "12px",
                      color: "var(--text-muted)",
                      fontFamily: "var(--font-dm-sans)",
                      letterSpacing: "0.04em",
                    }}
                  >
                    Monthly Budget
                  </label>
                  <select
                    className="input-field"
                    value={form.budget}
                    onChange={(e) =>
                      setForm({ ...form, budget: e.target.value })
                    }
                    style={{
                      background: "rgba(255,255,255,0.04)",
                      appearance: "none",
                    }}
                  >
                    <option value="" style={{ background: "#0d0d14" }}>
                      Select a range...
                    </option>
                    <option value="2-5k" style={{ background: "#0d0d14" }}>
                      $2,000 – $5,000/mo
                    </option>
                    <option value="5-10k" style={{ background: "#0d0d14" }}>
                      $5,000 – $10,000/mo
                    </option>
                    <option value="10k+" style={{ background: "#0d0d14" }}>
                      $10,000+/mo
                    </option>
                    <option value="unsure" style={{ background: "#0d0d14" }}>
                      Not sure yet
                    </option>
                  </select>
                </div>

                <div className="flex flex-col gap-2">
                  <label
                    style={{
                      fontSize: "12px",
                      color: "var(--text-muted)",
                      fontFamily: "var(--font-dm-sans)",
                      letterSpacing: "0.04em",
                    }}
                  >
                    What do you want to automate?
                  </label>
                  <textarea
                    className="input-field"
                    rows={4}
                    placeholder="Describe your biggest operational pain points..."
                    value={form.message}
                    onChange={(e) =>
                      setForm({ ...form, message: e.target.value })
                    }
                    required
                    style={{ resize: "none" }}
                  />
                </div>

                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="btn-primary w-full py-4 rounded-xl text-white font-medium flex items-center justify-center gap-3"
                  style={{
                    background:
                      "linear-gradient(135deg, #00C8FF 0%, #8B5CF6 100%)",
                    fontFamily: "var(--font-dm-sans)",
                    fontSize: "15px",
                    fontWeight: 500,
                    opacity: status === "sending" ? 0.7 : 1,
                    cursor: status === "sending" ? "not-allowed" : "pointer",
                  }}
                >
                  {status === "sending" ? (
                    <>
                      <svg
                        className="animate-spin"
                        width="16"
                        height="16"
                        viewBox="0 0 16 16"
                        fill="none"
                      >
                        <circle
                          cx="8"
                          cy="8"
                          r="6"
                          stroke="rgba(255,255,255,0.3)"
                          strokeWidth="2"
                        />
                        <path
                          d="M8 2a6 6 0 0 1 6 6"
                          stroke="white"
                          strokeWidth="2"
                          strokeLinecap="round"
                        />
                      </svg>
                      Sending...
                    </>
                  ) : (
                    <>
                      Send Message
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 16 16"
                        fill="none"
                      >
                        <path
                          d="M2 8h12M9 4l4 4-4 4"
                          stroke="white"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </>
                  )}
                </button>

                <p
                  className="text-center"
                  style={{
                    fontSize: "12px",
                    color: "var(--text-muted)",
                    fontFamily: "var(--font-dm-sans)",
                  }}
                >
                  We respect your privacy. No spam, ever.
                </p>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
