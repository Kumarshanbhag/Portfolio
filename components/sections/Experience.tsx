"use client";
import type { Content } from "@/lib/content";
import { useLook } from "../LookProvider";
import { Head } from "./Head";

type Job = Content["experience"][number];

function Meta({ j }: { j: Job }) {
  return (
    <>
      <span className="tl-period">
        {j.period}
        {j.location && ` · ${j.location}`}
      </span>
      <h3>{j.role}</h3>
      <p className="tl-company">{j.company}</p>
    </>
  );
}

function Points({ j, cls }: { j: Job; cls: string }) {
  if (!j.points.length) return null;
  return <ul className={cls}>{j.points.map((x, i) => <li key={i} className="rv">{x}</li>)}</ul>;
}

/** Experience on the single page: each role with what I did there, in the theme's layout. */
export function Experience({ c }: { c: Content }) {
  const { mod } = useLook();
  const v = mod.sections.experience;
  const jobs = c.experience.filter((j) => j.role || j.company);
  return (
    <section className="one-sec" id="experience" data-sec="experience" aria-labelledby="experience-title">
      <Head i={4} name="Experience" title={mod.titles.experience} lead="Where I have worked and what I did there." id="experience-title" />
      {v === 0 && (
        <ol className="timeline">
          {jobs.map((j, i) => (
            <li key={i} className="tl-item rv">
              <Meta j={j} />
              <Points j={j} cls="points" />
            </li>
          ))}
        </ol>
      )}
      {v === 1 &&
        jobs.map((j, i) => (
          <div key={i} className="xjob">
            <div className="xhead rv"><Meta j={j} /></div>
            <Points j={j} cls="xp" />
          </div>
        ))}
      {v === 2 &&
        jobs.map((j, i) => (
          <div key={i} className="xjob">
            <table className="spec rv">
              <tbody>
                <tr><th scope="row">Role</th><td>{j.role}</td></tr>
                <tr><th scope="row">Company</th><td>{j.company}</td></tr>
                <tr><th scope="row">Period</th><td>{j.period}</td></tr>
              </tbody>
            </table>
            <Points j={j} cls="points" />
          </div>
        ))}
      {v === 3 &&
        jobs.map((j, i) => (
          <div key={i} className="xjob xcard">
            <div className="xhead rv"><Meta j={j} /></div>
            <Points j={j} cls="points" />
          </div>
        ))}
    </section>
  );
}
