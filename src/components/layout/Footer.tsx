import { Link } from "wouter";
import { Youtube, Instagram } from "lucide-react";
import { EcosystemBadge } from "./EcosystemBadge";

const footerLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/optimize", label: "Optimize" },
  { href: "https://joshholyfield.com/collections/all", label: "Shop", external: true },
];

const socialLinks = [
  { href: "https://youtube.com/@joshholyfield", label: "YouTube", icon: Youtube },
  { href: "https://instagram.com/joshholyfield", label: "Instagram", icon: Instagram },
];

function TikTokIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
      <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1v-3.5a6.37 6.37 0 00-.79-.05A6.34 6.34 0 003.15 15.2a6.34 6.34 0 0010.86 4.48v-7.1a8.16 8.16 0 005.58 2.18v-3.45a4.85 4.85 0 01-1.99-.62z" />
    </svg>
  );
}

export function Footer() {
  return (
    <footer className="bg-[var(--color-bg-surface)] border-t border-[var(--color-border-subtle)]">
      <div className="max-w-6xl mx-auto px-6 py-12">
        <div className="flex flex-col md:flex-row justify-between items-start gap-8">
          <div>
            <p className="text-lg font-bold mb-4" style={{ fontFamily: "var(--font-display)" }}>
              <span className="text-[var(--color-text-primary)]">Josh</span>{" "}
              <span className="gold-gradient-text">Holyfield</span>
            </p>
            <p className="text-sm text-[var(--color-text-muted)] max-w-xs">
              Health optimization coaching built on labs, protocols, and community.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-8">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[var(--color-text-muted)] mb-3">
                Pages
              </p>
              <div className="flex flex-col gap-2">
                {footerLinks.map((link) =>
                  link.external ? (
                    <a
                      key={link.href}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] transition-colors"
                    >
                      {link.label}
                    </a>
                  ) : (
                    <Link
                      key={link.href}
                      href={link.href}
                      className="text-sm text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] transition-colors"
                    >
                      {link.label}
                    </Link>
                  )
                )}
              </div>
            </div>

            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[var(--color-text-muted)] mb-3">
                Social
              </p>
              <div className="flex items-center gap-4">
                {socialLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)] transition-colors"
                    aria-label={link.label}
                  >
                    <link.icon className="h-5 w-5" />
                  </a>
                ))}
                <a
                  href="https://tiktok.com/@joshholyfield"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)] transition-colors"
                  aria-label="TikTok"
                >
                  <TikTokIcon className="h-5 w-5" />
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-[var(--color-border-subtle)] text-center text-xs text-[var(--color-text-muted)]">
          &copy; {new Date().getFullYear()} Josh Holyfield. All rights reserved.
        </div>

        <EcosystemBadge />
      </div>
    </footer>
  );
}
