const ecosystemLinks = [
  { label: "Josh Holyfield", href: "https://joshholyfield.com", current: true },
  { label: "Iron Forge", href: "https://theironforge.us", current: false },
  { label: "Powerhouse", href: "https://powerhousefitness.us", current: false },
  { label: "Anvil Nutrition", href: "https://anvilnutrition.us", current: false },
];

export function EcosystemBadge() {
  return (
    <div className="border-t border-[var(--color-border-subtle)] pt-8 pb-6 text-center">
      <p className="text-xs italic text-[var(--color-text-muted)] mb-3">
        Part of the Josh Holyfield Ecosystem
      </p>
      <nav className="flex flex-wrap items-center justify-center gap-x-1 gap-y-1 text-xs text-[var(--color-text-muted)]">
        {ecosystemLinks.map((link, i) => (
          <span key={link.label} className="flex items-center gap-1">
            {i > 0 && <span className="mx-1">|</span>}
            {link.current ? (
              <span className="font-bold text-[var(--color-text-secondary)]">{link.label}</span>
            ) : (
              <a
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:underline hover:text-[var(--color-text-secondary)] transition-colors"
              >
                {link.label}
              </a>
            )}
          </span>
        ))}
      </nav>
    </div>
  );
}
