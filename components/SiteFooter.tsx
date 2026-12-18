import Link from "next/link";
import { cacheLife } from "next/cache";
import { venues } from "@/lib/venues";
import { siteConfig } from "@/lib/siteConfig";
import styles from "./SiteFooter.module.css";

const venueColors = {
  restaurant: styles.restaurant,
  spa: styles.spa,
  medical: styles.medical,
  medic: styles.medical,
  apartments: styles.apartments,
};

export default async function SiteFooter() {
  const year = await getCurrentYear();
  const { name, contact, legalLinks } = siteConfig;
  const hasContact = Boolean(
    contact.address.length || contact.phone || contact.email || contact.directionsUrl
  );

  return (
    <footer id="kontakt" className={styles.footer}>
      <div className={styles.main}>
        <div className={styles.brand}>
          <Link className={styles.logo} href="/" aria-label={`${name} – strona główna`}>
            {name}<span aria-hidden="true">.</span>
          </Link>
          <p>Jedno miejsce.<br />Cztery przestrzenie.</p>
        </div>

        <nav className={styles.navigation} aria-labelledby="footer-navigation">
          <h2 id="footer-navigation">Nasze przestrzenie</h2>
          <ul>
            {venues.map((venue) => (
              <li key={venue.slug}>
                <Link href={`/${venue.slug}`} className={styles.venueLink}>
                  <span
                    aria-hidden="true"
                    className={`${styles.marker} ${venueColors[venue.theme]}`}
                  />
                  {venue.name}
                  <span className={styles.arrow} aria-hidden="true">↗</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <section className={styles.contact} aria-labelledby="footer-contact">
          <h2 id="footer-contact">
            <Link href="/kontakt" className={styles.contact}>
              Kontakt <span aria-hidden="true">↗</span>
            </Link></h2>

          {hasContact ? (
            <address className={styles.address}>
              {contact.address.length > 0 && (
                <div>
                  {contact.address.map((line, index) => (
                    <div key={index}>{line}</div>
                  ))}
                </div>
              )}

              {contact.phone && (
                <a href={`tel:${contact.phone.replace(/[^+\d]/g, "")}`}>
                  {contact.phone}
                </a>
              )}

              {contact.email && (
                <a href={`mailto:${contact.email}`}>{contact.email}</a>
              )}
              {contact.directionsUrl && (
                <a href={contact.directionsUrl}>
                  Jak dojechać <span aria-hidden="true">↗</span>
                </a>
              )}
            </address>
          ) : (
            <p className={styles.pending}>Dane kontaktowe wkrótce.</p>
          )}
        </section>
      </div>

      <div className={styles.bottom}>
        <Link
          href="/admin/login"
          className={styles.adminLink}
        >
          Panel administracyjny
        </Link>

        <div className={styles.bottomCenter}>
          <p>© {year} {name}</p>

          {legalLinks.length > 0 && (
            <nav
              className={styles.legal}
              aria-label="Informacje prawne"
            >
              {legalLinks.map((link) => (
                <Link key={link.href} href={link.href}>
                  {link.label}
                </Link>
              ))}
            </nav>
          )}
        </div>

        <a
          className={styles.backTop}
          href="#"
          aria-label="Wróć na początek strony"
        >
          Wróć na górę
          <span aria-hidden="true">↑</span>
        </a>
      </div>
    </footer>
  );
}

async function getCurrentYear(): Promise<number> {
  "use cache";

  cacheLife("days");

  return new Date().getFullYear();
}