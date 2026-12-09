// Gallery: an exhibition — an entrance, a wall of framed work to swipe along and an artist statement with plaques.
import type { Content } from "@/lib/content";
import { HeroName, StatList } from "@/components/Hero";
import { Rotator, Scrub } from "@/components/Motion";
import { Frames } from "./ProjectList";

export default function Home({ c }: { c: Content }) {
  return (
    <>
      <div className="entrance">
        <p className="kick rv">Exhibition — {new Date().getFullYear()}</p>
        <HeroName c={c} />
        <Rotator roles={c.profile.roles} />
        <a className="btn rv" href="/projects">Enter the gallery <b>→</b></a>
      </div>
      <div className="sec">
        <p className="room rv">Room 1 — Selected works</p>
        <Frames projects={c.projects} wall />
        <p className="hint rv">Swipe along the wall →</p>
      </div>
      <div className="sec statement">
        <p className="room rv">Room 2 — Artist statement</p>
        {c.profile.headline && <Scrub text={c.profile.headline} />}
        <StatList c={c} className="plaques" />
        <a className="more rv" href="/#about">Read more <b>→</b></a>
      </div>
    </>
  );
}
