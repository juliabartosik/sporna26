"use client";

import { useState } from "react";
import type { CatalogItem } from "./types";
import styles from "./Venue.module.css";

export default function FilterableCatalog({ items }: { items: readonly CatalogItem[] }) {
  const [selected, setSelected] = useState<string | null>(null);
  const categories = Array.from(new Set(items.map((item) => item.category)));
  const visible = selected === null
    ? items
    : items.filter((item) => item.category === selected);

  return (
    <div>
      <div className={styles.filters} role="group" aria-label="Filtruj ofertę według kategorii">
        <button type="button" aria-pressed={selected === null} onClick={() => setSelected(null)}>
          Wszystkie
        </button>
        {categories.map((category) => (
          <button
            key={category}
            type="button"
            aria-pressed={selected === category}
            onClick={() => setSelected(category)}
          >
            {category}
          </button>
        ))}
      </div>
      <p className={styles.results} aria-live="polite">Liczba pozycji: {visible.length}</p>
      <ul className={styles.catalog}>
        {visible.map((item) => (
          <li key={item.id} className={styles.catalogItem}>
            <div className={styles.itemText}>
              <h3>{item.name}</h3>
              <p>{item.description}</p>
            </div>
            <div className={styles.itemMeta}>
              <p className={styles.price}>{item.priceFrom ? "od " : ""}{item.price} zł</p>
              {item.detail && <p>{item.detail}</p>}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
