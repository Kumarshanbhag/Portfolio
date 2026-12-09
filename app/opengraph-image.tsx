import { getContent } from "@/lib/content";
import { ogImage, ogSize } from "@/lib/og";
import { enabledThemes } from "@/themes/registry";

export const alt = "Kumar Shanbhag, frontend developer portfolio";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  const c = getContent();
  const n = enabledThemes(c.site.enabledThemes).length;
  return ogImage({ kicker: "Portfolio", title: c.profile.name, sub: c.profile.headline, foot: `${n} themes, one portfolio` });
}
