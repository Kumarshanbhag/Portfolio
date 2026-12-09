"use client";
// Side panel for changing the look: theme, colours, navigation style, motion and the cursor effect.
import { useSyncExternalStore } from "react";
import { NAVS } from "@/themes/registry";
import { useLook } from "./LookProvider";
import { onBackdrop, useModal } from "./useModal";

const finePointer = () => matchMedia("(pointer: fine)").matches;
export const useFinePointer = () => useSyncExternalStore(() => () => {}, finePointer, () => false);

type Css = React.CSSProperties & Record<`--${string}`, string>;

/** A row of mutually exclusive toggle buttons. */
function Seg<T extends string | boolean>({ cur, opts, pick }: { cur: T; opts: [T, string][]; pick: (v: T) => void }) {
  return (
    <div className="seg">
      {opts.map(([v, l]) => (
        <button key={String(v)} type="button" aria-pressed={v === cur} onClick={() => pick(v)}>
          {l}
        </button>
      ))}
    </div>
  );
}

export function CustomizePanel({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { look, meta, nav, calm, enabled, setLook, shuffle } = useLook();
  const ref = useModal(open, onClose);
  const fine = useFinePointer();
  return (
    <dialog className="drawer" ref={ref} aria-labelledby="dr-t" onClick={onBackdrop}>
      <div className="dr-in">
        <div className="dr-head">
          <h2 id="dr-t">Customize</h2>
          <button type="button" className="ibtn" aria-label="Close" onClick={() => ref.current?.close()}>
            ✕
          </button>
        </div>
        {enabled.length > 1 && (
          <>
            <h3>Theme</h3>
            <div className="dr-grid">
              {enabled.map((t) => {
                const p = t.palettes[0];
                return (
                  <button key={t.id} type="button" className="dr-opt" aria-pressed={t.id === look.theme} style={{ "--a": p.bg, "--b": p.accent, "--c": p.fg } as Css}
                    onClick={() => t.id !== look.theme && setLook({ theme: t.id, pal: 0 })}>
                    <span className="dr-prev" aria-hidden="true">Aa<i /></span>
                    {t.name}
                    {t.id === look.theme && <span className="dr-now">Current</span>}
                  </button>
                );
              })}
            </div>
          </>
        )}
        <h3>Colours</h3>
        <div className="dr-grid">
          {meta.palettes.map((p, i) => (
            <button key={p.name} type="button" className="dr-opt dr-pal" aria-pressed={i === look.pal} onClick={() => setLook({ pal: i })}>
              <span className="sw3" aria-hidden="true" style={{ "--a": p.bg, "--b": p.accent, "--c": p.fg } as Css} />
              {p.name}
            </button>
          ))}
        </div>
        <h3>Navigation</h3>
        <div className="dr-grid" style={{ gridTemplateColumns: "repeat(4,1fr)" }}>
          {NAVS.map(([v, l]) => (
            <button key={v} type="button" className="dr-opt" aria-pressed={v === nav} onClick={() => setLook({ nav: v })}>
              <span className={`ng ng-${v}`} aria-hidden="true" />
              {l}
            </button>
          ))}
        </div>
        <h3>Motion</h3>
        <Seg cur={calm ? "calm" : "full"} opts={[["full", "Full animation"], ["calm", "Calm"]]} pick={(v) => setLook({ motion: v as "full" | "calm" })} />
        {fine && (
          <>
            <h3>Cursor effect</h3>
            <Seg cur={look.cursor} opts={[[true, "On"], [false, "Off"]]} pick={(v) => setLook({ cursor: v as boolean })} />
          </>
        )}
        <button type="button" className="dr-shuffle" onClick={shuffle}>
          Surprise me
        </button>
        <a className="dr-all" href="/themes" onClick={() => ref.current?.close()}>
          See all themes side by side →
        </a>
      </div>
    </dialog>
  );
}
