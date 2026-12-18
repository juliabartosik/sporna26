type SiteConfig = {
  name: string;
  contact: {
    address: string[];
    phone: string | null;
    email: string | null;
    directionsUrl: string | null;
  };
  legalLinks: { label: string; href: string }[];
};

export const siteConfig: SiteConfig = {
  name: "Sporna26",
  contact: {
    address: [
      "ul. Sporna 26",
      "91-738 Łódź",
    ],
    phone: "+48 000 000 000",
    email: "kontakt@example.com",
    directionsUrl: "https://www.google.com/maps/search/?api=1&query=Łódź",
  },
  legalLinks: [],
};