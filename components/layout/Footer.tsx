import Link from "next/link";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Work", href: "/work/new-york-rangers" },
  { label: "Contact", href: "/contact" },
];

const contactEmail = "contact@njgconsulting.com";

export default function Footer() {
  return (
    <footer className="bg-bg-dark text-text-inverse">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          <div>
            <Link
              href="/"
              className="text-lg font-semibold text-text-inverse hover:text-white transition-colors"
            >
              NJG Consulting
            </Link>
            <p className="mt-2 text-sm text-text-inverse/80">
              Strategic consulting for modern challenges.
            </p>
          </div>
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-text-inverse/80">
              Navigation
            </h3>
            <ul className="mt-4 space-y-2">
              {navLinks.map(({ label, href }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="text-sm text-text-inverse hover:text-white transition-colors focus-visible:ring-2 focus-visible:ring-text-inverse focus-visible:ring-offset-2 focus-visible:ring-offset-bg-dark rounded-sm"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-text-inverse/80">
              Connect
            </h3>
            <ul className="mt-4 space-y-2">
              <li>
                <a
                  href={`mailto:${contactEmail}`}
                  className="text-sm text-text-inverse hover:text-white transition-colors focus-visible:ring-2 focus-visible:ring-text-inverse focus-visible:ring-offset-2 focus-visible:ring-offset-bg-dark rounded-sm"
                >
                  {contactEmail}
                </a>
              </li>
              <li>
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-text-inverse hover:text-white transition-colors focus-visible:ring-2 focus-visible:ring-text-inverse focus-visible:ring-offset-2 focus-visible:ring-offset-bg-dark rounded-sm"
                >
                  LinkedIn
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-text-inverse/70">
          <span>© 2026 NJG Consulting. All rights reserved.</span>
          <span>This website and its contents are presented for demonstration purposes.</span>
        </div>
      </div>
    </footer>
  );
}
