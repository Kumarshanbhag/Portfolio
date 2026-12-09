"use client";
// Ctrl/⌘ K palette: jump to a page, section or project, or change the look, by typing.
import { useMemo, useState } from "react";
import { NAVS } from "@/themes/registry";
import { useLook } from "./LookProvider";
import { onBackdrop, useModal } from "./useModal";

type Item = { label: string; hint: string; run: () => void };

type Props = { open: boolean; onClose: () => void; projects: { slug: string; title: string }[]; go: (href: string) => void };

export function QuickJump({ open, onClose, projects, go }: Props) {
  const ref = useModal(open, onClose);
  return (
    <dialog className="cmdk" ref={ref} aria-label="Quick jump" onClick={onBackdrop}>
      {open && <Palette projects={projects} go={go} close={() => ref.current?.close()} />}
    </dialog>
  );
}

function Palette({ projects, go, close }: { projects: Props["projects"]; go: Props["go"]; close: () => void }) {
  const { look, meta, enabled, calm, setLook, shuffle } = useLook();
  const [q, setQ] = useState("");
  const [sel, setSel] = useState(0);
  const all = useMemo<Item[]>(() => {
    const page = (label: string, href: string): Item => ({ label, hint: "Page", run: () => go(href) });
    return [
      page("Home", "/#home"), page("About", "/#about"), page("Projects", "/projects"), page("Experience", "/#experience"),
      page("Skills", "/#skills"), page("Contact", "/#contact"),
      ...projects.map((p) => ({ label: p.title, hint: "Project", run: () => go(`/projects/${p.slug}`) })),
      ...enabled.map((t) => ({ label: `${t.name} theme`, hint: t.id === meta.id ? "Current theme" : "Theme", run: () => setLook({ theme: t.id, pal: 0 }) })),
      ...meta.palettes.map((p, i) => ({ label: `${p.name} colours`, hint: i === look.pal ? "Current colours" : "Colours", run: () => setLook({ pal: i }) })),
      ...NAVS.map(([v, l]) => ({ label: l, hint: "Navigation", run: () => setLook({ nav: v }) })),
      page("Browse all themes", "/themes"),
      { label: "Shuffle everything", hint: "Action", run: shuffle },
      { label: calm ? "Turn animation on" : "Turn animation down", hint: "Action", run: () => setLook({ motion: calm ? "full" : "calm" }) },
    ];
  }, [projects, enabled, meta, look.pal, calm, go, setLook, shuffle]);
  const items = all.filter((x) => !q || `${x.label} ${x.hint}`.toLowerCase().includes(q.trim().toLowerCase()));
  const cur = Math.min(sel, Math.max(0, items.length - 1));
  const run = (i: number) => {
    const x = items[i];
    close();
    x?.run();
  };
  const onKey = (e: React.KeyboardEvent) => {
    const n = Math.max(1, items.length);
    if (e.key === "ArrowDown") setSel((cur + 1) % n);
    else if (e.key === "ArrowUp") setSel((cur - 1 + n) % n);
    else if (e.key === "Enter") run(cur);
    else return;
    e.preventDefault();
  };
  return (
    <div className="cmdk-box">
      <input data-autofocus type="text" autoComplete="off" placeholder="Jump to a page, project, theme or colour…" aria-label="Search"
        role="combobox" aria-expanded="true" aria-controls="cmdk-list" aria-activedescendant={items.length ? `cmdk-${cur}` : undefined}
        value={q} onChange={(e) => (setQ(e.target.value), setSel(0))} onKeyDown={onKey} />
      <ul id="cmdk-list" role="listbox" aria-label="Results">
        {items.length ? (
          items.map((x, i) => (
            <li key={x.hint + x.label} id={`cmdk-${i}`} role="option" aria-selected={i === cur} onClick={() => run(i)}
              ref={i === cur ? (el) => el?.scrollIntoView({ block: "nearest" }) : undefined}>
              <span>{x.label}</span>
              <small>{x.hint}</small>
            </li>
          ))
        ) : (
          <li className="cmdk-empty" role="presentation">Nothing matches. Try a page, a project or a theme name.</li>
        )}
      </ul>
    </div>
  );
}
