"use client";

import { useEffect, useRef, useState } from "react";

const inputNodes = [
  { label: "CRM Data", icon: "M3 3h14v10H3V3zm0 6h14", color: "#00C8FF", delay: 0 },
  { label: "Email Inbox", icon: "M3 8l7 5 7-5M3 5h14v12H3V5z", color: "#8B5CF6", delay: 0.3 },
  { label: "Slack / Chat", icon: "M9 3a3 3 0 0 0-3 3m3-3a3 3 0 0 1 3 3m-3-3v1M6 6a3 3 0 0 0-3 3m3-3H5m1 3a3 3 0 0 0 3 3m-3-3v1", color: "#06FFF0", delay: 0.6 },
  { label: "Web Forms", icon: "M9 12h6m-6-4h6m2 8H7a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h5l5 5v9a2 2 0 0 1-2 2z", color: "#00C8FF", delay: 0.9 },
];

const outputNodes = [
  { label: "Reports", icon: "M9 19v-6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2a2 2 0 0 0 2-2zm0 0V9a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v10", color: "#06FFF0", delay: 0.2 },
  { label: "Qualified Leads", icon: "M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2m12-14a4 4 0 1 1-8 0 4 4 0 0 1 8 0z", color: "#8B5CF6", delay: 0.5 },
  { label: "Alerts", icon: "M15 17h5l-1.405-1.405A2.032 2.032 0 0 1 18 14.158V11a6.002 6.002 0 0 0-4-5.659V5a2 2 0 1 0-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 1 1-6 0v-1", color: "#00C8FF", delay: 0.8 },
  { label: "Actions", icon: "M13 10V3L4 14h7v7l9-11h-7z", color: "#8B5CF6", delay: 1.1 },
];

