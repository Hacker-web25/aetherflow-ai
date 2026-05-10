# AetherFlow AI — Website

> Intelligent Automation for Lean Startups

Production-ready, cinematic AI consultancy website. Built with **Next.js 14**, **TypeScript**, **Tailwind CSS**, and **Framer Motion**.

---

## Quick Start

```bash
npm install
npm run dev
# Open http://localhost:3000
```

## Build for Production

```bash
npm run build
npm run start
```

---

## Project Structure

```
aetherflow-ai/
├── src/
│   ├── app/
│   │   ├── layout.tsx          # Root layout + Google Fonts + metadata
│   │   ├── page.tsx            # Home (all 8 sections)
│   │   ├── globals.css         # CSS variables + global styles
│   │   ├── solutions/page.tsx  # Solutions page
│   │   ├── pricing/page.tsx    # Pricing page
│   │   └── contact/page.tsx    # Contact + Calendly placeholder
│   └── components/
│       ├── Nav.tsx             # Scroll-reactive sticky nav
│       ├── Hero.tsx            # Animated hero + word-by-word headline
│       ├── WorkflowDiagram.tsx # Live animated SVG workflow engine
│       ├── ProblemSection.tsx  # Pain point cards
│       ├── ProductShowcase.tsx # Interactive tabbed product demo
│       ├── HowItWorks.tsx      # 3-step process
│       ├── TrustMetrics.tsx    # Animated number counters
│       ├── PricingSection.tsx  # 3-tier pricing with hover glow
│       ├── DiscoveryCTA.tsx    # Discovery call CTA + Calendly slot
│       ├── ContactSection.tsx  # Premium contact form
│       └── Footer.tsx          # Site footer
├── tailwind.config.ts
├── next.config.mjs
└── tsconfig.json
```

---

## Customization

### Colors (globals.css)
```css
--accent-blue: #00C8FF;
--accent-violet: #8B5CF6;
--accent-cyan: #06FFF0;
```

### Pricing (PricingSection.tsx)
Edit the `plans` array — name, price, features, CTA.

### Calendly Integration (contact/page.tsx)
Replace the placeholder block:
```tsx
import Script from 'next/script'

<div
  className="calendly-inline-widget"
  data-url="https://calendly.com/YOUR_USERNAME/discovery"
  style={{ minWidth: '320px', height: '700px' }}
/>
<Script src="https://assets.calendly.com/assets/external/widget.js" />
```

### Contact Form Backend (ContactSection.tsx)
The form uses a mock submit. Wire to your API:
```tsx
await fetch('/api/contact', {
  method: 'POST',
  body: JSON.stringify(form),
  headers: { 'Content-Type': 'application/json' }
});
```

---

## Tech Stack

| Tech | Version | Purpose |
|------|---------|---------|
| Next.js | 14.2.3 | React framework |
| TypeScript | 5.x | Type safety |
| Tailwind CSS | 3.4 | Utility styling |
| Framer Motion | 11.x | Animations |
| Google Fonts | — | Syne, DM Sans, JetBrains Mono |
