import Link from "next/link";
import type { Venue } from "@/lib/venues";

export default function VenuePage({ venue }: { venue: Venue }) {
  return (
    <main id="main-content" className="venue-page page-enter">
      <Link href="/" className="back-link">
        <span aria-hidden="true">←</span> Wszystkie przestrzenie
      </Link>
      <section className={`venue-hero theme-${venue.theme}`}>
        <div>
          <h1>{venue.name}</h1>
          <p>{venue.description}</p>
        </div>
        <span className="venue-symbol" aria-hidden="true">↘</span>
      </section>
      <section className="venue-content" aria-labelledby="offer-heading">
        <h2 id="offer-heading">Oferta</h2>
        <div className="venue-sections">
          {venue.sections.map((name) => (
            <section key={name}>
              <h3>{name}</h3>
              <p>Informacje w przygotowaniu.</p>
            </section>
          ))}
        </div>
      </section>
    </main>
  );
}
