"use client";
// Pieces several themes' home overviews share: the standard hero, the call-to-action pair and the stats row.
import type { Content } from "@/lib/content";
import { Count, Rotator, SplitText } from "./Motion";

/** "Frontend Developer — Turtlemint", from the first job listed. */
export const jobLine = (c: Content) => {
  const j = c.experience.find((x) => x.role || x.company);
  return j ? [j.role, j.company].filter(Boolean).join(" — ") : "Portfolio";
};

export const kicker = (c: Content) => c.profile.availability || `Portfolio — ${new Date().getFullYear()}`;

export const flatSkills = (c: Content) => c.services.skills.flatMap((g) => g.items);

export const stats = (c: Content) => c.profile.stats.filter((s) => s.value);

/** The page's one <h1>: the owner's name. */
export const HeroName = ({ c }: { c: Content }) => <SplitText as="h1" className="hero-name" text={c.profile.name} id="home-title" />;

export function Cta({ rv }: { rv?: boolean }) {
  return (
    <div className={`cta${rv ? " rv" : ""}`}>
      <a className="btn primary" href="/projects">View projects <b>→</b></a>
      <a className="btn" href="/#about">About me</a>
    </div>
  );
}

export function StatItems({ c }: { c: Content }) {
  return (
    <>
      {stats(c).map((s, i) => (
        <li key={i} className="rv">
          <Count value={s.value} />
          <span className="stat-l">{s.label}</span>
        </li>
      ))}
    </>
  );
}

/** Stats as plain value + label pairs, for themes that style <b>/<span> rather than the counting stat tiles. */
export function StatList({ c, className }: { c: Content; className: string }) {
  const st = stats(c);
  if (!st.length) return null;
  return (
    <ul className={className} aria-label="In numbers">
      {st.map((s, i) => (
        <li key={i} className="rv"><b>{s.value}</b><span>{s.label}</span></li>
      ))}
    </ul>
  );
}

export function SecHead({ title, href, more, id }: { title: string; href?: string; more?: string; id?: string }) {
  return (
    <div className="sec-head">
      <h2 className="sec-title rv" id={id}>{title}</h2>
      {href && <a className="more rv" href={href}>{more} <b>→</b></a>}
    </div>
  );
}

/** The standard hero: kicker line, name, rotating phrase, headline and calls to action. */
export function Hero({ c }: { c: Content }) {
  const sub = jobLine(c);
  return (
    <div className="hero">
      <div className="hero-top rv">
        <span className="kick">{kicker(c)}</span>
        {sub && <span className="kick dim">{sub}</span>}
      </div>
      <HeroName c={c} />
      <div className="hero-foot">
        <Rotator roles={c.profile.roles} />
        <div className="hero-side rv">
          {c.profile.headline && <p className="hero-head">{c.profile.headline}</p>}
          <Cta />
        </div>
      </div>
    </div>
  );
}
