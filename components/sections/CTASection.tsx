import Button from "@/components/ui/Button";

interface CTASectionProps {
  headline: string;
  buttonLabel: string;
  buttonHref: string;
}

export default function CTASection({
  headline,
  buttonLabel,
  buttonHref,
}: CTASectionProps) {
  return (
    <section
      className="py-12 md:py-20 bg-bg-dark text-text-inverse text-center"
      aria-labelledby="cta-heading"
    >
      <div className="max-w-2xl mx-auto px-6">
        <h2 id="cta-heading" className="text-2xl md:text-3xl font-semibold text-text-inverse">
          {headline}
        </h2>
        <div className="mt-6">
          <Button
            href={buttonHref}
            variant="secondary"
            size="lg"
            className="border-text-inverse text-text-inverse hover:bg-text-inverse hover:text-bg-dark"
          >
            {buttonLabel}
          </Button>
        </div>
      </div>
    </section>
  );
}
