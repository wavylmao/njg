"use client";

/**
 * Renders raw HTML embed (e.g. iframe/script) for presentations.
 * Content is self-authored in data/projects.ts — no user input, so XSS risk is minimal.
 */
interface EmbedPresentationBlockProps {
  embedHtml: string;
  title?: string;
}

export default function EmbedPresentationBlock({
  embedHtml,
  title = "Strategic presentation",
}: EmbedPresentationBlockProps) {
  return (
    <div
      className="w-full aspect-video rounded-sm overflow-hidden bg-bg-secondary"
      aria-label={title}
    >
      <div
        className="w-full h-full [&>iframe]:w-full [&>iframe]:h-full [&>iframe]:border-0"
        dangerouslySetInnerHTML={{ __html: embedHtml }}
      />
      <noscript>
        <p className="p-4 text-text-secondary text-sm">
          This presentation requires JavaScript to view.
        </p>
      </noscript>
    </div>
  );
}
