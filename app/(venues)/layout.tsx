import type { ReactNode } from "react";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";

export default function VenuesLayout({
    children,
}: {
    children: ReactNode;
}) {
    return (
        <>
            <SiteHeader />
            {children}
            <SiteFooter />
        </>
    );
}