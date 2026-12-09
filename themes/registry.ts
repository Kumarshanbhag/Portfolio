// Every theme the site knows about. Metadata here is small and always loaded (the pre-paint script, switcher,
// Customize panel and gallery need it); each theme's components, CSS and fonts load through `load()` only when used.
import type { ComponentType } from "react";
import type { Content, Project } from "@/lib/content";

export type Nav = "top" | "side" | "dock" | "menu";
export type Palette = { name: string; scheme: "light" | "dark"; bg: string; fg: string; muted: string; accent: string };

export type Titles = {
  about: string;
  experience: string;
  skills: string;
  contact: string; // the contact pop-up's title
  projects: string; // the /projects page title
  kick: (index: number, name: string) => string; // small label above each section and page title
};

export type Transition = {
  kind: "up" | "down" | "x" | "fade" | "doors" | "page" | "fold" | "flick";
  swapAt: number; // ms into the animation when the new page is shown
  total: number; // ms
  label: boolean; // show the destination's name on the curtain
};

export type Sections = { about: 0 | 1 | 2 | 3; experience: 0 | 1 | 2 | 3; skills: 0 | 1 | 2 | 3 };

export type ThemeModule = {
  className: string; // tokens + overrides + font variables, applied to the site wrapper
  Home: ComponentType<{ c: Content }>;
  ProjectList: ComponentType<{ projects: Project[]; show?: (p: Project) => boolean }>;
  sections: Sections;
  titles: Titles;
  transition: Transition;
};

export type ThemeMeta = {
  id: string;
  name: string;
  desc: string;
  nav: Nav;
  split: "chars" | "words" | "scramble"; // how the big headings animate in
  fx: [mode: 0 | 1 | 2, strength: number]; // WebGL backdrop: 0 blobs, 1 contour lines, 2 dots
  palettes: [Palette, Palette, Palette];
  load: () => Promise<ThemeModule>;
};

const p = (name: string, scheme: Palette["scheme"], bg: string, fg: string, muted: string, accent: string): Palette =>
  ({ name, scheme, bg, fg, muted, accent });

