"use client";
// The heading block above each section and page: a small themed label, the title and an optional lead line.
import { useLook } from "../LookProvider";
import { SplitText } from "../Motion";

export const PAGE_COUNT = 6; // Home, About, Projects, Experience, Skills, Contact

export const pad = (n: number) => String(n).padStart(2, "0");

export function Head({ i, name, title, lead, as = "h2", id }: { i: number; name: string; title: string; lead?: string; as?: "h1" | "h2"; id?: string }) {
  const { mod } = useLook();
  return (
    <header className="page-head">
      <span className="ghost" aria-hidden="true">
        {pad(i)} / {pad(PAGE_COUNT)}
      </span>
      <p className="kick rv">{mod.titles.kick(i, name)}</p>
      <SplitText as={as} className="page-title" text={title} id={id} />
      {lead && <p className="lead rv">{lead}</p>}
    </header>
  );
}
