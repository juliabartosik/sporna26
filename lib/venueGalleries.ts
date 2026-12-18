export type GalleryVenue = "restaurant" | "spa" | "medic";

export type GalleryImage = {
  src: string;
  alt: string;
};

export const venueGalleries: Record<GalleryVenue, readonly GalleryImage[]> = {
  restaurant: [
    { src: "/images/venues/restaurant/interior-01.jpg", alt: "Wizualizacja nowoczesnej sali restauracyjnej" },
    { src: "/images/venues/restaurant/interior-02.jpg", alt: "Wizualizacja detali wnętrza i nakrytego stołu" },
    { src: "/images/venues/restaurant/interior-03.jpg", alt: "Wizualizacja baru i strefy restauracyjnej" },
  ],
  spa: [
    { src: "/images/venues/spa/interior-01.jpg", alt: "Wizualizacja strefy relaksu SPA" },
    { src: "/images/venues/spa/interior-02.jpg", alt: "Wizualizacja drewnianej sauny" },
    { src: "/images/venues/spa/interior-03.jpg", alt: "Wizualizacja gabinetu masażu" },
  ],
  medic: [
    { src: "/images/venues/medic/interior-01.jpg", alt: "Wizualizacja gabinetu konsultacyjnego" },
    { src: "/images/venues/medic/interior-02.jpg", alt: "Wizualizacja recepcji i poczekalni" },
    { src: "/images/venues/medic/interior-03.jpg", alt: "Wizualizacja gabinetu zabiegowego" },
  ],
};
