// Section, page and pop-up titles in this theme's voice.
import type { Titles } from "../registry";

const pad = (n: number) => String(n).padStart(2, "0");

const titles: Titles = {
  about: "The artist",
  experience: "Back catalogue",
  skills: "Gear",
  contact: "Call me",
  projects: "Mixtapes",
  kick: (i, n) => `${pad(i)} — ${n}`,
};

export default titles;
