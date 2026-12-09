"use client";
// The fixed pill in the bottom-left corner. Neutral styling on purpose: it looks the same in every theme.
import { useLook } from "./LookProvider";

export function ThemeSwitcher() {
  const { look, meta, enabled, setLook } = useLook();
  const k = Math.max(0, enabled.findIndex((t) => t.id === look.theme));
  const step = (d: number) => setLook({ theme: enabled[(k + d + enabled.length) % enabled.length].id, pal: 0, nav: "auto" });
  return (
    <div className="tsw" role="group" aria-label="Switch theme">
      <button type="button" aria-label="Previous theme" onClick={() => step(-1)}>‹</button>
      <span aria-live="polite">{meta.name} · {k + 1}/{enabled.length}</span>
      <button type="button" aria-label="Next theme" onClick={() => step(1)}>›</button>
      <a className="tsw-all" href="/themes" aria-label="See all themes">All</a>
    </div>
  );
}
