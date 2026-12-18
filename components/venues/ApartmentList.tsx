"use client";

import { useState } from "react";
import type { Apartment } from "./types";
import styles from "./Venue.module.css";

export default function ApartmentList({ apartments }: { apartments: readonly Apartment[] }) {
  const [guests, setGuests] = useState(0);
  const maxGuests = Math.max(0, ...apartments.map((apartment) => apartment.guests));
  const guestOptions = Array.from({ length: maxGuests }, (_, index) => index + 1);
  const visible = apartments.filter((apartment) => apartment.guests >= guests);

  return (
    <div>
      <div className={styles.apartmentFilter}>
        <label htmlFor="guest-filter">Liczba gości</label>
        <select
          id="guest-filter"
          value={guests}
          onChange={(event) => setGuests(Number(event.target.value))}
        >
          <option value={0}>Dowolna</option>
          {guestOptions.map((option) => (
            <option key={option} value={option}>{option}</option>
          ))}
        </select>
        <p className={styles.results} aria-live="polite">Pasujące apartamenty: {visible.length}</p>
      </div>

      <div className={styles.apartmentGrid}>
        {visible.map((apartment) => (
          <article key={apartment.id} className={styles.apartmentCard}>
            <h3>{apartment.name}</h3>
            <p className={styles.apartmentDescription}>{apartment.description}</p>
            <dl className={styles.facts}>
              <div><dt>Metraż</dt><dd>{apartment.area} m²</dd></div>
              <div><dt>Goście</dt><dd>do {apartment.guests}</dd></div>
              <div><dt>Miejsca do spania</dt><dd>{apartment.beds}</dd></div>
            </dl>
            <div className={styles.features}>
              <h4>Wyposażenie</h4>
              <ul>
                {apartment.features.map((feature) => <li key={feature}>{feature}</li>)}
              </ul>
            </div>
            <div className={styles.apartmentBottom}>
              <p><strong>{apartment.nightlyPrice} zł</strong><span> / noc</span></p>
              <a href="#rezerwacja">Rezerwacja <span aria-hidden="true">↗</span></a>
            </div>
          </article>
        ))}
      </div>
      {visible.length === 0 && (
        <p className={styles.noResults}>Brak apartamentów dla wybranej liczby gości.</p>
      )}
    </div>
  );
}
