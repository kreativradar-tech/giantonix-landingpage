import type { Metadata } from "next";
import { LegalIntro, LegalPageFrame } from "../legal-shell";
import CookiesPageClient from "./cookies-client";

export const metadata: Metadata = {
  metadataBase: new URL("https://giantonix.de"),
  title: "Cookie-Einstellungen - Giantonix KIAN",
  description:
    "Cookie-Einstellungen und Consent-Struktur für die KIAN Website von Giantonix.",
  robots: {
    index: false,
    follow: true,
  },
  alternates: {
    canonical: "https://giantonix.de/cookies/",
  },
  openGraph: {
    title: "Cookie-Einstellungen - Giantonix KIAN",
    description:
      "Consent-first Cookie-Seite für die KIAN Website mit klaren Kategorien und Schaltern.",
    url: "https://giantonix.de/cookies/",
    siteName: "Giantonix",
    locale: "de_DE",
    type: "website",
    images: [
      {
        url: "/logo.jpeg",
        width: 1200,
        height: 630,
        alt: "Giantonix KIAN",
      },
    ],
  },
};

export default function CookiesPage() {
  return (
    <LegalPageFrame>
      <LegalIntro
        eyebrow="Rechtliches"
        title="Cookie-Einstellungen"
        text="Verwalten Sie hier die Cookie-Kategorien für die KIAN Website. Technisch notwendige Cookies bleiben für den Betrieb der Seite aktiv."
      />
      <CookiesPageClient />
    </LegalPageFrame>
  );
}
