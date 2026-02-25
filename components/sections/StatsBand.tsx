import Container from "@/components/ui/Container";

export interface StatItem {
  value: string;
  label: string;
}

interface StatsBandProps {
  stats: StatItem[];
}

export default function StatsBand({ stats }: StatsBandProps) {
  return (
    <section
      className="py-12 md:py-16 bg-accent text-text-inverse"
      aria-label="Key metrics"
    >
      <Container>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center md:text-left">
              <p className="text-2xl md:text-3xl font-semibold text-text-inverse">
                {stat.value}
              </p>
              <p className="mt-1 text-sm text-text-inverse/90">{stat.label}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
