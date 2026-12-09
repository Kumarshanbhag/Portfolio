import "./globals.css";
import type { Metadata, Viewport } from "next";
import { Analytics } from "@vercel/analytics/next";
import { getContent, siteUrl } from "@/lib/content";
import { contactLinks } from "@/lib/links";
import { prePaintScript, serverLook } from "@/lib/theme";
import { enabledThemes } from "@/themes/registry";
import { LookProvider } from "@/components/LookProvider";
import { Shell } from "@/components/Shell";

export const metadata: Metadata = { metadataBase: new URL(siteUrl()) };
export const viewport: Viewport = { width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const c = getContent();
  const enabled = enabledThemes(c.site.enabledThemes).map((t) => t.id);
  const fixed = c.site.fixedTheme;
  const initial = serverLook(enabled, fixed);
  return (
    // The pre-paint script changes <html> attributes before React hydrates, hence suppressHydrationWarning.
    <html lang="en" data-theme={initial.theme} data-palette="0" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: prePaintScript(enabled, fixed) }} />
      </head>
      <body>
          <LookProvider initial={initial} enabledIds={enabled}>
            <Shell
              name={c.profile.name}
              headline={c.profile.headline}
              links={contactLinks(c.profile.links)}
              projects={c.projects.map((p) => ({ slug: p.slug, title: p.title }))}
            >
              {children}
            </Shell>
          </LookProvider>
        {/* The analytics script is served by Vercel, so it is only added to Vercel builds. */}
        {process.env.VERCEL && <Analytics />}
      </body>
    </html>
  );
}
