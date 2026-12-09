// Trading cards: a fanned hand of three project cards beside the hero, the deck and glass card stats.
import type { Content } from "@/lib/content";
import { Cta, HeroName, jobLine, SecHead, StatList, stats } from "@/components/Hero";
import { Cover } from "@/components/Cover";
import { Rotator } from "@/components/Motion";
import ProjectList from "./ProjectList";

export default function Home({ c }: { c: Content }) {
  const fan = c.projects.filter((p) => p.image).slice(0, 3); // the hand of cards shows only projects with screenshots
  return (
    <>
      <div className="tc-hero">
        <div>
          <p className="kick rv">{jobLine(c)}</p>
          <HeroName c={c} />
          <Rotator roles={c.profile.roles} />
          <Cta rv />
        </div>
        {fan.length > 0 && (
          <div className="tc-fan" aria-hidden="true">
            {fan.map((p, i) => (
              <div key={p.slug} className={`tc tc-f${i}`}><Cover p={p} i={i} /><b>{p.title}</b></div>
            ))}
          </div>
        )}
      </div>
      <div className="sec">
        <SecHead title="The deck" href="/projects" more="All cards" />
        <ProjectList projects={c.projects.slice(0, 4)} />
      </div>
      {stats(c).length > 0 && (
        <div className="sec">
          <SecHead title="Card stats" />
          <StatList c={c} className="glass-stats" />
        </div>
      )}
    </>
  );
}
