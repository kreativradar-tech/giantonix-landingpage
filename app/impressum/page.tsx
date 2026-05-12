import type { Metadata } from "next";
import { LegalIntro, LegalPageFrame, SectionCard } from "../legal-shell";

export const metadata: Metadata = {
  metadataBase: new URL("https://giantonix.de"),
  title: "Impressum - Giantonix KIAN",
  description:
    "Impressum und Anbieterangaben für die KIAN Plattform von Giantonix.",
  robots: {
    index: false,
    follow: true,
  },
  alternates: {
    canonical: "https://giantonix.de/impressum/",
  },
  openGraph: {
    title: "Impressum - Giantonix KIAN",
    description:
      "Rechtliche Anbieterinformationen für die KIAN Website von Giantonix.",
    url: "https://giantonix.de/impressum/",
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

const imprintDetails = [
  { label: "Firmenname", value: "Giantonix KIAN", placeholder: false },
  { label: "Geschäftsführer", value: "Noch einzutragen", placeholder: true },
  { label: "Adresse", value: "Noch einzutragen", placeholder: true },
  { label: "E-Mail", value: "kontakt@giantonix.de", placeholder: true },
  { label: "Telefonnummer", value: "+49 (0) 000 000000", placeholder: true },
  { label: "Handelsregister", value: "Noch einzutragen", placeholder: true },
  { label: "Umsatzsteuer-ID", value: "Noch einzutragen", placeholder: true },
];

export default function ImpressumPage() {
  return (
    <LegalPageFrame>
      <LegalIntro
        eyebrow="Rechtliches"
        title="Impressum"
        text="Diese Seite bündelt die Anbieterinformationen für die KIAN Plattform in einer klaren, gut lesbaren Struktur."
      />

      <section className="px-6 py-16 lg:px-0">
        <div className="mx-auto grid max-w-[1160px] gap-6 lg:grid-cols-[0.42fr_0.58fr]">
          <article className="rounded-[28px] border border-slate-200 bg-slate-50 p-8 shadow-sm">
            <p className="text-[13px] font-bold uppercase tracking-[0.18em] text-[#16a34a]">
              Anbieterangaben
            </p>
            <h2 className="mt-4 text-[30px] font-bold tracking-[-0.02em] text-slate-950">
              Giantonix KIAN
            </h2>
            <p className="mt-4 text-[15px] leading-7 text-slate-700">
              Die folgenden Angaben sind als strukturierte Platzhalter angelegt
              und können vor dem Livegang mit den finalen Unternehmensdaten
              ergänzt werden.
            </p>
            <div className="mt-8 space-y-4">
              {imprintDetails.map((item) => (
                <div
                  key={item.label}
                  className="flex items-start justify-between gap-5 rounded-2xl border border-slate-200 bg-white p-4"
                >
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-500">
                      {item.label}
                    </p>
                    <p className="mt-2 text-[15px] font-medium text-slate-950">
                      {item.value}
                    </p>
                  </div>
                  {item.placeholder ? (
                    <span className="rounded-full border border-amber-200 bg-amber-50 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-amber-700">
                      Platzhalter
                    </span>
                  ) : null}
                </div>
              ))}
            </div>
          </article>

          <div className="space-y-6">
            <SectionCard title="Haftung für Inhalte">
              <p>
                Die Inhalte dieser Website wurden mit größter Sorgfalt erstellt.
                Für die Richtigkeit, Vollständigkeit und Aktualität der Inhalte
                können wir jedoch keine Gewähr übernehmen.
              </p>
              <p>
                Als Diensteanbieter sind wir für eigene Inhalte auf diesen
                Seiten nach den allgemeinen Gesetzen verantwortlich. Eine
                Verpflichtung zur Überwachung übermittelter oder gespeicherter
                fremder Informationen besteht jedoch nicht.
              </p>
            </SectionCard>

            <SectionCard title="Haftung für externe Links">
              <p>
                Diese Website kann Verknüpfungen zu externen Websites Dritter
                enthalten. Auf deren Inhalte haben wir keinen Einfluss und
                übernehmen daher keine Gewähr für diese fremden Inhalte.
              </p>
              <p>
                Für die Inhalte der verlinkten Seiten ist stets der jeweilige
                Anbieter oder Betreiber der Seiten verantwortlich.
              </p>
            </SectionCard>

            <SectionCard title="Urheberrecht und Nutzung">
              <p>
                Die durch die Seitenbetreiber erstellten Inhalte und Werke auf
                diesen Seiten unterliegen dem deutschen Urheberrecht.
              </p>
              <p>
                Beiträge Dritter sind als solche gekennzeichnet. Die
                Vervielfältigung, Bearbeitung, Verbreitung und jede Art der
                Verwertung außerhalb der Grenzen des Urheberrechts bedürfen der
                schriftlichen Zustimmung des jeweiligen Autors bzw. Erstellers.
              </p>
            </SectionCard>
          </div>
        </div>
      </section>
    </LegalPageFrame>
  );
}
