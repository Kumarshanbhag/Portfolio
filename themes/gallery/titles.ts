// Section, page and pop-up titles in this theme's voice.
import type { Titles } from "../registry";

const titles: Titles = {
  about: "Artist statement",
  experience: "Exhibition history",
  skills: "Materials",
  contact: "Visitor information",
  projects: "Selected works",
  kick: (i, n) => `Room ${i} — ${n}`,
};

export default titles;
