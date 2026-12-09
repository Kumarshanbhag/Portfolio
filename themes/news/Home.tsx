// Newspaper: a front page — dateline, masthead name, deck, the lead story and an "In brief" column.
import type { Content } from "@/lib/content";
import { HeroName, jobLine, SecHead, StatList } from "@/components/Hero";
import { Cover } from "@/components/Cover";
import ProjectList from "./ProjectList";

export default function Home({ c }: { c: Content }) {
  const lead = c.projects[0];
  return (
    <>
      <div className="np-front">
        <div className="np-date rv"><span>Vol. {new Date().getFullYear()}</span><span>{jobLine(c)}</span><span>Portfolio edition</span></div>
        <HeroName c={c} />
        {c.profile.headline && <p className="np-deck rv">{c.profile.headline}</p>}
        <div className="np-cols">
          <div className="np-lead rv">
            {lead && (
              <a href={`/projects/${lead.slug}`}>
                <Cover p={lead} i={0} />
                <h2>{lead.title}</h2>
                <p>{lead.summary}</p>
              </a>
            )}
          </div>
          <aside className="np-side rv">
            <h3>In brief</h3>
            <StatList c={c} className="np-brief" />
          </aside>
        </div>
      </div>
      <div className="sec">
        <SecHead title="More stories" href="/projects" more="All stories" />
        <ProjectList projects={c.projects.slice(1)} />
      </div>
    </>
  );
}
