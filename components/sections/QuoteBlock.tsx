import Container from "@/components/ui/Container";

interface QuoteBlockProps {
  quote: string;
  attribution?: string;
}

export default function QuoteBlock({ quote, attribution }: QuoteBlockProps) {
  return (
    <section
      className="py-12 md:py-20 bg-bg-secondary"
      aria-label="Testimonial"
    >
      <Container>
        <blockquote className="max-w-3xl mx-auto text-center">
          <p className="text-xl md:text-2xl font-medium text-text-primary leading-relaxed">
            &ldquo;{quote}&rdquo;
          </p>
          {attribution && (
            <footer className="mt-4 text-text-secondary">
              — {attribution}
            </footer>
          )}
        </blockquote>
      </Container>
    </section>
  );
}
