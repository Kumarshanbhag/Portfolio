// Reads everything in content/ at build time. Pages pass the result to the active theme, so editing a JSON or MDX
// file is the only step needed to change the site's text.
import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { z } from "zod";
import profile from "@/content/profile.json";
import about from "@/content/about.json";
import services from "@/content/services.json";
import experience from "@/content/experience.json";
import site from "@/content/site.json";

// Front matter is checked so a typo in a project file fails the build with a clear message instead of a blank card.
const ProjectMeta = z.object({
  title: z.string().min(1),
  kind: z.string().default(""),
  summary: z.string().default(""),
  tags: z.array(z.string()).default([]),
  role: z.string().default(""),
  year: z.coerce.string().default(""),
  link: z.string().default(""),
  // A real screen from the project's design or app, as a file in public/ (e.g. "/projects/rahasya.png").
  // Without one the project shows no picture. `frame` says how to show it: a phone or a browser window.
  image: z.string().startsWith("/").optional(),
  frame: z.enum(["phone", "browser"]).default("browser"),
  order: z.number().default(999),
});

export type Project = Omit<z.infer<typeof ProjectMeta>, "order"> & { slug: string; highlights: string[] };

const DIR = path.join(process.cwd(), "content/projects");

export function getProjects(): Project[] {
  return fs
    .readdirSync(DIR)
    .filter((f) => f.endsWith(".mdx"))
    .map((file) => {
      const { data, content } = matter(fs.readFileSync(path.join(DIR, file), "utf8"));
      const parsed = ProjectMeta.safeParse(data);
      if (!parsed.success) throw new Error(`content/projects/${file}: ${parsed.error.message}`);
      const { order, ...meta } = parsed.data;
      if (meta.image && !fs.existsSync(path.join(process.cwd(), "public", meta.image)))
        throw new Error(`content/projects/${file}: image ${meta.image} is not in public/`);
      // The body is a bullet list of highlights.
      const highlights = content.split("\n").filter((l) => /^\s*[-*] /.test(l)).map((l) => l.replace(/^\s*[-*] /, "").trim());
      return { order, project: { ...meta, slug: file.replace(/\.mdx$/, ""), highlights } };
    })
    .sort((a, b) => a.order - b.order)
    .map((x) => x.project);
}

export function getContent() {
  return { profile, about, services, experience, site, projects: getProjects() };
}

export type Content = ReturnType<typeof getContent>;

/** The live site's address, used for canonical links, share images, the sitemap and email links. No trailing slash. */
export const SITE_URL = "https://kumar-shanbhag-portfolio.vercel.app";
export const siteUrl = () => SITE_URL;
