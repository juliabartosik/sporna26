"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { venues } from "@/lib/venues";
import { siteConfig } from "@/lib/siteConfig";

export default function SiteHeader() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="site-header">
      <Link className="wordmark" href="/" onClick={() => setMenuOpen(false)}>
        {siteConfig.name}<span>.</span>
      </Link>
      <button
        type="button"
        className="menu-toggle"
        aria-expanded={menuOpen}
        aria-controls="primary-navigation"
        onClick={() => setMenuOpen((open) => !open)}
      >
        {menuOpen ? "Zamknij" : "Menu"}
      </button>
      <nav
        id="primary-navigation"
        aria-label="Nawigacja główna"
        className={`site-nav ${menuOpen ? "is-open" : ""}`}
      >
        {venues.map((venue) => {
          const href = `/${venue.slug}`;
          const active = pathname === href || pathname.startsWith(`${href}/`);
          return (
            <Link
              key={venue.slug}
              href={href}
              aria-current={active ? "page" : undefined}
              onClick={() => setMenuOpen(false)}
            >
              {venue.name}
            </Link>
          );
        })}
        <Link
          href="/kontakt"
          aria-current={pathname === "/kontakt" ? "page" : undefined}
          onClick={() => setMenuOpen(false)}
        >
          Kontakt
        </Link>
      </nav>
    </header>
  );
}
