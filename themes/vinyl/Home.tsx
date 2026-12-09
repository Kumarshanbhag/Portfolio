// Vinyl: a record sleeve with the disc sliding out, the track list and liner notes.
import type { Content } from "@/lib/content";
import { HeroName, jobLine, SecHead, StatList } from "@/components/Hero";
import { Rotator, Scrub } from "@/components/Motion";
import ProjectList from "./ProjectList";

export default function Home({ c }: { c: Content }) {
  return (
    <>
      <div className="vn-hero">
        <div className="vn-sleeve rv">
          <p className="kick">{jobLine(c)}</p>
          <div>
            <HeroName c={c} />
            <Rotator roles={c.profile.roles} />
          </div>
        </div>
        <div className="vn-disc" aria-hidden="true"><i /></div>
      </div>
      <div className="sec">
        <SecHead title="Track list" href="/projects" more="Full album" />
        <ProjectList projects={c.projects} />
      </div>
      <div className="sec">
        <SecHead title="Liner notes" href="/#about" more="Read more" />
        {c.profile.headline && <Scrub text={c.profile.headline} />}
        <StatList c={c} className="np-brief vn-st" />
      </div>
    </>
  );
}
