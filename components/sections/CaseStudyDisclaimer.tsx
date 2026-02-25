import Container from "@/components/ui/Container";

export default function CaseStudyDisclaimer() {
  return (
    <div
      className="bg-bg-secondary border-b border-border py-3"
      role="note"
      aria-label="Disclaimer"
    >
      <Container>
        <p className="text-sm text-text-secondary italic">
          This case study was prepared for academic and demonstration purposes.
        </p>
      </Container>
    </div>
  );
}
