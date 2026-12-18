import type { CatalogItem } from "@/components/venues/types";

// Illustrative roles, not real clinicians or credentials.
export const specialists = [
  { name: "Internista", description: "Przykładowy profil specjalisty chorób wewnętrznych.", services: "Konsultacje i wizyty kontrolne" },
  { name: "Dermatolog", description: "Przykładowy profil specjalisty dermatologii.", services: "Konsultacje dermatologiczne" },
  { name: "Kardiolog", description: "Przykładowy profil specjalisty kardiologii.", services: "Konsultacje kardiologiczne" },
] as const;

export const medicalServices = [
  { id: "m1", category: "Internista", name: "Konsultacja internistyczna", description: "Przykładowa pierwsza wizyta.", price: 200, detail: "30 min" },
  { id: "m2", category: "Internista", name: "Wizyta kontrolna", description: "Przykładowa kolejna konsultacja.", price: 160, detail: "20 min" },
  { id: "m3", category: "Dermatolog", name: "Konsultacja dermatologiczna", description: "Przykładowa konsultacja specjalistyczna.", price: 240, detail: "30 min" },
  { id: "m4", category: "Kardiolog", name: "Konsultacja kardiologiczna", description: "Przykładowa konsultacja specjalistyczna.", price: 260, detail: "30 min" },
] as const satisfies readonly CatalogItem[];
