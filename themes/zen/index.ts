// The zen theme: everything here loads only when a visitor is on this theme.
import localFont from "next/font/local";
import type { ThemeModule } from "../registry";
import tokens from "./tokens.module.css";
import styles from "./styles.module.css";
import Home from "./Home";
import ProjectList from "./ProjectList";
import sections from "./sections";
import titles from "./titles";
import transition from "./transition";

// Only the Latin slice of Shippori Mincho is bundled. Loaded from Google, this Japanese font brings ~370 @font-face
// rules (about 100 KB of CSS, gzipped) that every page would download.
const display = localFont({
  src: [
    { path: "./fonts/shippori-mincho-latin-400.woff2", weight: "400" },
    { path: "./fonts/shippori-mincho-latin-500.woff2", weight: "500" },
    { path: "./fonts/shippori-mincho-latin-700.woff2", weight: "700" },
  ],
  variable: "--f-display",
  preload: false,
  adjustFontFallback: "Times New Roman",
});

const theme: ThemeModule = {
  className: [tokens.theme, styles.theme, display.variable].join(" "),
  Home,
  ProjectList,
  sections,
  titles,
  transition,
};

export default theme;
