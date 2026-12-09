// WCAG 2.2 AA (4.5:1) for body text in every palette. Reads the real token files, and checks the registry's copy
// of each palette (used by the switcher, gallery and pre-paint script) matches them.
import fs from "node:fs";
import { describe, expect, it } from "vitest";
import { THEMES } from "@/themes/registry";

const lum = (hex: string) => {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
export const contrast = (a: string, b: string) => {
  const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p);
  return (x + 0.05) / (y + 0.05);
};

function palettesFromCss(id: string) {
  const css = fs.readFileSync(`themes/${id}/tokens.module.css`, "utf8");
  return [...css.matchAll(/\.theme\[data-palette="(\d)"\]\{([^}]*)\}/g)].map((m) =>
    Object.fromEntries(m[2].split(";").filter((d) => d.startsWith("--")).map((d) => d.split(":") as [string, string])),
  );
}

describe("palette contrast", () => {
  it("knows its maths", () => {
    expect(contrast("#000000", "#ffffff")).toBeCloseTo(21, 0);
    expect(contrast("#777777", "#ffffff")).toBeCloseTo(4.48, 1);
  });

  for (const t of THEMES) {
    const css = palettesFromCss(t.id);
    it(`${t.id} defines three palettes matching the registry`, () => {
      expect(css).toHaveLength(3);
      t.palettes.forEach((p, i) => {
        for (const k of ["bg", "fg", "muted", "accent"] as const) expect(css[i][`--${k}`], `${p.name} --${k}`).toBe(p[k]);
      });
    });
    t.palettes.forEach((p, i) => {
      it(`${t.id} / ${p.name}: text and muted text reach 4.5:1`, () => {
        expect(contrast(css[i]["--fg"], css[i]["--bg"])).toBeGreaterThanOrEqual(4.5);
        expect(contrast(css[i]["--muted"], css[i]["--bg"])).toBeGreaterThanOrEqual(4.5);
      });
    });
  }
});
