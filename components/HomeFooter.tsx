import Link from "next/link";
import { siteConfig } from "@/lib/siteConfig";
import styles from "./HomeFooter.module.css";

const copyrightYear = 2026;

export default function HomeFooter() {
  const { name, legalLinks } = siteConfig;

  return (
    <footer className={styles.footer}>
      <Link href="/admin/login" className={styles.admin}>
        Panel administracyjny
      </Link>

      <div className={styles.center}>
        <p className={styles.copyright}>© {copyrightYear} {name}</p>

        {legalLinks.length > 0 && (
          <nav className={styles.legal} aria-label="Informacje prawne">
            {legalLinks.map((link) => (
              <Link key={link.href} href={link.href}>
                {link.label}
              </Link>
            ))}
          </nav>
        )}
      </div>

      <Link href="/kontakt" className={styles.contact}>
        Kontakt <span aria-hidden="true">↗</span>
      </Link>
    </footer>
  );
}
