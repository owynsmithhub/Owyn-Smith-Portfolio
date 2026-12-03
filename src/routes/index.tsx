import { createFileRoute } from "@tanstack/react-router";
import Hero from "@/components/portfolio/Hero";
import Projects from "@/components/portfolio/Projects";
import About from "@/components/portfolio/About";
import Contact from "@/components/portfolio/Contact";
import { useReveal } from "@/hooks/use-reveal";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Owyn Smith | Informatics + HCI" },
      {
        name: "description",
        content:
          "Owyn Smith is an Informatics and HCI designer-developer creating usable interfaces, prototypes, and front-end experiences.",
      },
      { property: "og:title", content: "Owyn Smith | Informatics + HCI" },
      {
        property: "og:description",
        content: "UX/UI case studies, interaction design, prototyping, and front-end work by Owyn Smith.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  useReveal("home");
  return (
    <main>
      <Hero />
      <Projects />
      <About />
      <Contact />
    </main>
  );
}
