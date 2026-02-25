interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  id?: string;
}

export default function SectionHeading({ title, subtitle, id }: SectionHeadingProps) {
  return (
    <div className="space-y-2">
      <h2 id={id} className="text-2xl md:text-3xl font-semibold text-text-primary">
        {title}
      </h2>
      {subtitle && (
        <p className="text-lg text-text-secondary max-w-2xl">{subtitle}</p>
      )}
    </div>
  );
}
