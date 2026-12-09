import { getProjects } from "@/lib/content";
import { pageMeta } from "@/lib/meta";
import { ProjectsView } from "@/components/ProjectsView";

export async function generateMetadata() {
  return pageMeta({ title: "Projects", description: "Things I have built, from product UI and design systems to Node.js services.", path: "/projects" });
}

export default function Page() {
  return <ProjectsView projects={getProjects()} />;
}
