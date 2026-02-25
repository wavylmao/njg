import Hero from "@/components/sections/Hero";
import CaseStudyTeaser from "@/components/sections/CaseStudyTeaser";
import CTASection from "@/components/sections/CTASection";
import { projects } from "@/data/projects";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "NJG Consulting",
  description: "Strategic consulting. Featured work: New York Rangers.",
};

export default function Home() {
  const featuredProject = projects[0];

  return (
    <>
      <Hero
        headline="NJG Consulting"
        subhead="Strategic analysis and consulting."
        cta={{ label: "View our work", href: "/work/new-york-rangers" }}
        variant="home"
      />
      <CaseStudyTeaser project={featuredProject} kicker="Featured" />
      <CTASection
        headline="Get in touch"
        buttonLabel="Contact"
        buttonHref="/contact"
      />
    </>
  );
}
