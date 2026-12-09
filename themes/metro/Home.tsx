// Metro: a transit map — each project is a coloured line with its stack as stations, plus platform signs.
import type { Content } from "@/lib/content";
import { Cta, HeroName, jobLine, SecHead, StatList, stats } from "@/components/Hero";
import { Rotator } from "@/components/Motion";
import ProjectList from "./ProjectList";

export default function Home({ c }: { c: Content }) {
  return (
    <>
      <div className="mt-hero">
        <p className="kick rv">{jobLine(c)}</p>
        <HeroName c={c} />
        <Rotator roles={c.profile.roles} />
        <Cta rv />
      </div>
      <div className="sec">
        <SecHead title="Lines" href="/projects" more="Full network" />
        <ProjectList projects={c.projects} />
      </div>
      {stats(c).length > 0 && (
        <div className="sec">
          <SecHead title="Platform information" />
          <StatList c={c} className="mt-signs" />
        </div>
      )}
    </>
  );
}
