"use client";
import { useEffect, useState } from "react";

/**
 * Hero frame that starts edge-to-edge (no margins) on landing and, after
 * scrolling past 40px, insets with 12–16px margins + rounded card corners —
 * animated via the .hero-frame rules in globals.css (synced with the navbar).
 */
export default function HeroScrollFrame({ children }: { children: React.ReactNode }) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <section className={`hero-frame -mt-[104px] sm:-mt-[128px] ${scrolled ? "is-scrolled" : ""}`}>
      {children}
    </section>
  );
}
