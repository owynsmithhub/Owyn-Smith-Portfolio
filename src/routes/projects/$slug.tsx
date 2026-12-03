import { createFileRoute, notFound, Link } from "@tanstack/react-router";
import { useEffect } from "react";
import CaseStudyPage from "@/components/portfolio/CaseStudyPage";
import { caseStudies } from "@/data/caseStudies";
import { useReveal } from "@/hooks/use-reveal";

type Study = { slug: string; title: string; subtitle: string };

export const Route = createFileRoute("/projects/$slug")({
  loader: ({ params }) => {
    const project = (caseStudies as Record<string, Study | undefined>)[params.slug];
    if (!project) throw notFound();
    return { slug: project.slug, title: project.title, subtitle: project.subtitle };
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? [
          { title: `${loaderData.title} Case Study | Owyn Smith` },
          { name: "description", content: loaderData.subtitle },
          { property: "og:title", content: `${loaderData.title} Case Study | Owyn Smith` },
          { property: "og:description", content: loaderData.subtitle },
          { property: "og:type", content: "article" },
          { name: "twitter:card", content: "summary_large_image" },
        ]
      : [{ title: "Case study | Owyn Smith" }, { name: "robots", content: "noindex" }],
  }),
  component: CaseStudyRoute,
  notFoundComponent: () => (
    <main className="section-shell" style={{ padding: "160px 0" }}>
      <h1>Case study not found</h1>
      <Link to="/" hash="projects">Back to selected work</Link>
    </main>
  ),
  errorComponent: () => (
    <main className="section-shell" style={{ padding: "160px 0" }}>
      <h1>This case study didn't load</h1>
      <Link to="/">Go home</Link>
    </main>
  ),
});

function CaseStudyRoute() {
  const { slug } = Route.useLoaderData();
  const project = (caseStudies as Record<string, unknown>)[slug];
  useReveal(slug);
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
  }, [slug]);
  return <CaseStudyPage key={slug} project={project} />;
}
