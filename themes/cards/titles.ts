// Section, page and pop-up titles in this theme's voice.
import type { Titles } from "../registry";

const pad = (n: number) => String(n).padStart(2, "0");

const titles: Titles = {
  about: "Player profile",
  experience: "Seasons",
  skills: "Abilities",
  contact: "Trade request",
  projects: "The deck",
  kick: (i, n) => `${pad(i)} — ${n}`,
};

export default titles;
