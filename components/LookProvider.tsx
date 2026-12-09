"use client";
// Holds the visitor's look and the loaded theme module, and renders the wrapper every theme's CSS hangs off.
// Theme changes run in a transition, so the old theme stays on screen until the new one's chunk has loaded.
import { createContext, startTransition, use, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { enabledThemes, loadTheme, themeOf, type Nav, type ThemeMeta, type ThemeModule } from "@/themes/registry";
import { saveLook, type Look } from "@/lib/theme";

type LookCtx = {
  look: Look;
  meta: ThemeMeta;
  mod: ThemeModule;
  nav: Nav;
  calm: boolean;
  enabled: ThemeMeta[];
  setLook: (patch: Partial<Look>) => void;
  shuffle: () => void;
};

const Ctx = createContext<LookCtx | null>(null);

export function useLook() {
  const c = useContext(Ctx);
  if (!c) throw new Error("useLook needs <LookProvider>");
  return c;
}

// Start fetching this visit's theme while React hydrates with the server's default.
if (typeof window !== "undefined" && window.__look) loadTheme(window.__look.theme);

export function LookProvider({ initial, enabledIds, children }: { initial: Look; enabledIds: string[]; children: React.ReactNode }) {
  const [look, setState] = useState(initial);
  const [ready, setReady] = useState(false);
  const loaded = loadTheme(look.theme);
  const mod = loaded instanceof Promise ? use(loaded) : loaded;
  const meta = themeOf(look.theme);
  const enabled = useMemo(() => enabledThemes(enabledIds), [enabledIds]);
  const nav = look.nav === "auto" ? meta.nav : look.nav;
  const calm = look.motion === "calm";

  useEffect(() => {
    startTransition(() => {
      if (window.__look) setState(window.__look);
      setReady(true);
    });
  }, []);

  // Once the visit's look is on screen, mirror it onto <html>, remember it, and reveal the page.
  useEffect(() => {
    if (!ready) return;
    const h = document.documentElement;
    const p = meta.palettes[look.pal] ?? meta.palettes[0];
    h.dataset.theme = look.theme;
    h.dataset.palette = String(look.pal);
    h.style.background = p.bg;
    h.style.colorScheme = p.scheme;
    window.__look = look;
    saveLook(look);
    const show = () => h.classList.remove("pending");
    Promise.race([document.fonts?.ready, new Promise((r) => setTimeout(r, 1000))]).then(show, show);
  }, [ready, look, meta]);

  const router = useRouter();
  // Picking a theme (switcher, Customize, quick jump, /themes, shuffle) always lands on the home page, where the theme
  // shows best. Palette, nav and motion changes keep the visitor where they are.
  const setLook = useCallback(
    (patch: Partial<Look>) => {
      startTransition(() => setState((l) => ({ ...l, ...patch })));
      if (patch.theme && location.pathname !== "/") router.push("/");
    },
    [router],
  );
  const shuffle = useCallback(() => {
    const others = enabled.filter((t) => t.id !== look.theme);
    const t = others.length ? others[Math.floor(Math.random() * others.length)] : meta;
    setLook({ theme: t.id, pal: Math.floor(Math.random() * 3), nav: "auto" });
  }, [enabled, look.theme, meta, setLook]);

  const value = useMemo(() => ({ look, meta, mod, nav, calm, enabled, setLook, shuffle }), [look, meta, mod, nav, calm, enabled, setLook, shuffle]);
  // `ssr` marks the server-rendered theme until this visit's own look replaces it (see globals.css).
  const cls = ["site", mod.className, `n-${nav}`, calm && "calm", look.cursor && !calm && "cur-on", !ready && "ssr"].filter(Boolean).join(" ");

  return (
    <Ctx value={value}>
      <div className={cls} data-palette={look.pal}>
        {children}
      </div>
    </Ctx>
  );
}
