// Gallery's projects: framed works with museum plaques; on the home page they hang in one row along a wall.
import type { Project } from "@/lib/content";
import { Cover } from "@/components/Cover";

export function Frames({ projects, show, wall }: { projects: Project[]; show?: (p: Project) => boolean; wall?: boolean }) {
  return (
    <div className={`frames${wall ? " wall" : ""}`}>
      {projects.map((p, i) => (
        <a key={p.slug} className="frame rv" href={`/projects/${p.slug}`} hidden={show && !show(p)}>
          {p.image && <div className="frame-in"><Cover p={p} /></div>}
          <div className="plaque">
            <b>{p.title}</b>
            <span>{p.kind}</span>
            <small>{p.tags.join(" · ")}</small>
          </div>
        </a>
      ))}
    </div>
  );
}

export default function ProjectList({ projects, show }: { projects: Project[]; show?: (p: Project) => boolean }) {
  return <Frames projects={projects} show={show} />;
}
