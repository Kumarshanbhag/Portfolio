// The gallery theme: everything here loads only when a visitor is on this theme.
import { Cormorant_Garamond, Jost } from "next/font/google";
import type { ThemeModule } from "../registry";
import tokens from "./tokens.module.css";
import styles from "./styles.module.css";
import Home from "./Home";
import ProjectList from "./ProjectList";
import sections from "./sections";
import titles from "./titles";
import transition from "./transition";

const display = Cormorant_Garamond({ subsets: ["latin"], weight: ["400", "500"], style: ["normal", "italic"], variable: "--f-display", preload: false });
const body = Jost({ subsets: ["latin"], variable: "--f-body", preload: false });

const theme: ThemeModule = {
  className: [tokens.theme, styles.theme, display.variable, body.variable].join(" "),
  Home,
  ProjectList,
  sections,
  titles,
  transition,
};

export default theme;
