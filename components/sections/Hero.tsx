import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";
import Container from "@/components/ui/Container";

type HeroVariant = "home" | "page" | "caseStudy";

interface HeroProps {
  headline: string;
  subhead?: string;
  cta?: { label: string; href: string };
  variant?: HeroVariant;
  tags?: string[];
  clientName?: string;
  projectTitle?: string;
}

export default function Hero({
  headline,
  subhead,
  cta,
  variant = "page",
  tags,
  clientName,
  projectTitle,
}: HeroProps) {
  const isHome = variant === "home";
  const isCaseStudy = variant === "caseStudy";

  return (
    <section
      className={`relative bg-bg-dark text-text-inverse overflow-hidden ${
        isHome ? "min-h-screen flex items-center" : "py-12 md:py-20"
      }`}
      aria-labelledby="hero-heading"
    >
      {isHome && (
        <div
          className="absolute inset-0 bg-gradient-to-b from-bg-dark via-bg-dark to-accent/30"
          aria-hidden
        />
      )}
      <Container className="relative z-10">
        <div
          className={
            isCaseStudy
              ? "space-y-4"
              : isHome
                ? "max-w-3xl space-y-6"
                : "max-w-3xl space-y-4"
          }
        >
          {isCaseStudy && clientName && (
            <p className="text-sm font-medium text-text-inverse/80 uppercase tracking-wider">
              {clientName}
            </p>
          )}
          <h1
            id="hero-heading"
            className={`font-semibold text-text-inverse ${
              isHome
                ? "text-4xl md:text-5xl lg:text-6xl"
                : isCaseStudy
                  ? "text-3xl md:text-4xl"
                  : "text-3xl md:text-4xl"
            }`}
          >
            {isCaseStudy && projectTitle ? projectTitle : headline}
          </h1>
          {(subhead || (isCaseStudy && headline)) && (
            <p className="text-lg md:text-xl text-text-inverse/90 max-w-2xl">
              {isCaseStudy && projectTitle ? headline : subhead}
            </p>
          )}
          {isCaseStudy && tags && tags.length > 0 && (
            <div className="flex flex-wrap gap-2 pt-2">
              {tags.map((tag) => (
                <Badge key={tag} label={tag} variant="dark" />
              ))}
            </div>
          )}
          {cta && !isCaseStudy && (
            <div className="pt-2">
              <Button href={cta.href} variant="primary" size="lg">
                {cta.label}
              </Button>
            </div>
          )}
        </div>
      </Container>
    </section>
  );
}
