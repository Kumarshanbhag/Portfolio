// Section, page and pop-up titles in this theme's voice.
import type { Titles } from "../registry";

const pad = (n: number) => String(n).padStart(2, "0");

const titles: Titles = {
  about: "About",
  experience: "Folds so far",
  skills: "Paper and tools",
  contact: "Get in touch",
  projects: "Projects",
  kick: (i, n) => `${pad(i)} — ${n}`,
};

export default titles;
