import { publicAsset } from "./publicAsset";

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
    image: publicAsset("/images/venues/restaurant.jpg"),
    sections: ["Menu", "Galeria", "Rezerwacja stolika"],
  },
  {
    slug: "spa",
    name: "SPA",
    description: "Zabiegi, odpoczynek i regeneracja.",
    theme: "spa",
    image: publicAsset("/images/venues/spa.jpg"),
    sections: ["Zabiegi", "Cennik", "Rezerwacja terminu"],
  },
  {
    slug: "medic",
    name: "Gabinet lekarski",
    description: "Informacje o specjalistach i wizytach.",
    theme: "medic",
    image: publicAsset("/images/venues/medic.jpg"),
    sections: ["Specjaliści", "Usługi", "Umawianie wizyt"],
  },
  {
    slug: "apartments",
    name: "Apartamenty",
    description: "Poznaj mieszkania i możliwości rezerwacji.",
    theme: "apartments",
    image: publicAsset("/images/venues/apartments.jpg"),
    sections: ["Apartamenty", "Wyposażenie", "Rezerwacja pobytu"],
  },
] as const satisfies readonly Venue[];
