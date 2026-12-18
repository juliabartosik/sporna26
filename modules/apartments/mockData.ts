import type { Apartment } from "@/components/venues/types";

export const apartments = [
  {
    id: "a1",
    name: "Apartament Studio",
    description: "Kompaktowa przestrzeń dla jednej osoby lub pary.",
    area: 28,
    guests: 2,
    beds: "1 łóżko podwójne",
    nightlyPrice: 249,
    features: ["Wi-Fi", "Aneks kuchenny", "Prywatna łazienka", "Smart TV"],
  },
  {
    id: "a2",
    name: "Apartament Comfort",
    description: "Osobna sypialnia i salon na dłuższy pobyt.",
    area: 44,
    guests: 4,
    beds: "Łóżko podwójne i sofa",
    nightlyPrice: 349,
    features: ["Wi-Fi", "Kuchnia", "Salon", "Prywatna łazienka", "Smart TV"],
  },
  {
    id: "a3",
    name: "Apartament Family",
    description: "Przestronne mieszkanie dla rodziny lub grupy przyjaciół.",
    area: 62,
    guests: 6,
    beds: "2 łóżka podwójne i sofa",
    nightlyPrice: 469,
    features: ["Wi-Fi", "Kuchnia", "2 sypialnie", "Salon", "Prywatna łazienka"],
  },
] as const satisfies readonly Apartment[];

export const stayInfo = [
  { label: "Zameldowanie", value: "Od 15:00" },
  { label: "Wymeldowanie", value: "Do 11:00" },
  { label: "Minimalny pobyt", value: "1 noc" },
] as const;
