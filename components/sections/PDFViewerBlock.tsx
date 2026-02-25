interface PDFViewerBlockProps {
  pdfUrl: string;
  title?: string;
}

export default function PDFViewerBlock({
  pdfUrl,
  title = "Full report",
}: PDFViewerBlockProps) {
  return (
    <div className="space-y-4" aria-label={title}>
      <iframe
        src={pdfUrl}
        title="NJG Consulting — New York Rangers Full Report"
        className="w-full aspect-[4/3] min-h-[500px] border border-border rounded-sm bg-white"
        aria-label="NJG Consulting — New York Rangers Full Report"
      />
      <p className="text-sm text-text-secondary">
        <a
          href={pdfUrl}
          download
          target="_blank"
          rel="noopener noreferrer"
          className="text-accent hover:underline focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 rounded-sm"
        >
          Download the full report (PDF)
        </a>
      </p>
    </div>
  );
}
