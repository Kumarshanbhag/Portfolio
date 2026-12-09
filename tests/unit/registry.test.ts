// Every theme must be complete: three palettes, a title for every section, a home, a project list and valid variants.
import { describe, expect, it, vi } from "vitest";
import { THEMES } from "@/themes/registry";
import site from "@/content/site.json";

// next/font only works inside the Next compiler; the tests only need the class name.
const font = () => ({ variable: "font" });
// vi.mock is hoisted above everything else, so the font names are listed inside its factory.
vi.mock("next/font/google", () => Object.fromEntries(["Abril_Fatface", "Archivo", "Audiowide", "Bangers", "Barlow_Condensed", "Cabin_Sketch", "Caveat", "Chakra_Petch", "Cinzel", "Comic_Neue", "Cormorant_Garamond", "EB_Garamond", "Exo_2", "IBM_Plex_Mono", "IBM_Plex_Sans", "JetBrains_Mono", "Jost", "Lora", "Manrope", "Orbitron", "Outfit", "Patrick_Hand", "Permanent_Marker", "Playfair_Display", "Press_Start_2P", "Public_Sans", "Quicksand", "Rubik", "Saira_Condensed", "Schoolbell", "Tilt_Neon", "Unbounded", "VT323"].map((f) => [f, font])));
vi.mock("next/font/local", () => ({ default: font }));
vi.mock("next/image", () => ({ default: () => null }));

describe("theme registry", () => {
  it("has unique ids and covers every theme switched on in site.json", () => {
    const ids = THEMES.map((t) => t.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const id of site.enabledThemes) expect(ids).toContain(id);
  });

  for (const t of THEMES) {
    it(`${t.id} is complete`, async () => {
      expect(t.palettes).toHaveLength(3);
      const m = await t.load();
      expect(typeof m.Home).toBe("function");
      expect(typeof m.ProjectList).toBe("function");
      for (const k of ["about", "experience", "skills", "contact", "projects"] as const) expect(m.titles[k]).toMatch(/\S/);
      expect(m.titles.kick(2, "About")).toMatch(/\S/);
      for (const v of Object.values(m.sections)) expect([0, 1, 2, 3]).toContain(v);
      expect(["up", "down", "x", "fade", "doors", "page", "fold", "flick"]).toContain(m.transition.kind);
      expect(m.transition.swapAt).toBeLessThan(m.transition.total);
    });
  }
});
