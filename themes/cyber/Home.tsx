// Cyberpunk: a neon-sign hero in the rain, glowing stats and projects on flickering billboards.
import type { Content } from "@/lib/content";
import { Cta, HeroName, jobLine, SecHead, StatList } from "@/components/Hero";
import { Rotator } from "@/components/Motion";
import ProjectList from "./ProjectList";

export default function Home({ c }: { c: Content }) {
  return (
    <>
      <div className="cy-hero">
        <p className="kick rv">{jobLine(c)}</p>
        <HeroName c={c} />
        <Rotator roles={c.profile.roles} />
        <Cta rv />
      </div>
      <StatList c={c} className="cy-stats" />
      <div className="sec">
        <SecHead title="Billboards" href="/projects" more="All signs" />
        <ProjectList projects={c.projects.slice(0, 4)} />
      </div>
    </>
  );
}
