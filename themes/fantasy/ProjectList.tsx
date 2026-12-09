// Fantasy's projects: quests along a winding dashed path, numbered in Roman numerals.
import type { Project } from "@/lib/content";

const ROMAN = ["", "I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI", "XII", "XIII", "XIV", "XV", "XVI", "XVII", "XVIII", "XIX", "XX"];

export default function ProjectList({ projects, show }: { projects: Project[]; show?: (p: Project) => boolean }) {
  return (
    <ol className="quests">
      {projects.map((p, i) => (
        <li key={p.slug} className="rv" hidden={show && !show(p)}>
          <a href={`/projects/${p.slug}`}>
            <span className="q-n" aria-hidden="true">{ROMAN[i + 1] || i + 1}</span>
            <h3>{p.title}</h3>
            <p className="q-k">{p.kind}</p>
            <p>{p.summary}</p>
            <span className="more">Begin the quest <b>→</b></span>
          </a>
        </li>
      ))}
    </ol>
  );
}
