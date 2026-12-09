// Chalkboard: today's lesson with a chalk arrow, lesson cards and a boxed note with stats.
import type { Content } from "@/lib/content";
import { HeroName, SecHead, StatList } from "@/components/Hero";
import { Rotator, Scrub } from "@/components/Motion";
import ProjectList from "./ProjectList";

export default function Home({ c }: { c: Content }) {
  return (
    <>
      <div className="ck-hero">
        <p className="kick rv">Today’s lesson</p>
        <HeroName c={c} />
        <Rotator roles={c.profile.roles} />
        <svg className="ck-arrow rv" viewBox="0 0 120 50" aria-hidden="true">
          <path d="M4 30 C30 6 70 6 104 26 M88 12 L106 27 L84 36" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
      <div className="sec">
        <SecHead title="Lessons" href="/projects" more="All lessons" />
        <ProjectList projects={c.projects.slice(0, 3)} />
      </div>
      <div className="sec ck-box rv">
        {c.profile.headline && <Scrub text={c.profile.headline} />}
        <StatList c={c} className="ck-stats" />
      </div>
    </>
  );
}
