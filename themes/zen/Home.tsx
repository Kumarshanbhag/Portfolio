// Zen: ink and space — a red sun, vertical section labels and a quiet numbered list of work.
import type { Content } from "@/lib/content";
import { HeroName, jobLine } from "@/components/Hero";
import { Rotator, Scrub } from "@/components/Motion";
import ProjectList from "./ProjectList";

export default function Home({ c }: { c: Content }) {
  return (
    <>
      <div className="zn-hero">
        <p className="kick rv">{jobLine(c)}</p>
        <HeroName c={c} />
        <Rotator roles={c.profile.roles} />
        <i className="zn-sun" aria-hidden="true" />
      </div>
      <div className="sec zn-sec">
        <h2 className="zn-h rv">Work</h2>
        <ProjectList projects={c.projects} />
      </div>
      {c.profile.headline && (
        <div className="sec zn-sec">
          <h2 className="zn-h rv">Profile</h2>
          <div>
            <Scrub text={c.profile.headline} />
            <a className="more rv" href="/#about">Read more <b>→</b></a>
          </div>
        </div>
      )}
    </>
  );
}
