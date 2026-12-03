export function Mark({ tone = "brand" }: { tone?: "brand" | "light" }) {
  // Dark app-icon setup (like the phone tile), with a blue circle + A + orange bar.
  // Not the AI messenger bubble — AnodeH’s own mark.
  const plate = tone === "brand" ? "#0a0c10" : "#efe7d8";
  const blue = tone === "brand" ? "#2563eb" : "#c7b79a";
  const edge = tone === "brand" ? "#5585ef" : "#d9ccb3";
  const letter = tone === "brand" ? "#ffffff" : "#14211b";
  const accent = tone === "brand" ? "#ff6a00" : "#c2410c";

  return (
    <span className="mark" aria-hidden>
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
        <rect x="0.5" y="0.5" width="23" height="23" rx="6" fill={plate} />
        <circle cx="12" cy="12" r="8.1" fill={edge} />
        <circle cx="12" cy="12" r="7.35" fill={blue} />
        <path d="M8.2 16.6 12 6.8l3.8 9.8" stroke={letter} strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M10.1 12.5h3.8" stroke={accent} strokeWidth="2.2" strokeLinecap="round" />
      </svg>
    </span>
  );
}
