import Hero from "@/components/sections/Hero";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact | NJG Consulting",
  description: "Get in touch with NJG Consulting.",
};

const contactEmail = "contact@njgconsulting.com";

export default function Contact() {
  return (
    <>
      <Hero
        headline="Contact"
        subhead="Reach out — we respond within 48 hours."
        variant="page"
      />
      <section className="py-12 md:py-16 bg-bg-primary">
        <Container>
          <div className="max-w-xl space-y-4">
            <p className="text-text-primary">
              <a
                href={`mailto:${contactEmail}`}
                className="text-accent hover:underline focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 rounded-sm"
              >
                {contactEmail}
              </a>
            </p>
            <Button href={`mailto:${contactEmail}`} variant="primary" size="md">
              Send email
            </Button>
          </div>
        </Container>
      </section>
    </>
  );
}
