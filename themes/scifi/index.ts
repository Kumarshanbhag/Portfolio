// The scifi theme: everything here loads only when a visitor is on this theme.
import { Orbitron, Chakra_Petch } from "next/font/google";
import type { ThemeModule } from "../registry";
import tokens from "./tokens.module.css";
import styles from "./styles.module.css";
import Home from "./Home";
import ProjectList from "./ProjectList";
import sections from "./sections";
import titles from "./titles";
import transition from "./transition";

const display = Orbitron({ subsets: ["latin"], weight: ["500", "700", "900"], variable: "--f-display", preload: false });
const body = Chakra_Petch({ subsets: ["latin"], weight: ["400", "600"], variable: "--f-body", preload: false });

const theme: ThemeModule = {
  className: [tokens.theme, styles.theme, display.variable, body.variable].join(" "),
  Home,
  ProjectList,
  sections,
  titles,
  transition,
};

export default theme;
