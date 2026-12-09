// The desktop theme: everything here loads only when a visitor is on this theme.
import { IBM_Plex_Sans, VT323 } from "next/font/google";
import type { ThemeModule } from "../registry";
import tokens from "./tokens.module.css";
import styles from "./styles.module.css";
import Home from "./Home";
import ProjectList from "./ProjectList";
import sections from "./sections";
import titles from "./titles";
import transition from "./transition";

const display = VT323({ subsets: ["latin"], weight: "400", variable: "--f-display", preload: false });
const body = IBM_Plex_Sans({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--f-body", preload: false });

const theme: ThemeModule = {
  className: [tokens.theme, styles.theme, display.variable, body.variable].join(" "),
  Home,
  ProjectList,
  sections,
  titles,
  transition,
};

export default theme;
