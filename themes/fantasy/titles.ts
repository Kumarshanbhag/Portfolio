// Section, page and pop-up titles in this theme's voice.
import type { Titles } from "../registry";

const ROMAN = ["", "I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X"];

const titles: Titles = {
  about: "The tale so far",
  experience: "Deeds of renown",
  skills: "The grimoire",
  contact: "Send a raven",
  projects: "The quests",
  kick: (i, n) => `Chapter ${ROMAN[i]} — ${n}`,
};

export default titles;
