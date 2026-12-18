import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/lib/siteConfig";
import { venues } from "@/lib/venues";
import { contactPageConfig, getGoogleMapsEmbedUrl, venueContacts } from "@/lib/contactPageConfig";
import ConsentMap from "./ConsentMap";
import styles from "./Contact.module.css";

export const metadata: Metadata = {
  title: "Kontakt",
  description: "Adres obiektu, dane kontaktowe poszczególnych lokali i informacje o lokalizacji.",
};

export default function ContactPage() {
  const address = siteConfig.contact.address.length > 0
    ? siteConfig.contact.address
    : contactPageConfig.mapAddress;
  const addressText = address.join(", ");
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(addressText)}`;
  const embedUrl = getGoogleMapsEmbedUrl(contactPageConfig.googleMapsEmbedUrl);

  return (
    <main id="main-content" className={styles.page}>
      <div className={styles.container}>
        <header className={styles.intro}>
          <Link className={styles.back} href="/">
            <span aria-hidden="true">←</span> Wszystkie przestrzenie
          </Link>
          <h1>Kontakt.</h1>
          <p>Znajdź nas lub skontaktuj się bezpośrednio z wybranym lokalem.</p>
        </header>

        <div className={styles.location}>
          <section className={styles.addressPanel} aria-labelledby="address-title">
            <h2 id="address-title">Odwiedź nas</h2>
            <p className={styles.name}>{siteConfig.name}</p>
            <address className={styles.address}>
              {address.map((line, index) => <div key={index}>{line}</div>)}
            </address>
            <a
              className={styles.mapsLink}
              href={mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Otwórz w Google Maps <span aria-hidden="true">↗</span>
            </a>
            <p className={styles.externalNote}>Link otwiera zewnętrzną stronę Google Maps w nowej karcie.</p>
          </section>

          <ConsentMap embedUrl={embedUrl} address={addressText} />
        </div>

        <section className={styles.venues} aria-labelledby="venues-contact-title">
          <div className={styles.sectionHeading}>
            <h2 id="venues-contact-title">Kontakt z lokalami</h2>
            <p>Wybierz przestrzeń i skontaktuj się z nią bezpośrednio.</p>
          </div>

          <div className={styles.venueGrid}>
            {venues.map((venue) => {
              const contact = venueContacts[venue.slug];
              const phone = contact?.phone;
              const isExample = contact?.isExample ?? true;
              return (
                <article className={styles.venueCard} key={venue.slug}>
                  <h3>{venue.name}</h3>
                  <div className={styles.venuePhone}>
                    <span className={styles.phoneLabel}>Telefon</span>
                    {phone && !isExample ? (
                      <a className={styles.phone} href={`tel:${phone.replace(/[^+\d]/g, "")}`}>
                        {phone}
                      </a>
                    ) : phone ? (
                      <>
                        <span className={styles.phone}>{phone}</span>
                        <span className={styles.example}>Numer demonstracyjny</span>
                      </>
                    ) : (
                      <span className={styles.example}>Numer do uzupełnienia</span>
                    )}
                  </div>
                  <Link className={styles.venueLink} href={`/${venue.slug}`}>
                    Zobacz lokal <span aria-hidden="true">↗</span>
                  </Link>
                </article>
              );
            })}
          </div>
        </section>
      </div>
    </main>
  );
}