export default function WorkflowDiagram() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const W = 580;
  const H = 380;
  const centerX = W / 2;
  const centerY = H / 2;
  const leftX = 90;
  const rightX = W - 90;
  const nodeYs = [70, 150, 230, 310];

  return (
    <div
      className="relative w-full"
      style={{ maxWidth: "580px", margin: "0 auto" }}
    >
      {/* Outer glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(0,200,255,0.06) 0%, transparent 70%)",
          borderRadius: "24px",
        }}
      />

      <svg
        viewBox={`0 0 ${W} ${H}`}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-auto"
        style={{ overflow: "visible" }}
      >
        <defs>
          <linearGradient id="lineGradBlue" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#00C8FF" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#8B5CF6" stopOpacity="0.8" />
          </linearGradient>
          <linearGradient id="lineGradViolet" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#8B5CF6" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#06FFF0" stopOpacity="0.8" />
          </linearGradient>
          <radialGradient id="centerGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#00C8FF" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#8B5CF6" stopOpacity="0" />
          </radialGradient>
          <filter id="glow-sm">
            <feGaussianBlur stdDeviation="3" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <filter id="glow-lg">
            <feGaussianBlur stdDeviation="8" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <linearGradient id="bgGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#0d0d14" />
            <stop offset="100%" stopColor="#13131e" />
          </linearGradient>
        </defs>

        {/* Card background */}
        <rect
          x="10" y="10" width={W - 20} height={H - 20}
          rx="20" ry="20"
          fill="url(#bgGrad)"
          stroke="rgba(255,255,255,0.07)"
          strokeWidth="1"
        />

        {/* Grid pattern */}
        {Array.from({ length: 8 }).map((_, i) => (
          <line
            key={`hg-${i}`}
            x1="20" y1={i * 50 + 10} x2={W - 20} y2={i * 50 + 10}
            stroke="rgba(255,255,255,0.025)" strokeWidth="1"
          />
        ))}
        {Array.from({ length: 11 }).map((_, i) => (
          <line
            key={`vg-${i}`}
            x1={i * 54 + 20} y1="20" x2={i * 54 + 20} y2={H - 20}
            stroke="rgba(255,255,255,0.025)" strokeWidth="1"
          />
        ))}

        {/* Connection lines: inputs → center */}
        {inputNodes.map((node, i) => {
          const y = nodeYs[i];
          const cx = centerX;
          const cy = centerY;
          const cp1x = leftX + (cx - leftX) * 0.45;
          const cp2x = leftX + (cx - leftX) * 0.65;
          const d = `M ${leftX + 32} ${y} C ${cp1x} ${y} ${cp2x} ${cy} ${cx - 46} ${cy}`;
          return (
            <g key={`in-line-${i}`}>
              {/* Ghost track */}
              <path d={d} stroke="rgba(255,255,255,0.04)" strokeWidth="1.5" fill="none" />
              {/* Animated flow line */}
              <path
                d={d}
                stroke="url(#lineGradBlue)"
                strokeWidth="1.5"
                fill="none"
                strokeDasharray="8 8"
                strokeLinecap="round"
                className="flow-line"
                style={{ animationDelay: `${node.delay}s` }}
                filter="url(#glow-sm)"
                opacity={mounted ? 1 : 0}
              />
            </g>
          );
        })}

        {/* Connection lines: center → outputs */}
        {outputNodes.map((node, i) => {
          const y = nodeYs[i];
          const cx = centerX;
          const cy = centerY;
          const cp1x = cx + (rightX - cx) * 0.35;
          const cp2x = cx + (rightX - cx) * 0.55;
          const d = `M ${cx + 46} ${cy} C ${cp1x} ${cy} ${cp2x} ${y} ${rightX - 32} ${y}`;
          return (
            <g key={`out-line-${i}`}>
              <path d={d} stroke="rgba(255,255,255,0.04)" strokeWidth="1.5" fill="none" />
              <path
                d={d}
                stroke="url(#lineGradViolet)"
                strokeWidth="1.5"
                fill="none"
                strokeDasharray="8 8"
                strokeLinecap="round"
                className="flow-line-slow"
                style={{ animationDelay: `${node.delay}s` }}
                filter="url(#glow-sm)"
                opacity={mounted ? 1 : 0}
              />
            </g>
          );
        })}

        {/* Input nodes */}
        {inputNodes.map((node, i) => (
          <g key={`in-${i}`} transform={`translate(${leftX - 32}, ${nodeYs[i] - 22})`}>
            <rect
              width="64" height="44" rx="10"
              fill="rgba(255,255,255,0.04)"
              stroke="rgba(255,255,255,0.1)"
              strokeWidth="1"
            />
            <rect
              width="64" height="44" rx="10"
              fill="none"
              stroke={node.color}
              strokeWidth="1"
              opacity="0.2"
            />
            {/* Icon placeholder */}
            <circle cx="32" cy="16" r="6" fill={node.color} opacity="0.2" />
            <circle cx="32" cy="16" r="3" fill={node.color} opacity="0.7" />
            <text
              x="32" y="35"
              textAnchor="middle"
              fill="rgba(240,240,255,0.5)"
              fontSize="7"
              fontFamily="var(--font-dm-sans)"
            >
              {node.label}
            </text>
          </g>
        ))}

        {/* Output nodes */}
        {outputNodes.map((node, i) => (
          <g key={`out-${i}`} transform={`translate(${rightX - 32}, ${nodeYs[i] - 22})`}>
            <rect
              width="64" height="44" rx="10"
              fill="rgba(255,255,255,0.04)"
              stroke="rgba(255,255,255,0.1)"
              strokeWidth="1"
            />
            <rect
              width="64" height="44" rx="10"
              fill="none"
              stroke={node.color}
              strokeWidth="1"
              opacity="0.25"
            />
            <circle cx="32" cy="16" r="6" fill={node.color} opacity="0.15" />
            <circle cx="32" cy="16" r="3" fill={node.color} opacity="0.7" />
            <text
              x="32" y="35"
              textAnchor="middle"
              fill="rgba(240,240,255,0.5)"
              fontSize="7"
              fontFamily="var(--font-dm-sans)"
            >
              {node.label}
            </text>
          </g>
        ))}

        {/* Central AI Engine node — glowing circle */}
        <circle
          cx={centerX} cy={centerY} r="60"
          fill="url(#centerGlow)"
          opacity={mounted ? 1 : 0}
          style={{ transition: "opacity 0.5s" }}
        />
        {/* Pulse rings */}
        {[0, 0.8, 1.6].map((delay, i) => (
          <circle
            key={i}
            cx={centerX}
            cy={centerY}
            r="46"
            fill="none"
            stroke="#00C8FF"
            strokeWidth="1"
            opacity="0"
            style={{
              animation: mounted
                ? `pulseRing 2.5s cubic-bezier(0,0,0.2,1) ${delay}s infinite`
                : "none",
            }}
          />
        ))}

        {/* Center circle body */}
        <circle
          cx={centerX} cy={centerY} r="46"
          fill="rgba(13,13,20,0.95)"
          stroke="rgba(0,200,255,0.25)"
          strokeWidth="1.5"
          filter="url(#glow-sm)"
        />
        <circle
          cx={centerX} cy={centerY} r="36"
          fill="none"
          stroke="rgba(0,200,255,0.1)"
          strokeWidth="1"
        />

        {/* AI label */}
        <text
          x={centerX} y={centerY - 10}
          textAnchor="middle"
          fill="url(#lineGradBlue)"
          fontSize="11"
          fontFamily="var(--font-syne)"
          fontWeight="700"
          letterSpacing="2"
        >
          AI ENGINE
        </text>
        <text
          x={centerX} y={centerY + 8}
          textAnchor="middle"
          fill="rgba(240,240,255,0.4)"
          fontSize="7.5"
          fontFamily="var(--font-dm-sans)"
          letterSpacing="1"
        >
          Processing
        </text>

        {/* Spinning dot around center */}
        {mounted && (
          <circle
            cx={centerX}
            cy={centerY - 46}
            r="3"
            fill="#00C8FF"
            filter="url(#glow-sm)"
            style={{
              transformOrigin: `${centerX}px ${centerY}px`,
              animation: "spin 4s linear infinite",
            }}
          />
        )}
        {mounted && (
          <circle
            cx={centerX}
            cy={centerY + 46}
            r="3"
            fill="#8B5CF6"
            filter="url(#glow-sm)"
            style={{
              transformOrigin: `${centerX}px ${centerY}px`,
              animation: "spin 4s linear infinite reverse",
            }}
          />
        )}

        {/* Labels */}
        <text x={leftX} y={H - 22} textAnchor="middle" fill="rgba(240,240,255,0.2)" fontSize="9" fontFamily="var(--font-dm-sans)" letterSpacing="1.5">INPUTS</text>
        <text x={rightX} y={H - 22} textAnchor="middle" fill="rgba(240,240,255,0.2)" fontSize="9" fontFamily="var(--font-dm-sans)" letterSpacing="1.5">OUTPUTS</text>
      </svg>
    </div>
  );
}
