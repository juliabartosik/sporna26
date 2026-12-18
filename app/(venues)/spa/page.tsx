import type { Metadata } from "next";
import { venues } from "@/lib/venues";
import { spaPackages, spaTreatments } from "@/modules/spa/mockData";
import VenueHero from "@/components/venues/VenueHero";
import VenueSection from "@/components/venues/VenueSection";
import FilterableCatalog from "@/components/venues/FilterableCatalog";
import ReservationInfo from "@/components/venues/ReservationInfo";
import styles from "@/components/venues/Venue.module.css";
import VenueGallery from "@/components/venues/VenueGallery";

const venue = venues[1];

export const metadata: Metadata = {
  title: venue.name,
  description: venue.description,
};

export default function Page() {
  return (
    <main id="main-content" className={styles.page} data-venue="spa">
      <VenueHero
        title="SPA"
        description="Czas dla siebie. Masaże, rytuały i pielęgnacja w spokojnej przestrzeni."
        image={venue.image}
        actionLabel="Poznaj zabiegi"
        actionHref="#zabiegi"
      />
      <div className={styles.container}>
        <VenueGallery venue="spa" />
        <VenueSection id="zabiegi" title="Zabiegi i cennik">
          <FilterableCatalog items={spaTreatments} />
        </VenueSection>
        <VenueSection id="pakiety" title="Pakiety SPA" description="Połączenia zabiegów dla osób, które chcą spędzić w SPA więcej czasu.">
          <div className={styles.packageGrid}>
            {spaPackages.map((item) => (
              <article key={item.name} className={styles.packageCard}>
                <p className={styles.duration}>{item.duration}</p>
                <h3>{item.name}</h3>
                <p>{item.description}</p>
                <div className={styles.packageBottom}>
                  <strong>{item.price} zł</strong>
                  <a href="#rezerwacja">Zapytaj o pakiet <span aria-hidden="true">↗</span></a>
                </div>
              </article>
            ))}
          </div>
        </VenueSection>
        <ReservationInfo
          id="rezerwacja"
          title="Zarezerwuj chwilę dla siebie"
          description="W tym miejscu pojawi się system wyboru zabiegu i terminu. Obecnie rezerwacje online nie są aktywne."
        />
      </div>
    </main>
  );
}
