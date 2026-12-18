import type { ReactNode } from "react";
import styles from "./Venue.module.css";

type Props = {
  id: string;
  title: string;
  description?: string;
  children: ReactNode;
};

export default function VenueSection({ id, title, description, children }: Props) {
  return (
    <section id={id} className={styles.section} aria-labelledby={`${id}-heading`}>
      <header className={styles.sectionHead}>
        <h2 id={`${id}-heading`}>{title}</h2>
        {description && <p>{description}</p>}
      </header>
      {children}
    </section>
  );
}
