// Section, page and pop-up titles in this theme's voice.
import type { Titles } from "../registry";

const pad = (n: number) => String(n).padStart(2, "0");

const titles: Titles = {
  about: "About the author",
  experience: "Seasons in the field",
  skills: "Field skills",
  contact: "Write to me",
  projects: "Specimens",
  kick: (i, n) => `Entry ${pad(i)} — ${n}`,
};

export default titles;
