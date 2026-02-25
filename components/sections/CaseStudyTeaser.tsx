import Link from "next/link";
import Container from "@/components/ui/Container";
import type { Project } from "@/data/projects";

interface CaseStudyTeaserProps {
  project: Project;
  kicker?: string;
}

export default function CaseStudyTeaser({
  project,
  kicker = "Featured Project",
}: CaseStudyTeaserProps) {
  const href = `/work/${project.slug}`;

  return (
    <section className="py-12 md:py-20 bg-bg-secondary" aria-labelledby="case-study-teaser-heading">
      <Container>
        <p className="text-sm font-medium text-text-secondary uppercase tracking-wider">
          {kicker}
        </p>
        <h2 id="case-study-teaser-heading" className="sr-only">
          {project.clientName} — {project.projectTitle}
        </h2>
        <Link
          href={href}
          className="mt-4 block group"
        >
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center bg-white border border-border rounded-sm overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-200">
            <div className="aspect-video lg:aspect-auto lg:min-h-[200px] bg-accent flex items-center justify-center">
              <span className="text-text-inverse font-semibold text-lg">
                {project.clientName}
              </span>
            </div>
            <div className="p-6 lg:p-8">
              <h3 className="text-2xl font-semibold text-text-primary group-hover:text-accent transition-colors">
                {project.clientName}
              </h3>
              <p className="mt-2 text-text-secondary">{project.summary}</p>
              <span className="mt-4 inline-flex items-center text-accent font-medium group-hover:underline">
                Read the Full Case Study →
              </span>
            </div>
          </div>
        </Link>
      </Container>
    </section>
  );
}
