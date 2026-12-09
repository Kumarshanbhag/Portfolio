// Section, page and pop-up titles in this theme's voice.
import type { Titles } from "../registry";

const pad = (n: number) => String(n).padStart(2, "0");

const titles: Titles = {
  about: "Identity",
  experience: "Street record",
  skills: "Augments",
  contact: "Ping me",
  projects: "Billboards",
  kick: (i, n) => `${pad(i)} — ${n}`,
};

export default titles;
