// Section, page and pop-up titles in this theme's voice.
import type { Titles } from "../registry";

const pad = (n: number) => String(n).padStart(2, "0");

const titles: Titles = {
  about: "General notes",
  experience: "Revision history",
  skills: "Parts list",
  contact: "Issued by",
  projects: "Sheets",
  kick: (i, n) => `Sheet ${pad(i)} / ${pad(Math.max(i, 6))} — ${n}`,
};

export default titles;
