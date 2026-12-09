// Section, page and pop-up titles in this theme's voice.
import type { Titles } from "../registry";

const pad = (n: number) => String(n).padStart(2, "0");

const titles: Titles = {
  about: "Crew file",
  experience: "Service record",
  skills: "Subsystems",
  contact: "Open a channel",
  projects: "Mission log",
  kick: (i, n) => `Deck ${pad(i)} // ${n}`,
};

export default titles;
