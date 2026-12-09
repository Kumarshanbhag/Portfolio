// Blueprint: the overview is a drawing sheet with a dimension line, a specification table and project sheets.
import type { Content } from "@/lib/content";
import { Hero, SecHead, stats } from "@/components/Hero";
import ProjectList from "./ProjectList";

export default function Home({ c }: { c: Content }) {
  const st = stats(c);
  return (
    <div className="sheetframe">
      <Hero c={c} />
      <div className="dimline rv" aria-hidden="true"><span>SCALE 1 : 1</span></div>
      {st.length > 0 && (
        <div className="sec">
          <SecHead title="Specification" />
          <table className="spec rv">
            <tbody>
              {st.map((s, i) => (
                <tr key={i}><th scope="row">{s.label}</th><td>{s.value}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      <div className="sec">
        <SecHead title="Sheets" href="/projects" more={`All ${c.projects.length} sheets`} />
        <ProjectList projects={c.projects.slice(0, 4)} />
      </div>
    </div>
  );
}
