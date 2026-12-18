import type { Metadata } from "next";
import { venues } from "@/lib/venues";
import { medicalServices, specialists } from "@/modules/medical/mockData";
import VenueHero from "@/components/venues/VenueHero";
import VenueSection from "@/components/venues/VenueSection";
import FilterableCatalog from "@/components/venues/FilterableCatalog";
import ReservationInfo from "@/components/venues/ReservationInfo";
import styles from "@/components/venues/Venue.module.css";

const venue = venues[2];

export const metadata: Metadata = {
  title: venue.name,
  description: venue.description,
};

export default function Page() {
  return (
    <main id="main-content" className={styles.page} data-venue="medical">
      <VenueHero
        title="Gabinet lekarski"
        description="Informacje o specjalizacjach, konsultacjach i sposobie umawiania wizyt."
        image={venue.image}
        actionLabel="Poznaj specjalistów"
        actionHref="#specjalisci"
      />
      <div className={styles.container}>
        <VenueSection
          id="specjalisci"
          title="Specjaliści"
          description="Poniższe profile są fikcyjnymi przykładami, a nie listą rzeczywiście przyjmujących lekarzy."
        >
          <div className={styles.specialistGrid}>
            {specialists.map((item) => (
              <article key={item.name} className={styles.specialistCard}>
                <h3>{item.name}</h3>
                <p>{item.description}</p>
                <p className={styles.specialistServices}>{item.services}</p>
              </article>
            ))}
          </div>
        </VenueSection>
        <VenueSection id="uslugi" title="Usługi i cennik" description="Przykładowe rodzaje konsultacji oraz ich orientacyjny czas.">
          <FilterableCatalog items={medicalServices} />
        </VenueSection>
        <ReservationInfo
          id="rezerwacja"
          title="Umów wizytę"
          description="Docelowo podłączymy system rejestracji medycznej. Na tej demonstracyjnej stronie nie zbieramy danych pacjentów."
        />
      </div>
    </main>
  );
}
