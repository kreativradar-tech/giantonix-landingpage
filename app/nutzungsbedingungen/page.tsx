import type { Metadata } from "next";
import { LegalIntro, LegalPageFrame, LegalPill, SectionCard } from "../legal-shell";
import {
  Ban,
  Building2,
  Gavel,
  ShieldCheck,
  Sparkles,
  TimerReset,
  Workflow,
} from "lucide-react";

export const metadata: Metadata = {
  metadataBase: new URL("https://giantonix.de"),
  title: "Nutzungsbedingungen - Giantonix KIAN",
  description:
    "Nutzungsbedingungen für die KIAN Plattform von Giantonix mit klaren Regeln zu Nutzung, Haftung, Verfügbarkeit und Kündigung.",
  robots: {
    index: false,
    follow: true,
  },
  alternates: {
    canonical: "https://giantonix.de/nutzungsbedingungen/",
  },
  openGraph: {
    title: "Nutzungsbedingungen - Giantonix KIAN",
    description:
      "Modernes B2B-Nutzungsdokument für die KIAN Plattform von Giantonix.",
    url: "https://giantonix.de/nutzungsbedingungen/",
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

const termsSections = [
  {
    icon: Building2,
    title: "1. Geltungsbereich",
    text: "Diese Nutzungsbedingungen gelten für den Zugriff auf die KIAN Plattform, die zugehörigen Inhalte und die darüber bereitgestellten Funktionen im B2B-Kontext.",
  },
  {
    icon: Workflow,
    title: "2. Nutzung der Plattform",
    text: "Die Plattform darf nur entsprechend dem vorgesehenen Zweck genutzt werden. Nutzer sind für die Richtigkeit der eingegebenen Inhalte und für die Einhaltung interner Berechtigungen verantwortlich.",
  },
  {
    icon: ShieldCheck,
    title: "3. Verantwortlichkeiten",
    text: "Kunden bleiben für ihre Daten, Systeme, Zugriffe und Entscheidungen im eigenen Verantwortungsbereich zuständig. KIAN unterstützt bei Analyse und Assistenz, ersetzt aber keine unternehmensinternen Freigabeprozesse.",
  },
  {
    icon: TimerReset,
    title: "4. Verfügbarkeit und Weiterentwicklung",
    text: "Wir bemühen uns um einen zuverlässigen Betrieb. Wartungen, Weiterentwicklungen oder externe Störungen können vorübergehend zu Einschränkungen führen.",
  },
  {
    icon: Gavel,
    title: "5. Haftung",
    text: "Eine Haftung besteht nur im Rahmen der gesetzlichen Bestimmungen. Für indirekte Schäden, entgangenen Gewinn oder Folgeschäden gelten die vertraglich zulässigen Beschränkungen.",
  },
  {
    icon: Sparkles,
    title: "6. Geistiges Eigentum",
    text: "Texte, Designs, Marken und Softwarebestandteile der Plattform bleiben geschützt. Eine Nutzung außerhalb der vereinbarten Lizenz- oder Vertragsbedingungen ist nicht zulässig.",
  },
];

const prohibitedUses = [
  "unbefugte Zugriffe auf Systeme, Daten oder Schnittstellen",
  "Manipulationen, Missbrauch oder Versuche zur Umgehung von Schutzmaßnahmen",
  "Einspeisung rechtswidriger, schädlicher oder vertraulicher Inhalte ohne Berechtigung",
  "Reverse Engineering oder sonstige nicht erlaubte Eingriffe in die Plattform",
];

export default function NutzungsbedingungenPage() {
  return (
    <LegalPageFrame>
      <LegalIntro
        eyebrow="Rechtliches"
        title="Nutzungsbedingungen"
        text="Die Nutzungsbedingungen definieren den Rahmen für den Einsatz von KIAN in professionellen Produktions- und Industrieumgebungen."
      />

      <section className="px-6 py-16 lg:px-0">
        <div className="mx-auto max-w-[1160px] space-y-6">
          <SectionCard title="Kurzüberblick">
            <div className="grid gap-4 md:grid-cols-3">
              {[
                "B2B-Nutzung und klare Verantwortlichkeiten",
                "Verfügbarkeit mit technischen Wartungsfenstern",
                "Schutz von geistigem Eigentum und Plattformzugriffen",
              ].map((item) => (
                <div
                  key={item}
                  className="rounded-2xl border border-slate-200 bg-slate-50 p-4 text-sm leading-6 text-slate-700"
                >
                  {item}
                </div>
              ))}
            </div>
          </SectionCard>

          <div className="grid gap-5 md:grid-cols-2">
            {termsSections.map((item) => {
              const Icon = item.icon;
              return (
                <article
                  key={item.title}
                  className="rounded-[24px] border border-slate-200 bg-white p-7 shadow-sm"
                >
                  <div className="flex items-center gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-green-50 text-[#16a34a]">
                      <Icon className="h-6 w-6" aria-hidden="true" />
                    </div>
                    <h2 className="text-[22px] font-bold tracking-[-0.02em] text-slate-950">
                      {item.title}
                    </h2>
                  </div>
                  <p className="mt-4 text-[15px] leading-8 text-slate-700">
                    {item.text}
                  </p>
                </article>
              );
            })}
          </div>

          <SectionCard title="7. Verbotene Nutzung">
            <p>
              Die Plattform darf nicht missbräuchlich, manipulativ oder in
              einer Weise eingesetzt werden, die Rechte Dritter, Sicherheits-
              oder Schutzmechanismen verletzt.
            </p>
            <div className="mt-5 grid gap-3">
              {prohibitedUses.map((item) => (
                <div
                  key={item}
                  className="flex items-start gap-3 rounded-2xl border border-slate-200 bg-slate-50 p-4"
                >
                  <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white text-[#16a34a] shadow-sm">
                    <Ban className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <p className="text-sm leading-7 text-slate-700">{item}</p>
                </div>
              ))}
            </div>
          </SectionCard>

          <SectionCard title="8. Änderungen der Services und Kündigung">
            <p>
              Wir können Funktionen, Inhalte oder technische Komponenten
              weiterentwickeln, ergänzen oder ersetzen, sofern dies für den
              Betrieb und die Weiterentwicklung der Plattform erforderlich ist.
            </p>
            <p>
              Bestehende Vertragsverhältnisse können nach den jeweils
              vereinbarten Fristen und vertraglichen Regelungen beendet werden.
              Eine vorzeitige Beendigung bleibt im Rahmen der gesetzlichen und
              vertraglichen Vorgaben möglich.
            </p>
          </SectionCard>

          <SectionCard title="9. Datenschutz-Hinweis">
            <p>
              Für die Verarbeitung personenbezogener Daten gelten ergänzend die
              Datenschutzhinweise dieser Website. Informationen zu Cookies,
              Demo-Anfragen, Server-Logs und Betroffenenrechten sind dort
              beschrieben.
            </p>
            <div className="mt-5 inline-flex">
              <LegalPill>DSGVO-konform strukturiert</LegalPill>
            </div>
          </SectionCard>
        </div>
      </section>
    </LegalPageFrame>
  );
}
