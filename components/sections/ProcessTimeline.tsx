import Container from "@/components/ui/Container";

export interface ProcessStep {
  number: number;
  title: string;
  description: string;
}

interface ProcessTimelineProps {
  steps: ProcessStep[];
}

export default function ProcessTimeline({ steps }: ProcessTimelineProps) {
  return (
    <section className="py-12 md:py-20 bg-bg-secondary" aria-labelledby="process-heading">
      <Container>
        <h2 id="process-heading" className="text-2xl md:text-3xl font-semibold text-text-primary mb-12">
          Our Process
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-4">
          {steps.map((step, index) => (
            <div key={step.number} className="relative">
              {index < steps.length - 1 && (
                <div
                  className="hidden lg:block absolute top-8 left-full w-full h-0.5 bg-border -translate-y-1/2"
                  style={{ width: "calc(100% + 1rem)" }}
                  aria-hidden
                />
              )}
              <div className="flex items-start gap-4">
                <span
                  className="flex-shrink-0 w-12 h-12 flex items-center justify-center rounded-sm bg-accent text-text-inverse font-semibold text-lg"
                  aria-hidden
                >
                  {step.number}
                </span>
                <div>
                  <h3 className="text-lg font-semibold text-text-primary">
                    {step.title}
                  </h3>
                  <p className="mt-1 text-text-secondary">{step.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
