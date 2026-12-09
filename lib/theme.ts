// The visitor's current look (theme, palette, nav style, motion) and the script that picks it before first paint.
import type { Nav } from "@/themes/registry";
import { THEMES } from "@/themes/registry";

export type Look = { theme: string; pal: number; nav: Nav | "auto"; motion: "full" | "calm"; cursor: boolean };

declare global {
  interface Window {
    __look?: Look;
  }
}

export const LOOK_KEY = "look";

/** What the server renders: the owner's fixed theme, or the first enabled one. The client swaps in the visit's pick. */
export const serverLook = (enabled: string[], fixed: string | null): Look => ({
  theme: fixed && enabled.includes(fixed) ? fixed : enabled[0],
  pal: 0,
  nav: "auto",
  motion: "full",
  cursor: true,
});

export function saveLook(look: Look) {
  try {
    sessionStorage.setItem(LOOK_KEY, JSON.stringify(look));
  } catch {
    // Private mode or blocked storage: the look still works for this page view.
  }
}

/**
 * Inline <head> script. Picks this visit's theme and palette (kept in sessionStorage, so a reload or a new page keeps
 * it, but the next visit gets a new random one), tags <html> and paints the palette's background before anything
 * renders. The page body stays hidden (.pending) until React has applied that theme; a timeout lifts it regardless.
 */
export function prePaintScript(enabled: string[], fixed: string | null) {
  const bgs = Object.fromEntries(THEMES.filter((t) => enabled.includes(t.id)).map((t) => [t.id, t.palettes.map((p) => [p.bg, p.scheme])]));
  return `(function(){var h=document.documentElement;try{
var E=${JSON.stringify(enabled)},F=${JSON.stringify(fixed)},B=${JSON.stringify(bgs)},s=null;
try{s=JSON.parse(sessionStorage.getItem(${JSON.stringify(LOOK_KEY)}))}catch(e){}
if(!s||E.indexOf(s.theme)<0||!(s.pal>=0&&s.pal<3)){
var calm=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches;
s={theme:F&&E.indexOf(F)>-1?F:E[Math.floor(Math.random()*E.length)],pal:Math.floor(Math.random()*3),nav:"auto",motion:calm?"calm":"full",cursor:true};
try{sessionStorage.setItem(${JSON.stringify(LOOK_KEY)},JSON.stringify(s))}catch(e){}}
window.__look=s;h.setAttribute("data-theme",s.theme);h.setAttribute("data-palette",String(s.pal));
var b=B[s.theme][s.pal];h.style.background=b[0];h.style.colorScheme=b[1];
h.classList.add("js","pending");setTimeout(function(){h.classList.remove("pending")},3000);
}catch(e){h.classList.remove("pending")}})();`;
}
