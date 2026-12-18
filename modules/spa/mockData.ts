import type { CatalogItem } from "@/components/venues/types";

export const spaTreatments = [
  { id: "s1", category: "Masaże", name: "Masaż relaksacyjny", description: "Spokojny masaż całego ciała z wykorzystaniem olejku.", price: 180, detail: "60 min" },
  { id: "s2", category: "Masaże", name: "Masaż pleców", description: "Zabieg skupiony na okolicy pleców i barków.", price: 110, detail: "30 min" },
  { id: "s3", category: "Masaże", name: "Masaż gorącymi kamieniami", description: "Rytuał z użyciem podgrzanych kamieni.", price: 220, detail: "75 min" },
  { id: "s4", category: "Pielęgnacja", name: "Rytuał nawilżający twarzy", description: "Oczyszczenie, maska i pielęgnacja skóry.", price: 170, detail: "50 min" },
  { id: "s5", category: "Pielęgnacja", name: "Peeling ciała", description: "Zabieg z peelingiem i końcową pielęgnacją.", price: 130, detail: "40 min" },
  { id: "s6", category: "Rytuały", name: "Rytuał odprężenia", description: "Peeling ciała i masaż relaksacyjny.", price: 290, detail: "90 min" },
  { id: "s7", category: "Rytuały", name: "Chwila dla dwojga", description: "Przykładowy pakiet dwóch zabiegów relaksacyjnych.", price: 390, detail: "2 osoby · 60 min" },
] as const satisfies readonly CatalogItem[];

export const spaPackages = [
  { name: "Spokojne popołudnie", description: "Masaż relaksacyjny i pielęgnacja twarzy.", price: 320, duration: "110 min" },
  { name: "Weekendowy relaks", description: "Peeling ciała i masaż gorącymi kamieniami.", price: 330, duration: "115 min" },
] as const;
