export function Mark({ tone = "brand" }: { tone?: "brand" | "light" }) {
  // Nested circuit-node stylized A (teal traces + amber accent), matching icon-512.
  const plate = tone === "brand" ? "#05070a" : "#efe7d8";
  const teal = tone === "brand" ? "#2dd4bf" : "#0f766e";
  const tealSoft = tone === "brand" ? "#5eead4" : "#5eead4";
  const tealDeep = tone === "brand" ? "#14b8a6" : "#0d9488";
  const glow = tone === "brand" ? "#16323c" : "#99f6e4";
  const amber = tone === "brand" ? "#ffb547" : "#c2410c";
  const core = tone === "brand" ? "#05070a" : "#14211b";

  return (
    <span className="mark" aria-hidden>
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
        <rect x="0.5" y="0.5" width="23" height="23" rx="6" fill={plate} />
        <circle cx="12" cy="12.1" r="8" fill={glow} opacity="0.35" />
        {/* Outer A */}
        <path
          d="M12 3.6 L15.2 3.6 L17.1 5.4 L19.2 9.2 L20.2 12.2 L20.4 14.4 L19.2 16.2 L16.4 17.7 L12 18.4 L7.6 17.7 L4.8 16.2 L3.6 14.4 L3.8 12.2 L4.8 9.2 L6.9 5.4 L8.8 3.6 Z"
          stroke={teal}
          strokeWidth="1.15"
          strokeLinejoin="round"
          strokeLinecap="round"
        />
        {/* Middle A */}
        <path
          d="M12 5.8 L14.2 5.8 L15.6 7.4 L16.9 10.2 L17.3 12.1 L16.4 13.4 L14.4 14.3 L12 14.7 L9.6 14.3 L7.6 13.4 L6.7 12.1 L7.1 10.2 L8.4 7.4 L9.8 5.8 Z"
          stroke={tealSoft}
          strokeWidth="1.05"
          strokeLinejoin="round"
          strokeLinecap="round"
        />
        {/* Inner arrow */}
        <path
          d="M12 8 L13.7 10.8 H10.3 Z"
          stroke={tealSoft}
          strokeWidth="1"
          strokeLinejoin="round"
          strokeLinecap="round"
        />
        {/* Stem */}
        <path d="M12 10.8 V15.2" stroke={teal} strokeWidth="1.1" strokeLinecap="round" />
        {/* Side stubs */}
        <path d="M6.2 11.2 H5.1 V9.8" stroke={tealDeep} strokeWidth="0.95" strokeLinecap="round" />
        <path d="M17.8 11.2 H18.9 V12.6" stroke={tealDeep} strokeWidth="0.95" strokeLinecap="round" />
        {/* Nodes */}
        <circle cx="12" cy="3.6" r="0.85" fill={tealSoft} />
        <circle cx="12" cy="10.8" r="0.7" fill={tealSoft} />
        <circle cx="12" cy="15.2" r="0.85" fill={teal} />
        <circle cx="12" cy="18.4" r="0.75" fill={teal} />
        <circle cx="20.4" cy="14.4" r="0.7" fill={teal} />
        <circle cx="3.6" cy="14.4" r="0.7" fill={teal} />
        {/* Amber accent (lower-right) */}
        <circle cx="18.9" cy="12.6" r="1.05" fill={amber} />
        <circle cx="18.9" cy="12.6" r="0.35" fill={core} />
      </svg>
    </span>
  );
}
