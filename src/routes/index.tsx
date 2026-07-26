import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Skills } from "@/components/sections/Skills";
import { Quote } from "@/components/sections/Quote";
import { Experience } from "@/components/sections/Experience";
import { Projects } from "@/components/sections/Projects";
import { Education } from "@/components/sections/Education";
import { Contact } from "@/components/sections/Contact";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "Vrund Upadhyay — Product Manager & Engineer" },
      {
        name: "description",
        content:
          "Portfolio of Vrund Upadhyay — engineer-turned-Product Manager based in Ahmedabad. PRDs, user flows, and full-stack delivery across Canovet, Hubbl, and Postik Aahar.",
      },
      { property: "og:title", content: "Vrund Upadhyay — Product Manager & Engineer" },
      {
        property: "og:description",
        content:
          "Engineer-turned-PM shipping software end-to-end. Selected work: Canovet, Hubbl, Postik Aahar.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
});

function Index() {
  return (
    <main className="relative min-h-screen bg-background text-foreground">
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Quote />
      <Experience />
      <Projects />
      <Education />
      <Contact />
      <Footer />
    </main>
  );
}
