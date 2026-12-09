// Synthwave: a sunset over a moving grid, projects as cassette tapes and glass signal stats.
import type { Content } from "@/lib/content";
import { Cta, HeroName, jobLine, SecHead, StatList, stats } from "@/components/Hero";
import { Rotator } from "@/components/Motion";
import ProjectList from "./ProjectList";

export default function Home({ c }: { c: Content }) {
  return (
    <>
      <div className="sw-hero">
        <p className="kick rv">{jobLine(c)}</p>
        <HeroName c={c} />
        <Rotator roles={c.profile.roles} />
        <Cta rv />
        <i className="sw-sun" aria-hidden="true" />
        <i className="sw-grid" aria-hidden="true" />
      </div>
      <div className="sec">
        <SecHead title="Mixtapes" href="/projects" more="All tapes" />
        <ProjectList projects={c.projects.slice(0, 6)} />
      </div>
      {stats(c).length > 0 && (
        <div className="sec">
          <SecHead title="Signal" />
          <StatList c={c} className="glass-stats" />
        </div>
      )}
    </>
  );
}
