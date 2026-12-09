// Origami: folded paper shapes behind the hero, project cards that unfold and a paper sheet with stats.
import type { Content } from "@/lib/content";
import { Cta, HeroName, jobLine, SecHead, StatList } from "@/components/Hero";
import { Rotator, Scrub } from "@/components/Motion";
import ProjectList from "./ProjectList";

export default function Home({ c }: { c: Content }) {
  return (
    <>
      <div className="og-hero">
        <p className="kick rv">{jobLine(c)}</p>
        <HeroName c={c} />
        <Rotator roles={c.profile.roles} />
        <Cta rv />
        <div className="og-shapes" aria-hidden="true"><i /><i /><i /></div>
      </div>
      <div className="sec">
        <SecHead title="Unfolded work" href="/projects" more={`All ${c.projects.length}`} />
        <ProjectList projects={c.projects.slice(0, 3)} />
      </div>
      <div className="sec og-sheet rv">
        {c.profile.headline && <Scrub text={c.profile.headline} />}
        <StatList c={c} className="stats" />
      </div>
    </>
  );
}