export const THEMES: ThemeMeta[] = [
  { id: "studio", name: "Studio", desc: "Swiss poster, column wipes", nav: "top", split: "chars", fx: [1, 0.16],
    palettes: [p("Paper", "light", "#f4f2ee", "#0f0f0f", "#66635d", "#ff4d1c"), p("Ink", "dark", "#0c0c0c", "#f2efe9", "#8f8b83", "#ff5a1f"), p("Navy", "dark", "#0b1230", "#eef0fa", "#8e96b8", "#ffd84d")],
    load: () => import("./studio").then((m) => m.default) },
  { id: "console", name: "Console", desc: "Terminal, decoding text", nav: "side", split: "scramble", fx: [1, 0.24],
    palettes: [p("Amber", "dark", "#100e0a", "#f1e6cf", "#a8977a", "#ffb000"), p("Phosphor", "dark", "#07100a", "#d6f5dc", "#7fa88a", "#39ff88"), p("Ice", "dark", "#0a0f14", "#dbeafe", "#8aa0b8", "#5ad1ff")],
    load: () => import("./console").then((m) => m.default) },
  { id: "blueprint", name: "Blueprint", desc: "Drafting sheet, crosshair", nav: "side", split: "chars", fx: [1, 0.26],
    palettes: [p("Cyan", "dark", "#0d2e57", "#e8f1ff", "#a3bde0", "#7fd3ff"), p("Vellum", "light", "#eef1f4", "#12305c", "#576e90", "#1f5fd0"), p("Graphite", "dark", "#1a1c1f", "#eceae4", "#9b9a94", "#ff8a3d")],
    load: () => import("./blueprint").then((m) => m.default) },
  { id: "bento", name: "Bento", desc: "Tile grid, springy cards", nav: "top", split: "chars", fx: [0, 0.44],
    palettes: [p("Sand", "light", "#ece7df", "#1d1b18", "#6b655c", "#2b4cff"), p("Night", "dark", "#121316", "#f2f1ee", "#9b9a96", "#c6f35a"), p("Lilac", "light", "#e9e4f7", "#1f1836", "#655c80", "#ff6a3d")],
    load: () => import("./bento").then((m) => m.default) },
  { id: "nature", name: "Nature", desc: "Field journal, drifting leaves", nav: "side", split: "words", fx: [0, 0.16],
    palettes: [p("Moss", "light", "#f1ecdd", "#2c3325", "#646e58", "#4f7a3a"), p("Autumn", "light", "#f3e6d3", "#3b2a1e", "#7a6455", "#c2571a"), p("Night forest", "dark", "#16201a", "#e6ecd9", "#9aa890", "#9ccf6a")],
    load: () => import("./nature").then((m) => m.default) },
  { id: "scifi", name: "Sci-fi", desc: "Ship console, radar sweep", nav: "dock", split: "words", fx: [1, 0.16],
    palettes: [p("Cyan HUD", "dark", "#050a12", "#d7f3ff", "#7f9db0", "#29e0ff"), p("Red alert", "dark", "#0d0707", "#ffe6e0", "#b08f88", "#ff4b3a"), p("Violet", "dark", "#0a0714", "#ece6ff", "#9b93b8", "#b18cff")],
    load: () => import("./scifi").then((m) => m.default) },
  { id: "fantasy", name: "Fantasy", desc: "Spellbook, quest path", nav: "top", split: "words", fx: [0, 0.12],
    palettes: [p("Parchment", "light", "#efe3c8", "#2e2416", "#6f5f45", "#9a6a14"), p("Midnight tome", "dark", "#141021", "#eadfc6", "#a39a86", "#e0b14a"), p("Emerald", "light", "#e6e9d8", "#1f2b1f", "#5d6a58", "#1f6b4a")],
    load: () => import("./fantasy").then((m) => m.default) },
  { id: "ocean", name: "Ocean", desc: "A dive to the sea floor", nav: "side", split: "words", fx: [0, 0.3],
    palettes: [p("Pacific", "dark", "#06283d", "#e6f6fb", "#93b6c6", "#5ee6d0"), p("Abyss", "dark", "#030a14", "#dbe8ff", "#8494b3", "#7aa8ff"), p("Reef", "dark", "#062a2a", "#e9fbf4", "#8fb8ad", "#ff8a5b")],
    load: () => import("./ocean").then((m) => m.default) },
  { id: "gallery", name: "Gallery", desc: "White walls, framed work", nav: "menu", split: "words", fx: [0, 0],
    palettes: [p("White cube", "light", "#f3f2ee", "#161616", "#706e69", "#b3261e"), p("Charcoal", "dark", "#1b1b1d", "#f0ede6", "#99968f", "#d8b56a"), p("Sage wall", "light", "#dfe4dc", "#1c241e", "#5d685e", "#2f5d50")],
    load: () => import("./gallery").then((m) => m.default) },
  { id: "arcade", name: "Arcade", desc: "Press start, level select", nav: "side", split: "words", fx: [2, 0.1],
    palettes: [p("Midnight", "dark", "#0b0b1e", "#ffffff", "#9a9ac8", "#ffd400"), p("Handheld", "light", "#c4cfa1", "#1f2d1a", "#495a3c", "#2f4a2b"), p("Neon", "dark", "#12001f", "#f6e9ff", "#a98fc0", "#00f0ff")],
    load: () => import("./arcade").then((m) => m.default) },
  { id: "news", name: "Newspaper", desc: "Front page and columns", nav: "top", split: "words", fx: [0, 0],
    palettes: [p("Newsprint", "light", "#f2efe6", "#151515", "#5f5c55", "#a11212"), p("Pink sheet", "light", "#fbe9dc", "#1a1410", "#6b5a50", "#0f4c81"), p("Night edition", "dark", "#151515", "#f2efe6", "#a09c92", "#e8c468")],
    load: () => import("./news").then((m) => m.default) },
  { id: "cyber", name: "Cyberpunk", desc: "Neon signs in the rain", nav: "side", split: "words", fx: [1, 0.12],
    palettes: [p("Magenta", "dark", "#07060d", "#f2f0ff", "#8f8aa8", "#ff2bd6"), p("Acid", "dark", "#050807", "#eafff4", "#84a394", "#c6ff3d"), p("Amber rain", "dark", "#0a0806", "#fff3e0", "#a8998a", "#ffab2e")],
    load: () => import("./cyber").then((m) => m.default) },
  { id: "comic", name: "Comic", desc: "Panels and speech bubbles", nav: "top", split: "words", fx: [2, 0.1],
    palettes: [p("Classic", "light", "#fff8e1", "#141414", "#4a4a4a", "#e02424"), p("Pop", "light", "#ffe14d", "#141414", "#3d3510", "#1d4ed8"), p("Noir", "dark", "#161616", "#f5f5f5", "#a3a3a3", "#ffd400")],
    load: () => import("./comic").then((m) => m.default) },
  { id: "vinyl", name: "Vinyl", desc: "Record sleeve and track list", nav: "dock", split: "words", fx: [0, 0.14],
    palettes: [p("Cream", "light", "#efe6d6", "#1b1612", "#6c6055", "#c8441b"), p("Blue note", "dark", "#0f1b2d", "#eef2f7", "#8d9bb0", "#f2b33d"), p("Mono", "dark", "#111111", "#f2f2f2", "#9a9a9a", "#f2f2f2")],
    load: () => import("./vinyl").then((m) => m.default) },
  { id: "space", name: "Space", desc: "Planets on a star map", nav: "dock", split: "words", fx: [0, 0.5],
    palettes: [p("Deep", "dark", "#05060f", "#eef0ff", "#8c90b3", "#7c9cff"), p("Mars", "dark", "#140806", "#ffeee6", "#b3948a", "#ff6a3d"), p("Nebula", "dark", "#0a0714", "#f1eaff", "#9c92b8", "#c38bff")],
    load: () => import("./space").then((m) => m.default) },
  { id: "origami", name: "Origami", desc: "Folded paper that unfolds", nav: "top", split: "words", fx: [0, 0.2],
    palettes: [p("Blush", "light", "#f7ece8", "#2b2420", "#796962", "#e2674a"), p("Sky", "light", "#e8f1f7", "#1c2a36", "#5c6f82", "#2f6fd0"), p("Matcha", "light", "#edf2e4", "#232b1c", "#67715a", "#5c8a2f")],
    load: () => import("./origami").then((m) => m.default) },
  { id: "zen", name: "Zen", desc: "Ink, space and stillness", nav: "side", split: "words", fx: [0, 0],
    palettes: [p("Washi", "light", "#f4f1ea", "#1a1a1a", "#716e66", "#c0392b"), p("Sumi", "dark", "#141414", "#efece4", "#96928a", "#d9534a"), p("Indigo", "light", "#e9edf2", "#14213d", "#5c6b85", "#b83b3b")],
    load: () => import("./zen").then((m) => m.default) },
  { id: "metro", name: "Metro", desc: "Lines and stations", nav: "top", split: "words", fx: [1, 0.07],
    palettes: [p("Day", "light", "#f5f5f2", "#111827", "#5b6474", "#e11d48"), p("Night", "dark", "#0f172a", "#f1f5f9", "#94a3b8", "#facc15"), p("Tile", "light", "#e7efe9", "#12251c", "#58705f", "#0f766e")],
    load: () => import("./metro").then((m) => m.default) },
  { id: "desktop", name: "Desktop", desc: "Old computer with windows", nav: "dock", split: "words", fx: [0, 0],
    palettes: [p("Teal", "light", "#058383", "#000000", "#020202", "#000080"), p("Lavender", "light", "#7b6fb5", "#000000", "#0a0a0a", "#4b2e83"), p("Dark", "dark", "#1e1e2e", "#e6e6e6", "#a0a0a0", "#89b4fa")],
    load: () => import("./desktop").then((m) => m.default) },
  { id: "departure", name: "Departures", desc: "Airport flip board", nav: "top", split: "words", fx: [0, 0],
    palettes: [p("Board", "dark", "#0c0c0c", "#f5f5f5", "#8a8a8a", "#ffcc00"), p("Terminal", "dark", "#06142b", "#eaf2ff", "#8ea3c4", "#ffd24d"), p("Ticket", "light", "#eef0ea", "#16201a", "#5f6b62", "#0b6b4f")],
    load: () => import("./departure").then((m) => m.default) },
  { id: "scrapbook", name: "Scrapbook", desc: "Polaroids and sticky notes", nav: "top", split: "words", fx: [0, 0],
    palettes: [p("Kraft", "light", "#d9c3a0", "#2a211a", "#5f4f40", "#c0392b"), p("Cork", "light", "#c89f6d", "#241a10", "#4a3927", "#1f5fa8"), p("Pastel", "light", "#f3e9f0", "#2a2130", "#6f6278", "#d6457a")],
    load: () => import("./scrapbook").then((m) => m.default) },
  { id: "synth", name: "Synthwave", desc: "Sunset grid and cassettes", nav: "dock", split: "words", fx: [0, 0.3],
    palettes: [p("Sunset", "dark", "#12052b", "#fff0fb", "#b39ac8", "#ff4fa3"), p("Miami", "dark", "#06202b", "#eafcff", "#8fb5bf", "#ff7ac3"), p("Dusk", "dark", "#1b0b12", "#fff1e6", "#c0a08f", "#ff8a3d")],
    load: () => import("./synth").then((m) => m.default) },
  { id: "chalk", name: "Chalkboard", desc: "Hand-drawn lessons", nav: "top", split: "words", fx: [0, 0],
    palettes: [p("Green board", "dark", "#23402f", "#f3f1e7", "#b9c7b8", "#ffe27a"), p("Blackboard", "dark", "#1a1a1a", "#f3f1e7", "#b0aea6", "#8fd3ff"), p("Blue board", "dark", "#1f3350", "#f1f4f8", "#b3bfd0", "#ffd27a")],
    load: () => import("./chalk").then((m) => m.default) },
  { id: "cards", name: "Trading cards", desc: "A collectible deck", nav: "dock", split: "words", fx: [0, 0.4],
    palettes: [p("Holo", "dark", "#0e0f1a", "#f4f4ff", "#9697b5", "#8b7bff"), p("Gold", "dark", "#17130a", "#fff6de", "#b5a680", "#f2c14e"), p("Felt", "dark", "#1f5d3a", "#f5fff8", "#b5d6c2", "#ffd24d")],
    load: () => import("./cards").then((m) => m.default) },
];

