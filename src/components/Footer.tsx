"use client";

const footerLinks = {
  Product: [
    { label: "Solutions", href: "/solutions" },
    { label: "Pricing", href: "/pricing" },
    { label: "How It Works", href: "/#how-it-works" },
    { label: "Workflow Engine", href: "/solutions#engine" },
  ],
  Company: [
    { label: "Contact", href: "/contact" },
    { label: "Book a Call", href: "/contact" },
    { label: "Privacy Policy", href: "#" },
    { label: "Terms of Service", href: "#" },
  ],
  Integrations: [
    { label: "Slack", href: "#" },
    { label: "HubSpot", href: "#" },
    { label: "Salesforce", href: "#" },
    { label: "Zapier", href: "#" },
  ],
};

export default function Footer() {
  return (
    <footer
      className="relative overflow-hidden"
      style={{
        background: "var(--surface)",
        borderTop: "1px solid var(--border)",
      }}
    >
      {/* Top glow */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-px pointer-events-none"
        style={{
          background:
            "linear-gradient(90deg, transparent, rgba(0,200,255,0.3), rgba(139,92,246,0.3), transparent)",
        }}
      />

      <div className="max-w-7xl mx-auto px-6 py-20">
        <div className="grid lg:grid-cols-4 gap-12 mb-16">
          {/* Brand column */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-5">
              <div className="relative w-8 h-8">
                <div
                  className="absolute inset-0 rounded-lg"
                  style={{
                    background:
                      "linear-gradient(135deg, #00C8FF 0%, #8B5CF6 100%)",
                  }}
                />
                <div className="absolute inset-[2px] rounded-[6px] bg-surface flex items-center justify-center">
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                    <path
                      d="M8 2L13 5V11L8 14L3 11V5L8 2Z"
                      stroke="url(#footLogoGrad)"
                      strokeWidth="1.5"
                      fill="none"
                    />
                    <circle cx="8" cy="8" r="2" fill="url(#footLogoGrad)" />
                    <defs>
                      <linearGradient
                        id="footLogoGrad"
                        x1="3"
                        y1="2"
                        x2="13"
                        y2="14"
                        gradientUnits="userSpaceOnUse"
                      >
                        <stop stopColor="#00C8FF" />
                        <stop offset="1" stopColor="#8B5CF6" />
                      </linearGradient>
                    </defs>
                  </svg>
                </div>
              </div>
              <span
                className="font-display font-700 text-lg"
                style={{ color: "var(--text-primary)" }}
              >
                AetherFlow{" "}
                <span
                  style={{
                    background: "linear-gradient(135deg, #00C8FF, #8B5CF6)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                  }}
                >
                  AI
                </span>
              </span>
            </div>
            <p
              className="mb-6"
              style={{
                fontSize: "13.5px",
                color: "var(--text-muted)",
                fontFamily: "var(--font-dm-sans)",
                lineHeight: 1.7,
              }}
            >
              Intelligent automation systems for lean startups. We deploy
              AI-powered workflows that eliminate your operational overhead.
            </p>
            {/* Status badge */}
            <div
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full"
              style={{
                background: "rgba(0,200,255,0.05)",
                border: "1px solid rgba(0,200,255,0.12)",
              }}
            >
              <span
                className="w-1.5 h-1.5 rounded-full"
                style={{
                  background: "#00C8FF",
                  boxShadow: "0 0 5px rgba(0,200,255,0.8)",
                  animation: "pulse 2s ease infinite",
                }}
              />
              <span
                style={{
                  fontSize: "11px",
                  color: "rgba(0,200,255,0.7)",
                  fontFamily: "var(--font-jetbrains)",
                  letterSpacing: "0.05em",
                }}
              >
                All systems operational
              </span>
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([section, links]) => (
            <div key={section}>
              <h4
                className="mb-5 text-xs font-medium uppercase tracking-widest"
                style={{
                  color: "var(--text-muted)",
                  fontFamily: "var(--font-jetbrains)",
                  letterSpacing: "0.1em",
                }}
              >
                {section}
              </h4>
              <ul className="flex flex-col gap-3">
                {links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="transition-colors duration-150"
                      style={{
                        fontSize: "14px",
                        color: "var(--text-secondary)",
                        fontFamily: "var(--font-dm-sans)",
                        textDecoration: "none",
                      }}
                      onMouseEnter={(e) =>
                        ((e.target as HTMLElement).style.color =
                          "var(--text-primary)")
                      }
                      onMouseLeave={(e) =>
                        ((e.target as HTMLElement).style.color =
                          "var(--text-secondary)")
                      }
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div
          className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8"
          style={{ borderTop: "1px solid var(--border)" }}
        >
          <p
            style={{
              fontSize: "12.5px",
              color: "var(--text-muted)",
              fontFamily: "var(--font-dm-sans)",
            }}
          >
            © {new Date().getFullYear()} AetherFlow AI. All rights reserved.
          </p>
          <div className="flex items-center gap-1">
            <span
              style={{
                fontSize: "12.5px",
                color: "var(--text-muted)",
                fontFamily: "var(--font-dm-sans)",
              }}
            >
              Built with
            </span>
            <span
              style={{
                fontSize: "12.5px",
                background: "linear-gradient(135deg, #00C8FF, #8B5CF6)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
                fontFamily: "var(--font-dm-sans)",
                fontWeight: 500,
              }}
            >
              {" "}
              Next.js + Framer Motion
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
