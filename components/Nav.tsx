"use client";
// The site navigation. One markup serves all four styles (top bar, side rail, floating dock, full-screen menu);
// the wrapper's n-<style> class and the theme's CSS decide which one shows.
import { useEffect, useLayoutEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { useLook } from "./LookProvider";
import { useScrollSpy } from "./ScrollSpy";
import { pad } from "./sections/Head";

const ITEMS = [
  { id: "home", name: "Home", href: "/#home" },
  { id: "about", name: "About", href: "/#about" },
  { id: "projects", name: "Projects", href: "/projects" },
  { id: "experience", name: "Experience", href: "/#experience" },
  { id: "skills", name: "Skills", href: "/#skills" },
  { id: "contact", name: "Contact", href: "/#contact" },
];

type Props = {
  name: string;
  headline: string;
  menuOpen: boolean;
  setMenu: (open: boolean) => void;
  onJump: () => void;
  onCustomize: () => void;
};

export function Nav({ name, headline, menuOpen, setMenu, onJump, onCustomize }: Props) {
  const path = usePathname();
  const { look, meta } = useLook();
  const active = useScrollSpy(path === "/", path + look.theme);
  const links = useRef<HTMLElement>(null);
  const ind = useRef<HTMLSpanElement>(null);
  const menuBtn = useRef<HTMLButtonElement>(null);
  const initials = name.split(/\s+/).slice(0, 2).map((w) => w[0]?.toUpperCase()).join("");

  const current = (id: string) =>
    id === "projects" && path.startsWith("/projects") ? ("page" as const) : id === active ? ("true" as const) : undefined;

  // Slide the indicator under the current item.
  useLayoutEffect(() => {
    const place = () => {
      const a = links.current?.querySelector<HTMLElement>("a[aria-current]");
      const s = ind.current;
      if (!s) return;
      if (!a || !a.offsetParent) return void (s.style.width = "0px");
      Object.assign(s.style, { left: a.offsetLeft + "px", top: a.offsetTop + "px", width: a.offsetWidth + "px", height: a.offsetHeight + "px" });
    };
    place();
    window.addEventListener("resize", place);
    document.fonts?.ready.then(place);
    return () => window.removeEventListener("resize", place);
  });

  // Escape closes the full-screen menu and returns focus to its button.
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenu(false);
        menuBtn.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [menuOpen, setMenu]);

  const link = (it: (typeof ITEMS)[number], i: number, big?: boolean) => (
    <a key={it.id} href={it.href} aria-current={current(it.id)} style={big ? ({ "--k": i } as React.CSSProperties) : undefined}>
      <em>{pad(i + 1)}</em>
      <span>{it.name}</span>
    </a>
  );

  return (
    <>
      <header className="bar">
        <a className="brand" href="/#home" aria-label={`${name}, home`}>
          <span className="brand-mark">{initials}</span>
          <span className="brand-name">{name}</span>
        </a>
        <nav className="links" aria-label="Main" ref={links}>
          <span className="ind" aria-hidden="true" ref={ind} />
          {ITEMS.map((it, i) => link(it, i))}
        </nav>
        <div className="actions">
          <button type="button" className="ibtn" onClick={onJump} aria-label="Quick jump" aria-haspopup="dialog">
            <svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="7" cy="7" r="4.6" /><path d="M10.6 10.6 14 14" /></svg>
            <span className="lbl">Jump to</span>
            <kbd>Ctrl K</kbd>
          </button>
          {/* Opens Customize, and always shows which theme is on screen (on phones the switcher pill shows the name). */}
          <button type="button" className="ibtn" onClick={onCustomize} aria-haspopup="dialog" aria-label={`Theme: ${meta.name}. Customize the look`}>
            <i className="thm-dot" aria-hidden="true" />
            <span className="lbl">Theme: <b>{meta.name}</b></span>
          </button>
          <button type="button" className="ibtn burger" ref={menuBtn} aria-expanded={menuOpen} aria-controls="omenu" aria-label="Menu" onClick={() => setMenu(!menuOpen)}>
            <i />
            <i />
          </button>
        </div>
      </header>
      <div className={`omenu${menuOpen ? " open" : ""}`} id="omenu" inert={!menuOpen}>
        <nav aria-label="Menu">{ITEMS.map((it, i) => link(it, i, true))}</nav>
        <div className="omenu-foot">
          <a href="/themes">All themes</a>
          <span>{headline}</span>
        </div>
      </div>
    </>
  );
}
