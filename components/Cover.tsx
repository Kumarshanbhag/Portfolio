// A project's real screenshot in a browser-window or phone frame. Projects without a screenshot (`image` in their
// front matter) show no picture at all: the card's text stands alone. Decorative only: the card names the project.
import Image from "next/image";
import type { Project } from "@/lib/content";

export function Mock({ p }: { p: Project; i?: number }) {
  if (!p.image) return null;
  const phone = p.frame === "phone";
  return (
    <div className={`mock${phone ? " m-phone" : ""}`} aria-hidden="true">
      {!phone && <div className="mk-top"><i /><i /><i /><span>{p.slug}</span></div>}
      <div className="mk-body"><Image src={p.image} alt="" fill sizes="(max-width: 760px) 90vw, 40vw" /></div>
    </div>
  );
}

/** The cover box with the screenshot inside, or nothing when the project has none. */
export function Cover({ p, className = "" }: { p: Project; i?: number; className?: string }) {
  if (!p.image) return null;
  return (
    <div className={`cover ${className}`.trim()}>
      <Mock p={p} />
    </div>
  );
}
