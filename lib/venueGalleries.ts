import { publicAsset } from "./publicAsset";

export type GalleryVenue = "restaurant" | "spa" | "medic";

export type GalleryImage = {
  src: string;
  alt: string;
};

export const venueGalleries: Record<GalleryVenue, readonly GalleryImage[]> = {
  restaurant: [
    { src: publicAsset("/images/venues/restaurant/interior-01.jpg"), alt: "Wizualizacja nowoczesnej sali restauracyjnej" },
    { src: publicAsset("/images/venues/restaurant/interior-02.jpg"), alt: "Wizualizacja detali wnętrza i nakrytego stołu" },
    { src: publicAsset("/images/venues/restaurant/interior-03.jpg"), alt: "Wizualizacja baru i strefy restauracyjnej" },
  ],
  spa: [
    { src: publicAsset("/images/venues/spa/interior-01.jpg"), alt: "Wizualizacja strefy relaksu SPA" },
    { src: publicAsset("/images/venues/spa/interior-02.jpg"), alt: "Wizualizacja drewnianej sauny" },
    { src: publicAsset("/images/venues/spa/interior-03.jpg"), alt: "Wizualizacja gabinetu masażu" },
  ],
  medic: [
    { src: publicAsset("/images/venues/medic/interior-01.jpg"), alt: "Wizualizacja gabinetu konsultacyjnego" },
    { src: publicAsset("/images/venues/medic/interior-02.jpg"), alt: "Wizualizacja recepcji i poczekalni" },
    { src: publicAsset("/images/venues/medic/interior-03.jpg"), alt: "Wizualizacja gabinetu zabiegowego" },
  ],
};
