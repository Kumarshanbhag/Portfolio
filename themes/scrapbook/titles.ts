// Section, page and pop-up titles in this theme's voice.
import type { Titles } from "../registry";

const pad = (n: number) => String(n).padStart(2, "0");

const titles: Titles = {
  about: "About me",
  experience: "Where I’ve been",
  skills: "Things I use",
  contact: "Drop a note",
  projects: "Snapshots",
  kick: (i, n) => `${pad(i)} — ${n}`,
};

export default titles;
