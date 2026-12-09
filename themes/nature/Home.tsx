// Nature: a field journal — a hand-lettered title page, a lined journal entry and pinned specimens.
import type { Content } from "@/lib/content";
import { HeroName, SecHead, stats } from "@/components/Hero";
import { Rotator } from "@/components/Motion";
import ProjectList from "./ProjectList";

export default function Home({ c }: { c: Content }) {
  const st = stats(c);
  return (
    <>
      <div className="jr-title">
        <p className="kick rv">Field journal — {new Date().getFullYear()}</p>
        <HeroName c={c} />
        <Rotator roles={c.profile.roles} />
        <svg className="sprig rv" viewBox="0 0 160 60" aria-hidden="true">
          <path d="M4 50 C50 44 100 30 156 8" fill="none" stroke="currentColor" strokeWidth="2" />
          <g fill="currentColor">
            <ellipse cx="36" cy="38" rx="14" ry="6" transform="rotate(-40 36 38)" />
            <ellipse cx="62" cy="46" rx="14" ry="6" transform="rotate(20 62 46)" />
            <ellipse cx="84" cy="24" rx="14" ry="6" transform="rotate(-48 84 24)" />
            <ellipse cx="110" cy="32" rx="13" ry="5.5" transform="rotate(14 110 32)" />
            <ellipse cx="132" cy="10" rx="12" ry="5" transform="rotate(-50 132 10)" />
          </g>
        </svg>
      </div>
      <div className="jr-entry rv">
        <p className="jr-date">Entry 01 — About the author</p>
        {c.profile.headline && <p className="jr-p">{c.profile.headline}</p>}
        {st.length > 0 && (
          <ul className="jr-notes">
            {st.map((s, i) => <li key={i}><b>{s.value}</b> {s.label}</li>)}
          </ul>
        )}
        <a className="more" href="/#about">Read the full entry <b>→</b></a>
      </div>
      <div className="sec">
        <SecHead title="Specimens collected" href="/projects" more={`All ${c.projects.length}`} />
        <ProjectList projects={c.projects.slice(0, 4)} />
      </div>
    </>
  );
}
