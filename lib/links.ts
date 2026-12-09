// Turns the profile's contact fields into safe, labelled links. Empty fields are left out, so nothing shows
// until Kumar adds an address.
import type { Content } from "./content";

export type ContactLink = { label: string; href: string; text: string; copy: string };

const safeUrl = (u: string) => {
  u = u.trim();
  if (/^https?:\/\//i.test(u)) return u;
  if (/^[\w-]+(\.[\w-]+)+(\/.*)?$/i.test(u)) return "https://" + u;
  return "";
};

export function contactLinks(links: Content["profile"]["links"]): ContactLink[] {
  const out: ContactLink[] = [];
  const email = links.email.trim();
  if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) out.push({ label: "Email", href: "mailto:" + email, text: email, copy: email });
  for (const [label, v] of [["LinkedIn", links.linkedin], ["GitHub", links.github], ["Website", links.website], ["Résumé", links.resume]] as const) {
    const u = safeUrl(v);
    if (u) out.push({ label, href: u, text: u.replace(/^https?:\/\/(www\.)?/i, "").replace(/\/$/, ""), copy: u });
  }
  return out;
}
