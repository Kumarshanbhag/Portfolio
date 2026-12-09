// Space: the standard hero over a star field, projects as planets on a star map and glass telemetry.
import type { Content } from "@/lib/content";
import { Hero, SecHead, StatList, stats } from "@/components/Hero";
import ProjectList from "./ProjectList";

export default function Home({ c }: { c: Content }) {
  return (
    <>
      <Hero c={c} />
      <div className="sec">
        <SecHead title="Star map" href="/projects" more="All worlds" />
        <ProjectList projects={c.projects} />
      </div>
      {stats(c).length > 0 && (
        <div className="sec">
          <SecHead title="Telemetry" />
          <StatList c={c} className="glass-stats" />
        </div>
      )}
    </>
  );
}
