// Ocean: a dive — depth markers from the surface down, glass stat bubbles and projects seen through portholes.
import type { Content } from "@/lib/content";
import { Hero, SecHead, StatItems, stats } from "@/components/Hero";
import ProjectList from "./ProjectList";

const Depth = ({ m, n }: { m: string; n: string }) => (
  <div className="depth rv" aria-hidden="true"><b>{m}</b><span>{n}</span></div>
);

export default function Home({ c }: { c: Content }) {
  return (
    <div className="sea">
      <Depth m="0 m" n="Surface" />
      <Hero c={c} />
      {stats(c).length > 0 && (
        <>
          <Depth m="200 m" n="Sunlight zone" />
          <div className="zone">
            <ul className="glass-stats" aria-label="In numbers"><StatItems c={c} /></ul>
          </div>
        </>
      )}
      <Depth m="1,000 m" n="Twilight zone" />
      <div className="zone">
        <SecHead title="Discoveries" href="/projects" more={`All ${c.projects.length}`} />
        <ProjectList projects={c.projects.slice(0, 4)} />
      </div>
    </div>
  );
}
