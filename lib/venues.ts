export type Venue = {
  slug: string;
  name: string;
  description: string;
  theme: "restaurant" | "spa" | "medic" | "apartments";
  image: string;
  sections: readonly string[];
};

export const venues = [
  {
    slug: "restaurant",
    name: "Restauracja",
    description: "Menu, spotkania i rezerwacje stolików.",
    theme: "restaurant",
    image: "/images/venues/restaurant.jpg",
    sections: ["Menu", "Galeria", "Rezerwacja stolika"],
  },
  {
    slug: "spa",
    name: "SPA",
    description: "Zabiegi, odpoczynek i regeneracja.",
    theme: "spa",
    image: "/images/venues/spa.jpg",
    sections: ["Zabiegi", "Cennik", "Rezerwacja terminu"],
  },
  {
    slug: "medic",
    name: "Gabinet lekarski",
    description: "Informacje o specjalistach i wizytach.",
    theme: "medic",
    image: "/images/venues/medic.jpg",
    sections: ["Specjaliści", "Usługi", "Umawianie wizyt"],
  },
  {
    slug: "apartments",
    name: "Apartamenty",
    description: "Poznaj mieszkania i możliwości rezerwacji.",
    theme: "apartments",
    image: "/images/venues/apartments.jpg",
    sections: ["Apartamenty", "Wyposażenie", "Rezerwacja pobytu"],
  },
] as const satisfies readonly Venue[];
