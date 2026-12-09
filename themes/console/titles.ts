// Section, page and pop-up titles in this theme's voice.
import type { Titles } from "../registry";

const titles: Titles = {
  about: "cat about.md",
  experience: "git log --career",
  skills: "ls skills/",
  contact: "./contact.sh",
  projects: "ls projects/",
  kick: (i, n) => `$ cat ${n.toLowerCase()}.md`,
};

export default titles;
