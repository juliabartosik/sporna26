import Image from "next/image";
import Link from "next/link";
import { venues } from "@/lib/venues";
import { siteConfig } from "@/lib/siteConfig";
import styles from "./Home.module.css";
import HomeFooter from "@/components/HomeFooter";

export default function Home() {
  return (
    <main id="main-content" className={styles.home}>
      <section className={styles.intro} aria-labelledby="home-heading">
        <div className={styles.brand}>{siteConfig.name}<span aria-hidden="true">.</span></div>
        <h1 id="home-heading">
          Jedno miejsce. <span>Cztery przestrzenie.</span>
        </h1>
      </section>

      <section className={styles.panels} aria-label="Nasze przestrzenie">
        {venues.map((venue) => (
          <Link
            key={venue.slug}
            href={`/${venue.slug}`}
            className={styles.panel}
          >
            <div className={styles.photo} aria-hidden="true">
              <Image
                src={venue.image}
                alt=""
                fill
                sizes="(max-width: 720px) 100vw, (max-width: 1049px) 55vw, 40vw"
                className={styles.image}
              />
            </div>

            <div className={styles.content}>
              <h2>{venue.name}</h2>
              <span className={styles.action}>
                <span>Poznaj ofertę</span>
                <span className={styles.arrow} aria-hidden="true">↗</span>
              </span>
            </div>
          </Link>
        ))}
      </section>
      <HomeFooter />
    </main>
  );
}
