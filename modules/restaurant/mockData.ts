import type { CatalogItem } from "@/components/venues/types";

export const restaurantMenu = [
  { id: "r1", category: "Przystawki", name: "Burrata z pomidorami", description: "Pomidory sezonowe, bazylia, oliwa i pieczywo na zakwasie.", price: 39 },
  { id: "r2", category: "Przystawki", name: "Krem z pieczonych warzyw", description: "Grzanki, prażone pestki dyni i oliwa ziołowa.", price: 29 },
  { id: "r3", category: "Dania główne", name: "Risotto z grzybami", description: "Ryż arborio, grzyby, parmezan i świeże zioła.", price: 54 },
  { id: "r4", category: "Dania główne", name: "Filet z kurczaka", description: "Pieczone ziemniaki, warzywa sezonowe i sos tymiankowy.", price: 59 },
  { id: "r5", category: "Dania główne", name: "Łosoś z pieca", description: "Purée ziemniaczane, fasolka szparagowa i sos cytrynowy.", price: 72 },
  { id: "r6", category: "Dania główne", name: "Gnocchi z ricottą", description: "Szpinak, suszone pomidory i kremowy sos.", price: 49 },
  { id: "r7", category: "Desery", name: "Sernik waniliowy", description: "Sos z owoców leśnych.", price: 26 },
  { id: "r8", category: "Desery", name: "Tarta czekoladowa", description: "Gorzka czekolada, maliny i śmietanka.", price: 28 },
  { id: "r9", category: "Napoje", name: "Domowa lemoniada", description: "Cytryna, mięta i lód.", price: 19, detail: "400 ml" },
  { id: "r10", category: "Napoje", name: "Cappuccino", description: "Espresso i spienione mleko.", price: 15 },
] as const satisfies readonly CatalogItem[];

export const restaurantHours = [
  { days: "Poniedziałek – czwartek", time: "12:00–21:00" },
  { days: "Piątek – sobota", time: "12:00–23:00" },
  { days: "Niedziela", time: "12:00–20:00" },
] as const;
