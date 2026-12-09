// Comic: a splash page with a speech bubble, a page of panels ("Meanwhile…", POW stats) and issue covers.
import type { Content } from "@/lib/content";
import { HeroName, jobLine, SecHead, stats } from "@/components/Hero";
import { Rotator, Scrub } from "@/components/Motion";
import ProjectList from "./ProjectList";

export default function Home({ c }: { c: Content }) {
  return (
    <>
      <div className="cm-splash rv">
        <span className="cm-cap">{jobLine(c)}</span>
        <HeroName c={c} />
        <div className="cm-bubble"><Rotator roles={c.profile.roles} /></div>
      </div>
      <div className="cm-page">
        <div className="cm-panel rv">
          <span className="cm-cap">Meanwhile…</span>
          {c.profile.headline && <Scrub text={c.profile.headline} className="cm-p" />}
          <a className="more" href="/#about">Read the origin story <b>→</b></a>
        </div>
        {stats(c).map((s, i) => (
          <div key={i} className="cm-panel cm-pow rv"><b>{s.value}</b><span>{s.label}</span></div>
        ))}
      </div>
      <div className="sec">
        <SecHead title="On the rack" href="/projects" more="All issues" />
        <ProjectList projects={c.projects.slice(0, 4)} />
      </div>
    </>
  );
}
