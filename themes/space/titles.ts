// Section, page and pop-up titles in this theme's voice.
import type { Titles } from "../registry";

const pad = (n: number) => String(n).padStart(2, "0");

const titles: Titles = {
  about: "The pilot",
  experience: "Flight log",
  skills: "Payload",
  contact: "Mission control",
  projects: "Star map",
  kick: (i, n) => `${pad(i)} — ${n}`,
};

export default titles;
