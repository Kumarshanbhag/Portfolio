// Section, page and pop-up titles in this theme's voice.
import type { Titles } from "../registry";

const pad = (n: number) => String(n).padStart(2, "0");

const titles: Titles = {
  about: "Player 1",
  experience: "Stage history",
  skills: "Inventory",
  contact: "Insert coin",
  projects: "Select level",
  kick: (i, n) => `${pad(i)} — ${n}`,
};

export default titles;
