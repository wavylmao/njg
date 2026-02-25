import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";

export interface ServiceItem {
  title: string;
  description: string;
  icon?: string;
}

interface ServicesGridProps {
  services: ServiceItem[];
  sectionTitle?: string;
  sectionSubtitle?: string;
}

export default function ServicesGrid({
  services,
  sectionTitle = "What We Do",
  sectionSubtitle,
}: ServicesGridProps) {
  return (
    <section className="py-12 md:py-20 bg-bg-primary" aria-labelledby="services-heading">
      <Container>
        <SectionHeading
          id="services-heading"
          title={sectionTitle}
          subtitle={sectionSubtitle}
        />
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service) => (
            <article
              key={service.title}
              className="bg-white border border-border rounded-sm p-6 shadow-sm hover:shadow-md transition-shadow duration-200"
            >
              <h3 className="text-xl font-semibold text-text-primary">
                {service.title}
              </h3>
              <p className="mt-2 text-text-secondary">{service.description}</p>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
