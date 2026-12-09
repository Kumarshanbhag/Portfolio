"use client";
// /themes: a card per theme with a preview, its palettes and a button to switch to it.
import { NAVS } from "@/themes/registry";
import { useLook } from "./LookProvider";
import { Head, pad } from "./sections/Head";

type Css = React.CSSProperties & Record<`--${string}`, string>;
const NAV_NAME = Object.fromEntries(NAVS);

export function ThemesView() {
  const { look, enabled, setLook, shuffle } = useLook();
  return (
    <>
      <Head i={7} name="Themes" title="Themes" as="h1"
        lead={`This portfolio comes in ${enabled.length} completely different designs. Pick one to restyle the whole site, or let a random one load on your next visit.`} />
      <div className="th-tools rv">
        <button type="button" className="btn primary" onClick={shuffle}>Surprise me <b>→</b></button>
        <span className="th-count">{enabled.length} themes · {enabled.length * 3} colour palettes · 4 navigation styles</span>
      </div>
      <div className="thgrid">
        {enabled.map((t, i) => {
          const p = t.palettes[0];
          const cur = t.id === look.theme;
          return (
            <article key={t.id} className={`thc rv${cur ? " now" : ""}`}>
              <button type="button" className="thc-prev" aria-label={`Switch to the ${t.name} theme`} onClick={() => setLook({ theme: t.id, pal: 0, nav: "auto" })}
                style={{ "--a": p.bg, "--b": p.accent, "--c": p.fg, "--m": p.muted } as Css}>
                <span className="thc-bar" aria-hidden="true"><i /><i /><i /></span>
                <span className="thc-aa" aria-hidden="true">Aa</span>
                <span className="thc-name" aria-hidden="true">{t.name}</span>
                <span className="thc-l" /><span className="thc-l s" /><span className="thc-btn" />
                {cur && <span className="thc-now">Viewing now</span>}
              </button>
              <div className="thc-b">
                <div className="thc-h"><span className="num">{pad(i + 1)}</span><h2>{t.name}</h2></div>
                <p>{t.desc}</p>
                <p className="thc-nav">{NAV_NAME[t.nav]}</p>
                <div className="thc-pals" role="group" aria-label={`${t.name} colours`}>
                  {t.palettes.map((q, k) => (
                    <button key={q.name} type="button" className="thc-pal" title={q.name} aria-label={`${t.name}, ${q.name} colours`}
                      aria-pressed={cur && look.pal === k} style={{ "--a": q.bg, "--b": q.accent } as Css}
                      onClick={() => setLook(cur ? { pal: k } : { theme: t.id, pal: k, nav: "auto" })} />
                  ))}
                </div>
                <div className="thc-act">
                  <button type="button" className="chip-btn" aria-pressed={cur} onClick={() => setLook({ theme: t.id, pal: 0, nav: "auto" })}>
                    {cur ? "Selected" : "Use this theme"}
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </>
  );
}
