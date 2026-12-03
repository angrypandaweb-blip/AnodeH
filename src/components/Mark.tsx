export function Mark({ tone = "brand" }: { tone?: "brand" | "light" }) {
  // CrewLyft-style: solid blue squircle, bold white letter, orange accent bar.
  const plate = tone === "brand" ? "#2563eb" : "#efe7d8";
  const edge = tone === "brand" ? "#5585ef" : "#e5d9c4";
  const letter = tone === "brand" ? "#ffffff" : "#14211b";
  const accent = tone === "brand" ? "#ff6a00" : "#c2410c";

  return (
    <span className="mark" aria-hidden>
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
        <rect x="0.5" y="0.5" width="23" height="23" rx="6" fill={edge} />
        <rect x="1.35" y="1.35" width="21.3" height="21.3" rx="5.2" fill={plate} />
        <path d="M7.2 18.2 12 5.2l4.8 13" stroke={letter} strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M9.7 12.6h4.6" stroke={accent} strokeWidth="2.6" strokeLinecap="round" />
      </svg>
    </span>
  );
}
