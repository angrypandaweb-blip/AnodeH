"use client";

import { useId } from "react";

export function Mark({ tone = "brand" }: { tone?: "brand" | "light" }) {
  // Glowing circuit-A — no tile plate; soft pulse so it feels alive in the header.
  const uid = useId().replace(/:/g, "");
  // brand = dark headers (site bar); light = white sidebar / assistant panel
  const teal = tone === "brand" ? "#5eead4" : "#0f766e";
  const tealMid = tone === "brand" ? "#2dd4bf" : "#0d9488";
  const amber = tone === "brand" ? "#ffb547" : "#ea580c";
  const glowId = `markGlow-${uid}`;
  const softId = `markSoft-${uid}`;

  return (
    <span className="mark" aria-hidden>
      <svg viewBox="0 0 24 24" fill="none" className="mark-svg">
        <defs>
          <filter id={glowId} x="-60%" y="-60%" width="220%" height="220%">
            <feGaussianBlur stdDeviation="1.35" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <filter id={softId} x="-80%" y="-80%" width="260%" height="260%">
            <feGaussianBlur stdDeviation="2.1" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        <circle cx="12" cy="12.2" r="7.8" fill={tealMid} opacity="0.14" className="mark-aura" />

        <g
          className="mark-traces"
          filter={`url(#${glowId})`}
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M12 3.8 L5.8 18.6" stroke={tealMid} strokeWidth="2.15" />
          <path d="M12 3.8 L18.2 18.6" stroke={tealMid} strokeWidth="2.15" />
          <path d="M8.15 12.85 H15.85" stroke={teal} strokeWidth="2" />
          <path d="M8.15 12.85 L6.45 12.85 L6.45 10.95" stroke={tealMid} strokeWidth="1.45" />
          <path d="M15.85 12.85 L17.55 12.85 L17.55 14.75" stroke={tealMid} strokeWidth="1.45" />
        </g>

        <g filter={`url(#${softId})`}>
          <circle cx="12" cy="3.8" r="1.55" fill={amber} className="mark-node mark-node-pulse" />
          <circle cx="8.15" cy="12.85" r="1.15" fill={teal} />
          <circle cx="15.85" cy="12.85" r="1.15" fill={teal} />
          <circle cx="5.8" cy="18.6" r="1.05" fill={tealMid} />
          <circle cx="18.2" cy="18.6" r="1.05" fill={tealMid} />
          <circle cx="6.45" cy="10.95" r="0.8" fill={amber} />
          <circle cx="17.55" cy="14.75" r="0.95" fill={amber} className="mark-node mark-node-pulse" />
        </g>
      </svg>
    </span>
  );
}
