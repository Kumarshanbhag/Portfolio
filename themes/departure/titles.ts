// Section, page and pop-up titles in this theme's voice.
import type { Titles } from "../registry";

const pad = (n: number) => String(n).padStart(2, "0");

const titles: Titles = {
  about: "Passenger",
  experience: "Travel history",
  skills: "Baggage",
  contact: "Check-in desk",
  projects: "Departures",
  kick: (i, n) => `${pad(i)} — ${n}`,
};

export default titles;
