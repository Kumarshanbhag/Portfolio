// Arcade: a title screen with a score line and "Press start", a level select and a player stats sheet.
import type { Content } from "@/lib/content";
import { HeroName, SecHead, StatList, stats } from "@/components/Hero";
import { Rotator } from "@/components/Motion";
import ProjectList from "./ProjectList";

export default function Home({ c }: { c: Content }) {
  return (
    <>
      <div className="ac-start">
        <p className="ac-score rv"><span>1UP 000{c.projects.length}00</span><span>Stage {new Date().getFullYear()}</span></p>
        <HeroName c={c} />
        <Rotator roles={c.profile.roles} />
        <a className="ac-press rv" href="/projects">Press start</a>
      </div>
      <div className="sec">
        <SecHead title="Select level" href="/projects" more="All levels" />
        <ProjectList projects={c.projects.slice(0, 6)} />
      </div>
      {stats(c).length > 0 && (
        <div className="sec">
          <SecHead title="Player stats" href="/#about" more="Player 1" />
          <div className="ac-sheet rv">
            <StatList c={c} className="ac-stats" />
            {c.profile.headline && <p className="ac-bio">{c.profile.headline}</p>}
          </div>
        </div>
      )}
    </>
  );
}
