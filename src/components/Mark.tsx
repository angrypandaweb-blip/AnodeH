export function Mark({ tone = "brand" }: { tone?: "brand" | "light" }) {
  // Dark phone-tile setup + shield check = fraud protect (not the AI messenger bubble).
  const plate = tone === "brand" ? "#0a0c10" : "#efe7d8";
  const blue = tone === "brand" ? "#2563eb" : "#c7b79a";
  const edge = tone === "brand" ? "#5585ef" : "#d9ccb3";
  const tick = tone === "brand" ? "#ffffff" : "#14211b";
  const accent = tone === "brand" ? "#ff6a00" : "#c2410c";

  return (
    <span className="mark" aria-hidden>
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
        <rect x="0.5" y="0.5" width="23" height="23" rx="6" fill={plate} />
        <circle cx="12" cy="12" r="8.2" fill={tone === "brand" ? "#11151c" : "#e7dfd2"} />
        <path
          d="M12 3.2 18.4 6v5.2c0 4.1-2.9 7.1-6.4 8.4C8.5 18.3 5.6 15.3 5.6 11.2V6L12 3.2Z"
          fill={edge}
        />
        <path
          d="M12 4.1 17.4 6.5v4.7c0 3.6-2.5 6.2-5.4 7.3-2.9-1.1-5.4-3.7-5.4-7.3V6.5L12 4.1Z"
          fill={blue}
        />
        <path d="M8.7 11.7 10.7 13.7" stroke={accent} strokeWidth="2.4" strokeLinecap="round" />
        <path d="M10.7 13.7 15.4 8.8" stroke={tick} strokeWidth="2.4" strokeLinecap="round" />
      </svg>
    </span>
  );
}
