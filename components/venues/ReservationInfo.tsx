import Link from "next/link";
import styles from "./Venue.module.css";

type Props = {
  id: string;
  title: string;
  description: string;
};

export default function ReservationInfo({ id, title, description }: Props) {
  return (
    <section id={id} className={styles.reservation} aria-labelledby={`${id}-heading`}>
      <div>
        <h2 id={`${id}-heading`}>{title}</h2>
        <p>{description}</p>
      </div>
      <Link href="/kontakt" className={styles.contactAction}>
        Kontakt z obiektem <span aria-hidden="true">↗</span>
      </Link>
    </section>
  );
}
