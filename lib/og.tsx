// Shared layout for the 1200×630 share images (site-wide and per project). Neutral colours plus theme swatches.
import { ImageResponse } from "next/og";
import { enabledThemes } from "@/themes/registry";
import site from "@/content/site.json";

export const ogSize = { width: 1200, height: 630 };

export function ogImage({ kicker, title, sub, foot }: { kicker: string; title: string; sub: string; foot: string }) {
  const themes = enabledThemes(site.enabledThemes);
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 72, background: "#0f0f0f", color: "#f4f2ee", fontFamily: "sans-serif" }}>
        <div style={{ display: "flex", fontSize: 28, letterSpacing: 4, textTransform: "uppercase", color: "#a8a49c" }}>{kicker}</div>
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div style={{ display: "flex", fontSize: 104, fontWeight: 800, lineHeight: 1, letterSpacing: -4 }}>{title}</div>
          <div style={{ display: "flex", fontSize: 36, lineHeight: 1.3, color: "#d6d2ca", maxWidth: 980 }}>{sub}</div>
        </div>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", flexShrink: 0, fontSize: 30, fontWeight: 700 }}>{foot}</div>
          {/* Wraps into rows of 12 (40 px swatches, 10 px gaps), so all 24 themes fit beside the caption. */}
          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "flex-end", gap: 10, width: 590 }}>
            {themes.map((t) => (
              <div key={t.id} style={{ width: 40, height: 40, borderRadius: 20, background: t.palettes[0].accent, border: `5px solid ${t.palettes[0].bg}` }} />
            ))}
          </div>
        </div>
      </div>
    ),
    ogSize,
  );
}
