// Scrapbook: taped-down polaroids, a sheet of notepaper and sticky-note stats.
import type { Content } from "@/lib/content";
import { HeroName, jobLine, SecHead, StatList } from "@/components/Hero";
import { Rotator, Scrub } from "@/components/Motion";
import ProjectList from "./ProjectList";

export default function Home({ c }: { c: Content }) {
  return (
    <>
      <div className="sb-hero">
        <p className="kick rv">{jobLine(c)}</p>
        <HeroName c={c} />
        <Rotator roles={c.profile.roles} />
      </div>
      <div className="sec">
        <SecHead title="Snapshots" href="/projects" more="Whole album" />
        <ProjectList projects={c.projects.slice(0, 6)} />
      </div>
      <div className="sec sb-desk">
        <div className="sb-paper rv">
          {c.profile.headline && <Scrub text={c.profile.headline} className="sb-p" />}
          <a className="more" href="/#about">More about me <b>→</b></a>
        </div>
        <StatList c={c} className="sb-notes" />
      </div>
    </>
  );
}
