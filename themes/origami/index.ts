// The origami theme: everything here loads only when a visitor is on this theme.
import { Quicksand } from "next/font/google";
import type { ThemeModule } from "../registry";
import tokens from "./tokens.module.css";
import styles from "./styles.module.css";
import Home from "./Home";
import ProjectList from "./ProjectList";
import sections from "./sections";
import titles from "./titles";
import transition from "./transition";

const display = Quicksand({ subsets: ["latin"], variable: "--f-display", preload: false });

const theme: ThemeModule = {
  className: [tokens.theme, styles.theme, display.variable].join(" "),
  Home,
  ProjectList,
  sections,
  titles,
  transition,
};

export default theme;
