"use client";

import { useEffect, useState, type ReactNode } from "react";

export function SiteBar({ children }: { children: ReactNode }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return <header className={`site-bar${scrolled ? " is-scrolled" : ""}`}>{children}</header>;
}
