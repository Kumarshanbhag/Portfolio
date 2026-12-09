// Sci-fi: a ship's console — boot checks, a crew file in a HUD frame, stat readouts and a mission log.
import type { Content } from "@/lib/content";
import { Cta, HeroName, jobLine, SecHead, stats } from "@/components/Hero";
import { Count, Rotator } from "@/components/Motion";
import ProjectList from "./ProjectList";

export default function Home({ c }: { c: Content }) {
  const st = stats(c);
  return (
    <>
      <div className="hud">
        <ul className="boot" aria-hidden="true">
          {["Power", "Navigation", "Comms", "Portfolio core"].map((s) => (
            <li key={s} className="rv">SYS CHECK — {s} <b>OK</b></li>
          ))}
        </ul>
        <div className="hud-frame">
          <p className="kick rv">Crew file — {jobLine(c)}</p>
          <HeroName c={c} />
          <Rotator roles={c.profile.roles} />
          {c.profile.headline && <p className="hero-head rv">{c.profile.headline}</p>}
          <Cta rv />
        </div>
      </div>
      {st.length > 0 && (
        <ul className="readouts" aria-label="Readouts">
          {st.map((s, i) => (
            <li key={i} className="rv">
              <span className="stat-l">{s.label}</span>
              <Count value={s.value} />
              <i className="segs" aria-hidden="true" />
            </li>
          ))}
        </ul>
      )}
      <div className="sec">
        <SecHead title="Mission log" href="/projects" more={`All ${c.projects.length} missions`} />
        <ProjectList projects={c.projects.slice(0, 3)} />
      </div>
    </>
  );
}
