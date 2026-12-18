"use client";

import { useState } from "react";
import styles from "./Contact.module.css";

type Props = {
  embedUrl: string | null;
  address: string;
};

export default function ConsentMap({ embedUrl, address }: Props) {
  const [consent, setConsent] = useState(false);
  const showMap = consent && embedUrl !== null;

  return (
    <section className={styles.map} aria-labelledby="map-title">
      <div className={styles.mapHeader}>
        <h2 id="map-title">Lokalizacja na mapie</h2>

        {showMap && (
          <button
            type="button"
            className={styles.withdraw}
            onClick={() => setConsent(false)}
          >
            Wyłącz mapę · cofnij zgodę
          </button>
        )}
      </div>

      {showMap ? (
        <iframe
          className={styles.iframe}
          title={`Google Maps – ${address}`}
          src={embedUrl}
          loading="eager"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        />
      ) : (
        <div className={styles.mapPlaceholder}>
          <div className={styles.mapPlaceholderContent}>
            <p className={styles.provider}>Google Maps</p>
            <h3>Mapa jest wyłączona</h3>

            {embedUrl ? (
              <>
                <p>
                  Mapa Google jest usługą zewnętrzną. Po jej włączeniu przeglądarka
                  nawiąże połączenie z Google, który może przetwarzać dane o połączeniu,
                  w tym adres IP, oraz zapisywać lub odczytywać pliki cookie.
                </p>
                <p>Wyświetlenie mapy jest dobrowolne. Adres i dane kontaktowe są dostępne bez niej.</p>

                <a
                  className={styles.privacyLink}
                  href="https://policies.google.com/technologies/partner-sites?hl=pl"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Jak Google wykorzystuje dane <span aria-hidden="true">↗</span>
                </a>

                <button
                  type="button"
                  className={styles.consentButton}
                  onClick={() => setConsent(true)}
                >
                  Akceptuję i wyświetlam mapę <span aria-hidden="true">↗</span>
                </button>
              </>
            ) : (
              <p>Osadzenie mapy nie zostało jeszcze skonfigurowane. Skorzystaj z adresu lub zewnętrznego linku do Google Maps.</p>
            )}
          </div>
        </div>
      )}

      <p className={styles.mapNote} aria-live="polite">
        {showMap
          ? "Zgoda jest aktywna. Wyłączenie mapy usuwa osadzoną mapę, ale nie usuwa automatycznie plików cookie zapisanych wcześniej przez Google."
          : "Mapa nie jest ładowana. Zgoda na jej wyświetlenie nie jest zapisywana w plikach cookie ani w pamięci trwałej przeglądarki."}
      </p>
    </section>
  );
}
