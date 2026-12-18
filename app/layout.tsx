import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Obiekt – cztery przestrzenie",
    template: "%s | Sporna26",
  },
  description: "Restauracja, SPA, gabinet lekarski i apartamenty w jednym miejscu.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pl">
      <body>
        <a className="skip-link" href="#main-content">Przejdź do treści</a>
        {children}
      </body>
    </html>
  );
}
