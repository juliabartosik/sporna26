"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { venues } from "@/lib/venues";

export default function SiteHeader() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="site-header">
      <Link className="wordmark" href="/" onClick={() => setMenuOpen(false)}>
        Sporna26<span>.</span>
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
        <a href="#kontakt" onClick={() => setMenuOpen(false)}>Kontakt</a>
      </nav>
    </header>
  );
}
