// The fantasy theme: everything here loads only when a visitor is on this theme.
import { Cinzel, EB_Garamond } from "next/font/google";
import type { ThemeModule } from "../registry";
import tokens from "./tokens.module.css";
import styles from "./styles.module.css";
import Home from "./Home";
import ProjectList from "./ProjectList";
import sections from "./sections";
import titles from "./titles";
import transition from "./transition";

const display = Cinzel({ subsets: ["latin"], variable: "--f-display", preload: false });
const body = EB_Garamond({ subsets: ["latin"], style: ["normal", "italic"], variable: "--f-body", preload: false });

const theme: ThemeModule = {
  className: [tokens.theme, styles.theme, display.variable, body.variable].join(" "),
  Home,
  ProjectList,
  sections,
  titles,
  transition,
};

export default theme;
