export function Mark({ tone = "brand" }: { tone?: "brand" | "light" }) {
  // Dark plate + circuit/node stylized A (AI mark), teal with amber accent nodes.
  const plate = tone === "brand" ? "#0a0c10" : "#efe7d8";
  const teal = tone === "brand" ? "#2dd4bf" : "#0f766e";
  const tealDeep = tone === "brand" ? "#14b8a6" : "#0d9488";
  const tealSoft = tone === "brand" ? "#5eead4" : "#5eead4";
  const glow = tone === "brand" ? "#0f766e" : "#99f6e4";
  const amber = tone === "brand" ? "#ffb547" : "#c2410c";
  const core = tone === "brand" ? "#0a0c10" : "#14211b";

  return (
    <span className="mark" aria-hidden>
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
        <rect x="0.5" y="0.5" width="23" height="23" rx="6" fill={plate} />
        <circle cx="12" cy="12.2" r="7.2" fill={glow} opacity="0.18" />
        <path d="M12 4.6 L6.4 18.1" stroke={teal} strokeWidth="1.55" strokeLinecap="round" />
        <path d="M12 4.6 L17.6 18.1" stroke={teal} strokeWidth="1.55" strokeLinecap="round" />
        <path d="M8.55 13.15 H15.45" stroke={teal} strokeWidth="1.45" strokeLinecap="round" />
        <path d="M8.55 13.15 L6.9 13.15" stroke={tealDeep} strokeWidth="1.15" strokeLinecap="round" />
        <path d="M15.45 13.15 L17.1 13.15" stroke={tealDeep} strokeWidth="1.15" strokeLinecap="round" />
        <path d="M6.9 13.15 L6.9 11.55" stroke={tealDeep} strokeWidth="1.15" strokeLinecap="round" />
        <path d="M17.1 13.15 L17.1 14.75" stroke={tealDeep} strokeWidth="1.15" strokeLinecap="round" />
        <circle cx="12" cy="4.6" r="1.55" fill={amber} />
        <circle cx="12" cy="4.6" r="0.55" fill={core} />
        <circle cx="8.55" cy="13.15" r="1.15" fill={tealSoft} />
        <circle cx="15.45" cy="13.15" r="1.15" fill={tealSoft} />
        <circle cx="6.4" cy="18.1" r="1.05" fill={teal} />
        <circle cx="17.6" cy="18.1" r="1.05" fill={teal} />
        <circle cx="6.9" cy="11.55" r="0.7" fill={amber} />
        <circle cx="17.1" cy="14.75" r="0.7" fill={amber} />
      </svg>
    </span>
  );
}
