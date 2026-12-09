import { pageMeta } from "@/lib/meta";
import { ThemesView } from "@/components/ThemesView";

export async function generateMetadata() {
  return pageMeta({ title: "Themes", description: "One portfolio in many completely different designs. Pick a theme and colours, or let a random one load.", path: "/themes" });
}

export default function Page() {
  return <ThemesView />;
}
