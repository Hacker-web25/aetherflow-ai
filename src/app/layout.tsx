import type { Metadata } from "next";
import { Syne, DM_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const syne = Syne({
  subsets: ["latin"],
  variable: "--font-syne",
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
  weight: ["300", "400", "500", "600"],
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  title: "AetherFlow AI — Intelligent Automation for Lean Startups",
  description:
    "AI-powered workflow automation that eliminates operational chaos. Built for startups that need to move fast without burning out their team.",
  keywords: [
    "AI automation",
    "workflow automation",
    "startup automation",
    "AI consultancy",
    "business automation",
    "operational efficiency",
  ],
  openGraph: {
    title: "AetherFlow AI",
    description: "Intelligent Automation for Lean Startups",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${syne.variable} ${dmSans.variable} ${jetbrains.variable}`}>
      <body>{children}</body>
    </html>
  );
}
