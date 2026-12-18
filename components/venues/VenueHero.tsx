import Image from "next/image";
import Link from "next/link";
import styles from "./Venue.module.css";

type Props = {
  title: string;
  description: string;
  image: string;
  actionLabel: string;
  actionHref: string;
};

export default function VenueHero({
  title,
  description,
  image,
  actionLabel,
  actionHref,
}: Props) {
  return (
    <section className={styles.hero} aria-labelledby="venue-title">
      <div className={styles.heroImage} aria-hidden="true">
        <Image
          src={image}
          alt=""
          fill
          sizes="100vw"
          loading="eager"
          fetchPriority="high"
          preload
          className={styles.photo}
        />
      </div>
      <Link href="/" className={styles.backLink}>
        <span aria-hidden="true">←</span> Wszystkie przestrzenie
      </Link>
      <div className={styles.heroContent}>
        <h1 id="venue-title">{title}</h1>
        <p>{description}</p>
        <a className={styles.heroAction} href={actionHref}>
          {actionLabel} <span aria-hidden="true">↓</span>
        </a>
      </div>
    </section>
  );
}