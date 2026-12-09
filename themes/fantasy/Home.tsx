// Fantasy: a spellbook — an illuminated title page, a prologue, the quest path and wax-seal stats.
import type { Content } from "@/lib/content";
import { Cta, HeroName, SecHead, stats } from "@/components/Hero";
import { Rotator } from "@/components/Motion";
import ProjectList from "./ProjectList";

export default function Home({ c }: { c: Content }) {
  const st = stats(c);
  return (
    <>
      <div className="tome">
        <p className="orn rv" aria-hidden="true">✦ ✦ ✦</p>
        <p className="kick rv">The chronicle of</p>
        <HeroName c={c} />
        <Rotator roles={c.profile.roles} />
        <Cta rv />
      </div>
      {c.profile.headline && (
        <div className="sec prologue">
          <h2 className="sec-title rv">Prologue</h2>
          <p className="illum rv">{c.profile.headline}</p>
          <a className="more rv" href="/#about">Continue reading <b>→</b></a>
        </div>
      )}
      <div className="sec">
        <SecHead title="The quests" href="/projects" more={`All ${c.projects.length} quests`} />
        <ProjectList projects={c.projects.slice(0, 4)} />
      </div>
      {st.length > 0 && (
        <ul className="seals" aria-label="In numbers">
          {st.map((s, i) => <li key={i} className="rv"><b>{s.value}</b><span>{s.label}</span></li>)}
        </ul>
      )}
    </>
  );
}
