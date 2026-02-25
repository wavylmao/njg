interface PresentationLinkProps {
  url: string;
  label?: string;
}

export default function PresentationLink({
  url,
  label = "View presentation",
}: PresentationLinkProps) {
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center font-medium text-accent hover:underline focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 rounded-sm"
    >
      {label} →
    </a>
  );
}
