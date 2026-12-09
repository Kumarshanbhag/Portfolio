// Section, page and pop-up titles in this theme's voice.
import type { Titles } from "../registry";

const pad = (n: number) => String(n).padStart(2, "0");

const titles: Titles = {
  about: "Origin story",
  experience: "Previous issues",
  skills: "Powers",
  contact: "Fan mail",
  projects: "On the rack",
  kick: (i, n) => `${pad(i)} — ${n}`,
};

export default titles;
