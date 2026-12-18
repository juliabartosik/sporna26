import type { Metadata } from "next";
import { venues } from "@/lib/venues";
import { restaurantHours, restaurantMenu } from "@/modules/restaurant/mockData";
import VenueHero from "@/components/venues/VenueHero";
import VenueSection from "@/components/venues/VenueSection";
import FilterableCatalog from "@/components/venues/FilterableCatalog";
import ReservationInfo from "@/components/venues/ReservationInfo";
import styles from "@/components/venues/Venue.module.css";
import VenueGallery from "@/components/venues/VenueGallery";

const venue = venues[0];

export const metadata: Metadata = {
  title: venue.name,
  description: venue.description,
};

export default function Page() {
  return (
    <main id="main-content" className={styles.page} data-venue="restaurant">
      <VenueHero
        title="Restauracja"
        description="Sezonowe smaki, spotkania przy stole i chwile, do których chce się wracać."
        image={venue.image}
        actionLabel="Zobacz menu"
        actionHref="#menu"
      />
      <div className={styles.container}>
        <VenueSection id="menu" title="Menu" description="Wybierz coś dla siebie — od lekkiego lunchu po spokojną kolację.">
          <FilterableCatalog items={restaurantMenu} />
        </VenueSection>
        <VenueGallery venue="restaurant" />
        <VenueSection id="godziny" title="Godziny otwarcia">
          <dl className={styles.schedule}>
            {restaurantHours.map((entry) => (
              <div key={entry.days}>
                <dt>{entry.days}</dt><dd>{entry.time}</dd>
              </div>
            ))}
          </dl>
        </VenueSection>
        <ReservationInfo
          id="rezerwacja"
          title="Zarezerwuj stolik"
          description="Rezerwacje online są w przygotowaniu. Docelowo będzie można wybrać termin i liczbę osób."
        />
      </div>
    </main>
  );
}
