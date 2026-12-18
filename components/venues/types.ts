export type CatalogItem = {
  id: string;
  name: string;
  category: string;
  description: string;
  price: number;
  detail?: string;
  priceFrom?: boolean;
};

export type Apartment = {
  id: string;
  name: string;
  description: string;
  area: number;
  guests: number;
  beds: string;
  nightlyPrice: number;
  features: readonly string[];
};
