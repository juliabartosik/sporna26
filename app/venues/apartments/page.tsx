import type { Metadata } from "next";
import { venues } from "@/lib/venues";
import { apartments, stayInfo } from "@/modules/apartments/mockData";
import VenueHero from "@/components/venues/VenueHero";
import VenueSection from "@/components/venues/VenueSection";
import ApartmentList from "@/components/venues/ApartmentList";
import ReservationInfo from "@/components/venues/ReservationInfo";
import styles from "@/components/venues/Venue.module.css";

const venue = venues[3];

export const metadata: Metadata = {
  title: venue.name,
  description: venue.description,
};

export default function Page() {
  return (
    <main id="main-content" className={styles.page} data-venue="apartments">
      <VenueHero
        title="Apartamenty"
        description="Twoja przestrzeń na krótki wypoczynek lub dłuższy pobyt."
        image={venue.image}
        actionLabel="Zobacz apartamenty"
        actionHref="#mieszkania"
      />
      <div className={styles.container}>
        <VenueSection id="mieszkania" title="Nasze apartamenty" description="Porównaj metraż, wyposażenie, liczbę gości i przykładową cenę za noc.">
          <ApartmentList apartments={apartments} />
        </VenueSection>
        <VenueSection id="pobyt" title="Informacje o pobycie" description="Przykładowe warunki zameldowania i wymeldowania.">
          <dl className={styles.schedule}>
            {stayInfo.map((entry) => (
              <div key={entry.label}>
                <dt>{entry.label}</dt><dd>{entry.value}</dd>
              </div>
            ))}
          </dl>
        </VenueSection>
        <ReservationInfo
          id="rezerwacja"
          title="Zaplanuj pobyt"
          description="Funkcja rezerwacji zostanie podłączona w późniejszym etapie. Ceny i apartamenty powyżej nie stanowią rzeczywistej dostępności ani oferty."
        />
      </div>
    </main>
  );
}
