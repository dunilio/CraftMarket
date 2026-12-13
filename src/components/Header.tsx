"use client";

import { useState } from "react";

interface HeaderProps {
  favoritesCount: number;
  basketCount: number;
  onOpenBasket: () => void;
}

export default function Header({
  favoritesCount,
  basketCount,
  onOpenBasket,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { href: "#categories", label: "Categories" },
    { href: "#catalogue", label: "Catalogue" },
    { href: "#maker", label: "Maker Profile" },
    { href: "#benefits", label: "Why CraftMarket" },
    { href: "#favorites", label: "Favorites" },
    { href: "#contacts", label: "Contacts" },
  ];

  return (
    <header className="sticky top-0 z-30 border-b border-[var(--color-border)] bg-[var(--color-surface)]/95 backdrop-blur">
      <div className="mx-auto flex max-w-[75rem] items-center justify-between gap-4 px-5 py-3.5">
        <a
          href="#top"
          className="flex items-center gap-2 text-lg font-bold tracking-tight text-[#2A9D8F] sm:text-xl"
        >
          <span
            aria-hidden="true"
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#2A9D8F] text-base text-white"
          >
            🏺
          </span>
          <span>CraftMarket</span>
        </a>

        {/* Desktop Navigation */}
        <nav aria-label="Primary navigation" className="site-nav hidden lg:flex lg:items-center lg:gap-6">
          <ul className="flex items-center gap-6 text-sm font-medium">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="py-1">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Action Counters & Mobile Toggle */}
        <div className="flex items-center gap-2 sm:gap-3">
          <a
            href="#favorites"
            aria-label={`View saved favorites (${favoritesCount})`}
            className="inline-flex items-center gap-1.5 rounded-full border border-[var(--color-border)] bg-[var(--color-surface-alt)] px-3 py-1.5 text-xs font-semibold text-[var(--color-text)] transition-colors hover:border-[#2A9D8F] sm:text-sm"
          >
            <span aria-hidden="true" className="text-[#F4A261]">
              ♥
            </span>
            <span className="hidden sm:inline">Favorites</span>
            <span className="rounded-full bg-[var(--color-surface)] px-1.5 py-0.5 text-xs font-bold text-[#2A9D8F]">
              {favoritesCount}
            </span>
          </a>

          <button
            type="button"
            onClick={onOpenBasket}
            aria-label={`Open shopping basket (${basketCount} items)`}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#F4A261] px-3.5 py-1.5 text-xs font-bold text-white shadow-xs transition-colors hover:bg-[#e08b45] sm:text-sm"
          >
            <span aria-hidden="true">🛍️</span>
            <span className="hidden sm:inline">Basket</span>
            <span className="rounded-full bg-white/25 px-1.5 py-0.5 text-xs font-bold text-white">
              {basketCount}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav"
            aria-label="Toggle navigation menu"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] text-lg text-[var(--color-text)] lg:hidden"
          >
            {mobileMenuOpen ? "✕" : "☰"}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <nav
          id="mobile-nav"
          aria-label="Mobile navigation"
          className="site-nav border-t border-[var(--color-border)] bg-[var(--color-surface)] px-5 py-3 lg:hidden"
        >
          <ul className="flex flex-col divide-y divide-[var(--color-border)] text-sm font-medium">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="block py-2.5"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