export const NAVS: [Nav, string][] = [["top", "Top bar"], ["side", "Side rail"], ["dock", "Floating dock"], ["menu", "Full-screen menu"]];

export const themeOf = (id: string) => THEMES.find((t) => t.id === id) ?? THEMES[0];

/** Themes the owner has switched on in content/site.json, in registry order. */
export function enabledThemes(enabled: string[]): ThemeMeta[] {
  const on = THEMES.filter((t) => enabled.includes(t.id));
  return on.length ? on : THEMES;
}

// Server rendering gets every theme synchronously, so prerendered HTML is complete (readable without JavaScript)
// instead of waiting on a dynamic import. Each is required on first use, so routes that only need the metadata above
// (the share images) never load theme code. `typeof window` is replaced at build time, so browser bundles drop these
// requires and keep loading one theme at a time through `load()`.
/* eslint-disable @typescript-eslint/no-require-imports */
const SERVER: Record<string, () => ThemeModule> | null =
  typeof window === "undefined"
    ? {
        studio: () => require("./studio").default,
        console: () => require("./console").default,
        blueprint: () => require("./blueprint").default,
        bento: () => require("./bento").default,
        nature: () => require("./nature").default,
        scifi: () => require("./scifi").default,
        fantasy: () => require("./fantasy").default,
        ocean: () => require("./ocean").default,
        gallery: () => require("./gallery").default,
        arcade: () => require("./arcade").default,
        news: () => require("./news").default,
        cyber: () => require("./cyber").default,
        comic: () => require("./comic").default,
        vinyl: () => require("./vinyl").default,
        space: () => require("./space").default,
        origami: () => require("./origami").default,
        zen: () => require("./zen").default,
        metro: () => require("./metro").default,
        desktop: () => require("./desktop").default,
        departure: () => require("./departure").default,
        scrapbook: () => require("./scrapbook").default,
        synth: () => require("./synth").default,
        chalk: () => require("./chalk").default,
        cards: () => require("./cards").default,
      }
    : null;
/* eslint-enable @typescript-eslint/no-require-imports */

/** A theme's module: immediately on the server, or a promise (shared by every caller) in the browser. */
const cache = new Map<string, Promise<ThemeModule>>();
export const loadTheme = (id: string): ThemeModule | Promise<ThemeModule> => {
  const sync = SERVER?.[id]?.();
  if (sync) return sync;
  if (!cache.has(id)) cache.set(id, themeOf(id).load());
  return cache.get(id)!;
};
