// Section, page and pop-up titles in this theme's voice.
import type { Titles } from "../registry";

const pad = (n: number) => String(n).padStart(2, "0");

const titles: Titles = {
  about: "Profile",
  experience: "Career",
  skills: "The skills desk",
  contact: "Letters to the editor",
  projects: "Stories",
  kick: (i, n) => `${pad(i)} — ${n}`,
};

export default titles;
