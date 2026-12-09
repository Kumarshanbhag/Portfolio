import { getContent, siteUrl } from "@/lib/content";
import { contactLinks } from "@/lib/links";
import { pageMeta } from "@/lib/meta";
import { HomeView } from "@/components/HomeView";

export async function generateMetadata() {
  const { profile } = getContent();
  return pageMeta({ description: profile.headline, path: "/" });
}

export default function Page() {
  const c = getContent();
  const job = c.experience[0];
  const person = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: c.profile.name,
    jobTitle: job?.role,
    worksFor: job?.company ? { "@type": "Organization", name: job.company } : undefined,
    description: c.profile.headline,
    url: siteUrl(),
    knowsAbout: c.services.skills.flatMap((g) => g.items),
    sameAs: contactLinks(c.profile.links).filter((l) => l.href.startsWith("http")).map((l) => l.href),
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person).replace(/</g, "\\u003c") }} />
      <HomeView c={c} />
    </>
  );
}
