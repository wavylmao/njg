import Hero from "@/components/sections/Hero";
import Container from "@/components/ui/Container";
import CTASection from "@/components/sections/CTASection";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About | NJG Consulting",
  description: "NJG Consulting — strategy-focused consultancy.",
};

export default function About() {
  return (
    <>
      <Hero
        headline="Who we are"
        subhead="Strategy-focused consultancy built on research and clear thinking."
        variant="page"
      />
      <section className="py-12 md:py-16 bg-bg-primary">
        <Container>
          <p className="max-w-2xl text-text-primary text-lg">
            NJG Consulting works with organizations on complex, high-stakes
            decisions. We bring analytical discipline and a focus on results.
          </p>
        </Container>
      </section>
      <CTASection
        headline="Get in touch"
        buttonLabel="Contact"
        buttonHref="/contact"
      />
    </>
  );
}
