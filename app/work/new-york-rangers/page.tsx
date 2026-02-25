import { notFound } from "next/navigation";
import Hero from "@/components/sections/Hero";
import CaseStudyDisclaimer from "@/components/sections/CaseStudyDisclaimer";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import PDFViewerBlock from "@/components/sections/PDFViewerBlock";
import PresentationLink from "@/components/sections/PresentationLink";
import CTASection from "@/components/sections/CTASection";
import { getProjectBySlug } from "@/data/projects";
import type { Metadata } from "next";

const SLUG = "new-york-rangers";

export const metadata: Metadata = {
  title: "New York Rangers | NJG Consulting",
  description:
    "Strategic analysis: fan engagement and brand growth for one of the NHL's most iconic franchises.",
};

export default async function CaseStudyPage() {
  const project = getProjectBySlug(SLUG);

  if (!project) notFound();

  return (
    <>
      <CaseStudyDisclaimer />
      <Hero
        headline={project.summary}
        variant="caseStudy"
        clientName={project.clientName}
        projectTitle={project.projectTitle}
        tags={project.tags}
      />
      <section className="py-12 md:py-16 bg-bg-primary">
        <Container className="space-y-12">
          <div>
            <SectionHeading
              id="overview"
              title="Overview"
              subtitle={`${project.challenge} ${project.approach}`}
            />
          </div>
          {project.presentationUrl && (
            <div>
              <h2 className="text-xl font-semibold text-text-primary mb-2">
                Strategic presentation
              </h2>
              <PresentationLink url={project.presentationUrl} />
            </div>
          )}
          <div>
            <SectionHeading
              id="report"
              title="Full report"
              subtitle="View or download the complete analysis below."
            />
            <div className="mt-6">
              <PDFViewerBlock
                pdfUrl={project.pdfUrl}
                title="Full report"
              />
            </div>
          </div>
          <div>
            <SectionHeading
              id="learnings"
              title="Learnings"
              subtitle={project.learnings}
            />
          </div>
        </Container>
      </section>
      <CTASection
        headline="Interested in similar work?"
        buttonLabel="Get in Touch"
        buttonHref="/contact"
      />
    </>
  );
}
