# NJG Consulting Website

Frontend-only marketing website for NJG Consulting. Built with Next.js (App Router) and Tailwind CSS.

## Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Build

```bash
npm run build
npm start
```

## Assets

- **PDF report:** Replace `public/rangers-report.pdf` with your full report.
- **Presentation:** Set `presentationUrl` in `data/projects.ts` to your presentation link (opens in new tab).

This site and its contents are presented for demonstration purposes.

## QA Checklist

Before launch, verify:

- **Responsive:** Test at 375px, 768px, 1024px, 1440px (Chrome DevTools).
- **Navigation:** All nav links work; active state on current page; mobile menu toggles; logo goes home.
- **Embed:** Case study presentation embed loads; fallback text if JS disabled.
- **PDF:** Report loads in iframe on desktop; download link works; on mobile, download fallback works.
- **Accessibility:** Tab through site; focus visible; skip-to-content works; semantic headings.
- **Lighthouse:** Run on Home and Case Study (Performance 90+, Accessibility 95+, Best Practices 95+, SEO 90+).
- **Metadata:** Each page has unique title/description; `noindex` is set in root layout.
- **Disclaimer:** Visible on case study page and in footer.

