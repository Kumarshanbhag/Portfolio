"use client";
// Tracks which single-page section is in the middle band of the viewport, for the nav's current item.
import { useEffect, useState } from "react";

export const SECTIONS = ["home", "about", "experience", "skills"] as const;

export function useScrollSpy(on: boolean, key: string) {
  const [active, setActive] = useState<string>("home");
  useEffect(() => {
    if (!on || !("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(
      (ents) => ents.forEach((en) => en.isIntersecting && setActive((en.target as HTMLElement).dataset.sec!)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    document.querySelectorAll("[data-sec]").forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, [on, key]);
  return on ? active : null;
}
