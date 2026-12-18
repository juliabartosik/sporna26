import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/lib/siteConfig";
import { venues } from "@/lib/venues";
import LoginForm from "./LoginForm";
import styles from "./Login.module.css";

export const metadata: Metadata = {
  title: "Logowanie administratora",
  robots: { index: false, follow: false },
};

export default function LoginPage() {
  return (
    <main id="main-content" className={styles.page}>
      <section className={styles.visual} aria-hidden="true">
        <div className={styles.collage}>
          {venues.map((venue) => (
            <div className={styles.photo} key={venue.slug}>
              <Image
                src={venue.image}
                alt=""
                fill
                loading="eager"
                sizes="(min-width: 900px) 25vw, 1px"
                className={styles.image}
              />
            </div>
          ))}
        </div>
        <div className={styles.visualBrand}>
          {siteConfig.name}<span>.</span>
        </div>
      </section>

      <section className={styles.formPanel} aria-labelledby="login-title">
        <div className={styles.top}>
          <div className={styles.mobileBrand}>{siteConfig.name}<span aria-hidden="true">.</span></div>
          <Link className={styles.backLink} href="/">
            <span aria-hidden="true">←</span> Wróć do strony głównej
          </Link>
        </div>

        <div className={styles.content}>
          <p className={styles.eyebrow}>Panel administracyjny</p>
          <h1 id="login-title">Zaloguj się.</h1>
          <p className={styles.description}>
            Zaloguj się na konto administratora, aby zarządzać swoimi przestrzeniami.
          </p>

          <LoginForm />

          <p className={styles.help}>
            Nie masz dostępu? Skontaktuj się z administratorem obiektu.
          </p>
        </div>
      </section>
    </main>
  );
}
