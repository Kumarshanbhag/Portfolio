// Studio: a Swiss poster. Big name, a skills ticker, a typographic project index and oversized numbers.
import type { Content } from "@/lib/content";
import { flatSkills, Hero, SecHead, StatItems, stats } from "@/components/Hero";
import { Marquee } from "@/components/Motion";
import ProjectList from "./ProjectList";

export default function Home({ c }: { c: Content }) {
  return (
    <>
      <Hero c={c} />
      <Marquee items={flatSkills(c)} />
      <div className="sec">
        <SecHead title="Index" href="/projects" more={`All ${c.projects.length} projects`} />
        <ProjectList projects={c.projects} />
      </div>
      {stats(c).length > 0 && (
        <div className="sec">
          <ul className="stats nums" aria-label="In numbers"><StatItems c={c} /></ul>
        </div>
      )}
    </>
  );
}
