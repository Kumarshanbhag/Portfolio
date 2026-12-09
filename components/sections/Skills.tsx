"use client";
import type { Content } from "@/lib/content";
import { useLook } from "../LookProvider";
import { Marquee } from "../Motion";
import { BLOCKS } from "./blocks";
import { Head } from "./Head";

/** Skills and services on the single page: what I can help with, then the toolbox, in the theme's layout. */
export function Skills({ c }: { c: Content }) {
  const { mod } = useLook();
  const v = mod.sections.skills;
  const services = c.services.services.filter((s) => s.title);
  const groups = c.services.skills.filter((g) => g.items.length);
  const Block = BLOCKS[(v + 1) % 4];
  return (
    <section className="one-sec" id="skills" data-sec="skills" aria-labelledby="skills-title">
      <Head i={5} name="Skills" title={mod.titles.skills} lead="The tools I use every day, and the kind of work I can take on." id="skills-title" />
      {services.length > 0 && (
        <section aria-labelledby="skills-help">
          <h3 className="block-h rv" id="skills-help">What I can help with</h3>
          <Block items={services} />
        </section>
      )}
      {groups.length > 0 && (
        <section className="block" aria-labelledby="skills-tools">
          <h3 className="block-h rv" id="skills-tools">Toolbox</h3>
          {v === 0 && (
            <div className="skill-groups">
              {groups.map((g, i) => (
                <div key={i} className="skill-group rv">
                  <h4>{g.group}</h4>
                  <ul className="chips">{g.items.map((s, k) => <li key={k}>{s}</li>)}</ul>
                </div>
              ))}
            </div>
          )}
          {v === 1 && (
            <table className="spec rv">
              <tbody>
                {groups.map((g, i) => (
                  <tr key={i}><th scope="row">{g.group}</th><td>{g.items.join(" · ")}</td></tr>
                ))}
              </tbody>
            </table>
          )}
          {v === 2 && (
            <div className="runes">
              {groups.map((g, i) => (
                <div key={i} className="rv">
                  <h4>{g.group}</h4>
                  <ul>{g.items.map((s, k) => <li key={k}>{s}</li>)}</ul>
                </div>
              ))}
            </div>
          )}
          {v === 3 &&
            groups.map((g, i) => (
              <div key={i}>
                <p className="kick rv" style={{ margin: "28px 0 10px" }}>{g.group}</p>
                <Marquee items={g.items} rev={i % 2 === 1} />
                {/* The ticker is decorative, so the same skills are listed for screen readers. */}
                <ul className="sr-only">{g.items.map((s, k) => <li key={k}>{s}</li>)}</ul>
              </div>
            ))}
        </section>
      )}
    </section>
  );
}
