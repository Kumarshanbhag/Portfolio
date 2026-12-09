// Desktop: an old computer — project icons down the side and windows for the welcome note, about and stats.
import type { Content } from "@/lib/content";
import { Cta, HeroName, StatList, stats } from "@/components/Hero";
import { Rotator, Scrub } from "@/components/Motion";
import ProjectList, { Win } from "./ProjectList";

export default function Home({ c }: { c: Content }) {
  return (
    <>
      <div className="dk">
        <div className="dk-icons">
          {c.projects.map((p) => (
            <a key={p.slug} className="dk-ic rv" href={`/projects/${p.slug}`}><i aria-hidden="true" /><span>{p.title}</span></a>
          ))}
        </div>
        <div className="dk-wins">
          <Win title="Welcome.txt">
            <HeroName c={c} />
            <Rotator roles={c.profile.roles} />
            <Cta />
          </Win>
          {c.profile.headline && (
            <Win title="About.txt">
              <Scrub text={c.profile.headline} className="dk-p" />
              <a className="more" href="/#about">Open the full file <b>→</b></a>
            </Win>
          )}
          {stats(c).length > 0 && <Win title="Stats"><StatList c={c} className="dk-stats" /></Win>}
        </div>
      </div>
      <div className="sec"><ProjectList projects={c.projects} /></div>
    </>
  );
}
