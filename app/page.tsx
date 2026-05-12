import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { DemoRequestButton, DemoRequestProvider } from "./demo-request";
import {
  ArrowRight,
  BarChart3,
  Blocks,
  BrainCircuit,
  Check,
  CircleDollarSign,
  Database,
  MessageSquareText,
  Quote,
  SearchCheck,
  Send,
  ShieldCheck,
  TrendingDown,
  UsersRound,
  Wrench,
} from "lucide-react";

export const metadata: Metadata = {
  metadataBase: new URL("https://giantonix.de"),
  title: "Giantonix KIAN - KI für industrielle Produktionsoptimierung",
  description:
    "Giantonix KIAN verbindet Menschen, Daten und Prozesse mit KI für messbare Produktionsoptimierung, weniger Stillstand und gesichertes Wissen.",
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: "https://giantonix.de/",
  },
  openGraph: {
    title: "Giantonix KIAN - KI für industrielle Produktionsoptimierung",
    description:
      "KI-Assistent für Produktion, Prozesswissen und datenbasierte Optimierung in Industrieunternehmen.",
    url: "https://giantonix.de/",
    siteName: "Giantonix",
    locale: "de_DE",
    type: "website",
    images: [
      {
        url: "/dashboard.jpeg",
        width: 1600,
        height: 900,
        alt: "KIAN Dashboard für industrielle Produktionsoptimierung",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Giantonix KIAN - KI für industrielle Produktionsoptimierung",
    description:
      "Industrielle KI für Produktionswissen, Prozesse und messbare Optimierung.",
    images: ["/dashboard.jpeg"],
  },
};

const navItems = [
  { label: "Produkt", href: "/produkt" },
  { label: "Lösungen", href: "#loesung" },
  { label: "Über uns", href: "/ueber-uns" },
];

const trustLogos = ["DMG MORI", "TRUMPF", "ZEISS", "DÜRR", "SICK", "FESTO"];

const heroSignals = [
  "AI-powered",
  "Industrial Intelligence",
  "Realtime Context",
  "Knowledge Layer",
];

const challengeCards = [
  {
    label: "Problem",
    title: "Erfahrungswissen bleibt in Köpfen und Schichten verteilt.",
    text: "Wichtige Hinweise zu Störungen, Rüstvorgängen und Qualitätsabweichungen sind oft schwer auffindbar, wenn Entscheidungen schnell fallen müssen.",
  },
  {
    label: "Lösung",
    title: "KIAN macht Wissen, Daten und Empfehlungen direkt nutzbar.",
    text: "Die Plattform verbindet Maschinendaten, Dokumente und Erfahrungswissen zu konkreten Antworten für Produktion, Instandhaltung und Qualitätsmanagement.",
  },
];

const features = [
  {
    icon: BrainCircuit,
    title: "Produktionswissen aktivieren",
    text: "KIAN erschließt wertvolles Expertenwissen und macht es direkt nutzbar.",
  },
  {
    icon: BarChart3,
    title: "Prozesse optimieren",
    text: "Datenbasierte KI-Empfehlungen steigern Effizienz und reduzieren Stillstände.",
  },
  {
    icon: ShieldCheck,
    title: "Qualität sichern",
    text: "KIAN erkennt Muster, verhindert Fehler und sorgt für gleichbleibend hohe Qualität.",
  },
  {
    icon: UsersRound,
    title: "Menschen befähigen",
    text: "Mitarbeitende erhalten die richtigen Antworten genau dann, wenn sie sie brauchen.",
  },
];

const steps = [
  {
    icon: Database,
    title: "Daten verbinden",
    text: "Maschinendaten, Dokumente, Tickets und Prozesswissen werden in einer kontrollierten Wissensbasis zusammengeführt.",
  },
  {
    icon: SearchCheck,
    title: "KI analysiert",
    text: "KIAN erkennt Muster, findet relevante Zusammenhänge und übersetzt Signale in klare Empfehlungen.",
  },
  {
    icon: MessageSquareText,
    title: "Mitarbeiter nutzen KIAN",
    text: "Teams fragen in natürlicher Sprache, erhalten nachvollziehbare Antworten und setzen Maßnahmen schneller um.",
  },
];

const useCases = [
  {
    icon: Wrench,
    title: "Stillstand reduzieren",
    text: "Ursachen schneller eingrenzen, ähnliche Fälle finden und passende Maßnahmen ableiten.",
  },
  {
    icon: ShieldCheck,
    title: "Qualität verbessern",
    text: "Abweichungen früh erkennen und Standards über Linien und Schichten hinweg sichern.",
  },
  {
    icon: BrainCircuit,
    title: "Wissen sichern",
    text: "Erfahrungswissen dokumentieren, auffindbar machen und neue Mitarbeitende schneller befähigen.",
  },
  {
    icon: Blocks,
    title: "Systeme verbinden",
    text: "Bestehende Datenquellen nutzen, ohne Produktionsprozesse oder IT-Landschaft neu aufzubauen.",
  },
];

const roiItems = [
  {
    icon: BarChart3,
    value: "+12-18%",
    title: "Effizienz steigern",
    text: "Mehr Output durch schnellere Entscheidungen und weniger ungeplante Unterbrechungen.",
  },
  {
    icon: CircleDollarSign,
    value: "-15%",
    title: "Kosten reduzieren",
    text: "Weniger Suchaufwand, Wiederholfehler und Eskalationen in laufenden Produktionsprozessen.",
  },
  {
    icon: TrendingDown,
    value: "-30%",
    title: "Fehler minimieren",
    text: "Frühere Erkennung von Mustern, Qualitätsrisiken und wiederkehrenden Ursachen.",
  },
];

const testimonials = [
  {
    quote:
      "KIAN hat uns geholfen, wiederkehrende Stillstandsursachen schneller zu erkennen und das Wissen erfahrener Schichtleiter verfügbar zu machen.",
    name: "Martin Keller",
    role: "Leiter Produktion, Maschinenbau Süd",
  },
  {
    quote:
      "Die Kombination aus natürlicher Sprache, Dokumentenwissen und Produktionsdaten macht KIAN für unsere Teams sofort verständlich.",
    name: "Dr. Eva Schmitz",
    role: "Head of Operational Excellence, Automationswerk Rhein",
  },
];

function ProductChat() {
  return (
    <div className="w-full max-w-[310px] rounded-xl border border-white/70 bg-white/95 p-5 text-slate-950 shadow-2xl shadow-black/25 backdrop-blur">
      <h3 className="text-lg font-semibold">KIAN Chat</h3>
      <div className="ml-auto mt-6 max-w-[210px] rounded-lg border border-green-100 bg-green-50 px-4 py-3 text-sm leading-5 text-slate-800 shadow-sm">
        Wie kann ich die Stillstandszeit in Linie 3 reduzieren?
      </div>
      <div className="mt-5 space-y-3 rounded-lg border border-slate-200 bg-white/90 p-4 shadow-sm">
        {[
          "3 relevante Dokumente gefunden",
          "2 ähnliche Fälle aus der Vergangenheit",
          "Empfehlung zur Prozessoptimierung",
        ].map((item) => (
          <div key={item} className="flex items-center gap-3 text-xs">
            <Check className="h-4 w-4 text-green-600" aria-hidden="true" />
            <span>{item}</span>
          </div>
        ))}
      </div>
      <div className="mt-6 flex h-11 items-center justify-between rounded-lg border border-slate-200 bg-slate-50/70 px-3 text-xs text-slate-400">
        <span>Nachricht eingeben...</span>
        <Send className="h-4 w-4 text-green-700" aria-hidden="true" />
      </div>
    </div>
  );
}

function SectionIntro({
  eyebrow,
  title,
  text,
}: {
  eyebrow: string;
  title: string;
  text?: string;
}) {
  return (
    <div className="mx-auto max-w-[760px] text-center">
      <p className="text-[13px] font-bold uppercase tracking-[0.18em] text-[#16a34a]">
        {eyebrow}
      </p>
      <h2 className="mt-4 text-[32px] font-bold tracking-[-0.02em] text-slate-950 sm:text-[38px]">
        {title}
      </h2>
      {text ? (
        <p className="mt-4 text-[17px] leading-8 text-slate-700">{text}</p>
      ) : null}
    </div>
  );
}

function TextureImage({
  src,
  className,
}: {
  src: string;
  className: string;
}) {
  return (
    <Image
      src={src}
      alt=""
      aria-hidden="true"
      width={1600}
      height={1600}
      className={`pointer-events-none absolute object-cover ${className}`}
    />
  );
}

export default function Page() {
  return (
    <DemoRequestProvider>
      <header className="mx-auto flex h-[118px] max-w-[1160px] items-center justify-between px-6 font-sans lg:px-0">
        <Link href="/" aria-label="Giantonix Startseite" className="block">
          <Image
            src="/logo.jpeg"
            alt="Giantonix - AI Powering Production"
            width={382}
            height={123}
            priority
            className="h-[84px] w-[310px] object-contain object-left md:h-[98px] md:w-[378px]"
          />
        </Link>
        <nav
          aria-label="Hauptnavigation"
          className="hidden items-center gap-14 px-10 text-[17px] font-semibold tracking-[0.006em] text-slate-950 md:flex"
        >
          {navItems.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="flex min-h-12 items-center gap-2 whitespace-nowrap transition-colors hover:text-[#16a34a]"
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <DemoRequestButton
          className="inline-flex min-h-[54px] items-center justify-center rounded-[7px] bg-[#16a34a] px-9 text-[15px] font-semibold text-white shadow-sm shadow-green-700/10 transition hover:-translate-y-0.5 hover:bg-green-700 hover:shadow-lg hover:shadow-green-700/20"
        >
          Demo anfordern
        </DemoRequestButton>
      </header>

      <main className="bg-white text-slate-950">
        <section className="relative isolate overflow-hidden pb-12 pt-10">
          <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
            <TextureImage
              src="/tissue.jpeg"
              className="-left-24 -top-28 h-[620px] w-[620px] scale-[1.85] blur-3xl opacity-18 mix-blend-multiply md:h-[760px] md:w-[760px]"
            />
            <TextureImage
              src="/tissue2.jpeg"
              className="-right-28 top-[-6rem] h-[640px] w-[640px] scale-[1.75] blur-3xl opacity-14 mix-blend-multiply md:h-[820px] md:w-[820px]"
            />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_75%_18%,rgba(22,163,74,0.13),transparent_30%),linear-gradient(135deg,rgba(240,253,244,0.72),rgba(255,255,255,0.94)_42%,rgba(255,255,255,1))]" />
            <div className="absolute inset-0 bg-[linear-gradient(rgba(15,23,42,0.045)_1px,transparent_1px),linear-gradient(90deg,rgba(15,23,42,0.035)_1px,transparent_1px)] bg-[size:44px_44px] opacity-40 [mask-image:linear-gradient(to_bottom,black,transparent_78%)]" />
          </div>
          <div className="pointer-events-none absolute right-[7%] top-[42px] hidden h-[160px] w-[700px] opacity-25 lg:block">
            <svg viewBox="0 0 700 160" className="h-full w-full">
              <path
                d="M0 92 H88 L110 70 H240 L270 98 H410 L432 66 H700 M28 56 H170 L198 28 H372 M410 30 H520 L544 54 H680 M88 126 H250 L276 102 H520"
                fill="none"
                stroke="#16a34a"
                strokeWidth="1.5"
              />
              {[0, 88, 240, 410, 700, 28, 170, 372, 520, 680].map((x, i) => (
                <circle
                  key={`${x}-${i}`}
                  cx={x}
                  cy={[92, 92, 70, 98, 92, 56, 56, 28, 30, 54][i]}
                  r="4"
                  fill="white"
                  stroke="#16a34a"
                  strokeWidth="1.5"
                />
              ))}
            </svg>
          </div>
          <div className="relative z-20 mx-auto grid max-w-[1160px] items-center gap-12 px-6 lg:grid-cols-[0.74fr_1fr] lg:px-0">
            <div className="min-w-0 pt-8 lg:pt-20">
              <p className="mb-5 inline-flex rounded-full border border-green-200 bg-white/75 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.12em] text-[#16a34a] shadow-sm shadow-green-900/5 backdrop-blur">
                AI Powering Production
              </p>
              <h1 className="text-[45px] font-bold leading-[1.04] tracking-[-0.02em] text-slate-950 sm:text-[60px]">
                Wissen nutzen.
                <span className="block text-[#16a34a]">
                  Produktion stärken.
                </span>
              </h1>
              <p className="mt-7 max-w-[500px] text-[17px] leading-8 text-slate-800">
                Giantonix KIAN verbindet Menschen, Daten und Prozesse mit KI -
                für weniger Stillstand, schnellere Entscheidungen und messbare
                Ergebnisse in der Produktion.
              </p>
              <div className="mt-7 flex max-w-[520px] flex-wrap gap-2">
                {heroSignals.map((signal) => (
                  <span
                    key={signal}
                    className="inline-flex min-h-8 items-center rounded-full border border-slate-200 bg-white/80 px-3 text-xs font-semibold text-slate-700 shadow-sm shadow-slate-950/5 backdrop-blur"
                  >
                    {signal}
                  </span>
                ))}
              </div>
              <div className="mt-9 flex flex-col gap-4 sm:flex-row">
                <DemoRequestButton
                  className="inline-flex min-h-[54px] items-center justify-center gap-5 rounded-[5px] bg-[#16a34a] px-7 text-sm font-semibold text-white shadow-sm transition hover:bg-green-700"
                >
                  Demo anfordern
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </DemoRequestButton>
                <a
                  href="#produkt"
                  className="inline-flex min-h-[54px] items-center justify-center gap-5 rounded-[5px] border border-slate-300 bg-white px-7 text-sm font-semibold text-slate-950 transition hover:border-green-600 hover:text-green-700"
                >
                  Produkt ansehen
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
              <p className="mt-4 text-xs font-medium text-slate-500">
                DSGVO-konform. Integration in bestehende Systeme. Demo ohne
                technische Vorbereitung.
              </p>
            </div>
            <div className="min-w-0 lg:pt-9">
              <div className="relative mx-auto w-full max-w-[700px]">
                <div className="absolute -inset-6 rounded-[30px] bg-[#16a34a]/10 blur-3xl" />
                <div className="absolute -inset-3 rounded-[24px] border border-white/70 bg-white/45 backdrop-blur-xl" />
                <TextureImage
                  src="/tissue2.jpeg"
                  className="-right-16 top-1/2 h-[420px] w-[420px] -translate-y-1/2 scale-[1.55] blur-3xl opacity-16 mix-blend-multiply"
                />
                <div className="relative overflow-hidden rounded-[16px] border border-slate-200/80 bg-white p-2 shadow-[0_34px_90px_rgba(15,23,42,0.18)]">
                  <Image
                    src="/dashboard.jpeg"
                    alt="KIAN Dashboard für Produktionsübersicht, Meldungen und Chat"
                    width={1600}
                    height={900}
                    priority
                    className="h-auto w-full rounded-[10px]"
                  />
                </div>
                <div className="absolute -left-3 top-7 hidden rounded-2xl border border-white/80 bg-white/90 px-4 py-3 text-xs font-bold uppercase tracking-[0.14em] text-[#16a34a] shadow-xl shadow-slate-950/10 backdrop-blur md:block">
                  Realtime Context
                </div>
                <div className="absolute -right-4 bottom-8 hidden rounded-2xl border border-slate-200 bg-white/90 px-4 py-3 text-sm font-semibold text-slate-800 shadow-xl shadow-slate-950/10 backdrop-blur md:block">
                  Knowledge Layer
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="relative px-6 pb-16 pt-1 lg:px-0">
          <div className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-white to-transparent" />
          <div className="mx-auto max-w-[980px] text-center">
            <p className="mb-5 text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-500">
              Vertrauen führender Unternehmen
            </p>
            <div className="grid grid-cols-2 items-center gap-x-9 gap-y-6 text-center text-2xl font-black tracking-tight text-slate-500 opacity-80 sm:grid-cols-3 lg:grid-cols-6">
              {trustLogos.map((logo) => (
                <div key={logo} className="grayscale">
                  {logo}
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="loesung" className="bg-slate-50 px-6 py-20 lg:px-0">
          <div className="mx-auto max-w-[1160px]">
            <SectionIntro
              eyebrow="Problem und Lösung"
              title="Produktionsdaten sind vorhanden. Entscheidungen bleiben trotzdem zu langsam."
              text="KIAN übersetzt verteiltes Wissen, Maschinenereignisse und Dokumentation in konkrete Handlungsempfehlungen für operative Teams."
            />
            <div className="mt-11 grid gap-6 md:grid-cols-2">
              {challengeCards.map((card) => (
                <article
                  key={card.label}
                  className="group rounded-2xl border border-slate-200 bg-white/90 p-8 shadow-sm backdrop-blur transition hover:-translate-y-1 hover:border-green-200 hover:shadow-xl hover:shadow-slate-950/10"
                >
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#16a34a]">
                    {card.label}
                  </p>
                  <h3 className="mt-4 text-2xl font-bold leading-tight tracking-[-0.02em] text-slate-950">
                    {card.title}
                  </h3>
                  <p className="mt-5 text-[15px] leading-7 text-slate-700">
                    {card.text}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="relative isolate overflow-hidden px-6 py-20 lg:px-0">
          <div className="mx-auto max-w-[980px] text-center">
            <p className="text-[13px] font-bold uppercase tracking-[0.18em] text-[#16a34a]">
              Warum Giantonix?
            </p>
            <h2 className="mt-4 text-[32px] font-bold tracking-[-0.02em] text-slate-950 sm:text-[38px]">
              KI, die Produktion wirklich versteht.
            </h2>
            <div className="mt-10 grid gap-y-10 md:grid-cols-4">
              {features.map((feature, index) => {
                const Icon = feature.icon;
                return (
                  <article
                    key={feature.title}
                    className={`rounded-2xl px-8 py-4 text-center transition hover:-translate-y-1 hover:bg-white hover:shadow-xl hover:shadow-slate-950/10 ${
                      index > 0 ? "md:border-l md:border-slate-200" : ""
                    }`}
                  >
                    <Icon
                      aria-hidden="true"
                      className="mx-auto h-12 w-12 stroke-[1.6] text-[#16a34a]"
                    />
                    <h3 className="mx-auto mt-6 max-w-[180px] text-[17px] font-bold leading-6 text-[#16a34a]">
                      {feature.title}
                    </h3>
                    <p className="mt-4 text-[14px] leading-6 text-slate-800">
                      {feature.text}
                    </p>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section className="bg-white px-6 pb-20 lg:px-0">
          <div className="relative mx-auto max-w-[1160px] overflow-hidden rounded-[28px] border border-slate-200 bg-slate-50 p-8 shadow-sm md:p-10">
            <div className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-white/80 to-transparent" />
            <SectionIntro
              eyebrow="So funktioniert es"
              title="Von verbundenen Daten zu nutzbaren Entscheidungen."
            />
            <div className="mt-10 grid gap-5 md:grid-cols-3">
              {steps.map((step, index) => {
                const Icon = step.icon;
                return (
                  <article
                    key={step.title}
                    className="relative rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-green-200 hover:shadow-xl hover:shadow-slate-950/10"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-green-50 text-[#16a34a]">
                        <Icon className="h-6 w-6" aria-hidden="true" />
                      </div>
                      <span className="text-sm font-bold text-slate-300">
                        0{index + 1}
                      </span>
                    </div>
                    <h3 className="mt-6 text-xl font-bold text-slate-950">
                      {step.title}
                    </h3>
                    <p className="mt-3 text-sm leading-6 text-slate-700">
                      {step.text}
                    </p>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section id="use-cases" className="relative isolate overflow-hidden px-6 pb-20 lg:px-0">
          <div className="pointer-events-none absolute right-0 top-12 hidden h-[480px] w-[420px] opacity-40 lg:block">
            <TextureImage
              src="/tissue.jpeg"
              className="h-full w-full scale-[1.6] blur-3xl opacity-20 mix-blend-multiply"
            />
          </div>
          <div className="mx-auto max-w-[1160px]">
            <SectionIntro
              eyebrow="Use Cases"
              title="Für die operativen Szenarien, die jeden Tag Wert kosten."
              text="KIAN fokussiert auf konkrete industrielle Aufgaben statt abstrakter KI-Versprechen."
            />
            <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
              {useCases.map((useCase) => {
                const Icon = useCase.icon;
                return (
                  <article
                    key={useCase.title}
                    className="rounded-2xl border border-slate-200 bg-white/90 p-6 shadow-sm backdrop-blur transition hover:-translate-y-1 hover:border-green-200 hover:shadow-xl hover:shadow-slate-950/10"
                  >
                    <Icon className="h-8 w-8 text-[#16a34a]" aria-hidden="true" />
                    <h3 className="mt-5 text-lg font-bold text-[#16a34a]">
                      {useCase.title}
                    </h3>
                    <p className="mt-3 text-sm leading-6 text-slate-700">
                      {useCase.text}
                    </p>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section
          id="produkt"
          className="relative overflow-hidden bg-slate-950 px-6 py-20 text-white lg:px-0"
        >
          <Image
            src="/kian.jpeg"
            alt="Industrielle Produktionshalle mit KIAN System"
            width={1600}
            height={900}
            className="absolute inset-0 h-full w-full object-cover opacity-70"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#042f2e] via-[#063b36]/85 to-slate-950/20" />
          <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[size:42px_42px] opacity-30 [mask-image:linear-gradient(to_right,black,transparent)]" />
          <div className="relative mx-auto grid max-w-[1160px] items-center gap-10 md:grid-cols-[0.62fr_0.38fr]">
            <div className="max-w-[520px]">
              <p className="text-[13px] font-semibold uppercase tracking-[0.18em] text-green-200">
                Unser Produkt
              </p>
              <div className="mt-5 inline-flex rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs font-semibold text-green-100 backdrop-blur">
                Industrial Intelligence
              </div>
              <h2 className="mt-5 text-[38px] font-bold leading-tight tracking-[-0.02em] md:text-[45px]">
                KIAN - Ihr KI-Assistent für die Produktion.
              </h2>
              <p className="mt-6 text-[17px] leading-8 text-white">
                KIAN versteht Ihre Daten, Prozesse und Dokumente. Er liefert
                Antworten, Empfehlungen und Lösungen - in Sekunden.
              </p>
              <div className="mt-8 space-y-3 text-sm">
                {[
                  "Natürliche Sprache statt komplexer Abfragen",
                  "Integration in Ihre bestehende Systemlandschaft",
                  "Sicher, DSGVO-konform und unter Ihrer Kontrolle",
                ].map((item) => (
                  <div key={item} className="flex items-center gap-3">
                    <Check className="h-4 w-4 text-green-300" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
              <a
                href="mailto:kontakt@giantonix.de"
                className="mt-9 inline-flex min-h-[50px] items-center justify-center gap-4 rounded-[5px] bg-[#16a34a] px-7 text-sm font-semibold text-white shadow-sm transition hover:bg-green-700"
              >
                Mehr über KIAN erfahren
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
            <div className="flex justify-center md:justify-end">
              <ProductChat />
            </div>
          </div>
        </section>

        <section className="relative isolate overflow-hidden bg-slate-50 px-6 py-20 lg:px-0">
          <div className="pointer-events-none absolute inset-x-0 bottom-[-8rem] z-0 flex justify-end">
            <TextureImage
              src="/tissue2.jpeg"
              className="right-[-6rem] h-[520px] w-[520px] scale-[1.8] blur-3xl opacity-10 mix-blend-multiply md:h-[680px] md:w-[680px]"
            />
          </div>
          <div className="relative z-20 mx-auto max-w-[1160px]">
            <SectionIntro
              eyebrow="Benefits und ROI"
              title="Messbarer Wert statt KI-Demo ohne Wirkung."
              text="Die wichtigsten Effekte entstehen dort, wo Teams schneller handeln und Wiederholfehler vermeiden."
            />
            <div className="mt-10 grid gap-5 md:grid-cols-3">
              {roiItems.map((item) => {
                const Icon = item.icon;
                return (
                  <article
                    key={item.title}
                    className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:border-green-200 hover:shadow-xl hover:shadow-slate-950/10"
                  >
                    <div className="flex items-center justify-between">
                      <Icon className="h-8 w-8 text-[#16a34a]" aria-hidden="true" />
                      <span className="text-3xl font-bold tracking-[-0.02em] text-slate-950">
                        {item.value}
                      </span>
                    </div>
                    <h3 className="mt-6 text-xl font-bold text-[#16a34a]">
                      {item.title}
                    </h3>
                    <p className="mt-3 text-sm leading-6 text-slate-700">
                      {item.text}
                    </p>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section id="proof" className="px-6 py-20 lg:px-0">
          <div className="mx-auto max-w-[1160px]">
            <SectionIntro
              eyebrow="Kundenstimmen"
              title="Produktionsteams brauchen belastbare Antworten, keine weitere Dateninsel."
            />
            <div className="mt-10 grid gap-6 md:grid-cols-2">
              {testimonials.map((item) => (
                <article
                  key={item.name}
                  className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm transition hover:-translate-y-1 hover:border-green-200 hover:shadow-xl hover:shadow-slate-950/10"
                >
                  <Quote className="h-8 w-8 fill-green-50 text-[#16a34a]" />
                  <p className="mt-5 text-lg leading-8 text-slate-800">
                    {item.quote}
                  </p>
                  <div className="mt-7 border-t border-slate-200 pt-5">
                    <p className="font-bold text-slate-950">{item.name}</p>
                    <p className="mt-1 text-sm text-slate-600">{item.role}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="relative isolate overflow-hidden px-6 py-18 text-center lg:px-0">
          <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
            <TextureImage
              src="/tissue2.jpeg"
              className="-left-24 top-0 h-[520px] w-[520px] scale-[1.7] blur-3xl opacity-10 mix-blend-multiply md:h-[700px] md:w-[700px]"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-white via-white/95 to-white" />
          </div>
          <div className="absolute left-0 top-0 z-10 h-full w-1/3 bg-[radial-gradient(circle,rgba(148,163,184,0.25)_1px,transparent_1.5px)] bg-[length:18px_18px] opacity-40" />
          <div className="relative z-20 mx-auto max-w-[720px]">
            <Image
              src="/logo2.jpeg"
              alt=""
              width={88}
              height={88}
              className="mx-auto h-[76px] w-[76px] object-contain"
            />
            <h2 className="mt-5 text-[31px] font-bold tracking-[-0.02em] text-slate-950">
              Bereit für die nächste Stufe Ihrer Produktion?
            </h2>
            <p className="mt-4 text-[17px] text-slate-700">
              Entdecken Sie, wie Giantonix KIAN Ihr Unternehmen voranbringt.
            </p>
            <div className="mt-9 flex flex-col justify-center gap-4 sm:flex-row">
              <DemoRequestButton
                className="inline-flex min-h-[52px] items-center justify-center gap-5 rounded-[5px] bg-[#16a34a] px-8 text-sm font-semibold text-white shadow-sm transition hover:bg-green-700"
              >
                Demo anfordern
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </DemoRequestButton>
              <a
                href="mailto:kontakt@giantonix.de"
                className="inline-flex min-h-[52px] items-center justify-center gap-5 rounded-[5px] border border-slate-300 bg-white px-8 text-sm font-semibold text-slate-950 transition hover:border-green-600 hover:text-green-700"
              >
                Kontakt aufnehmen
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: "Giantonix",
              url: "https://giantonix.de/",
              logo: "https://giantonix.de/logo.jpeg",
            }),
          }}
        />
      </main>

      <footer className="border-t border-slate-200 bg-white px-6 py-10 lg:px-0">
        <div className="mx-auto flex max-w-[1160px] flex-col gap-6 text-sm text-slate-600 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="font-bold text-slate-950">Giantonix KIAN</p>
            <p className="mt-1">AI Powering Production.</p>
          </div>
          <nav aria-label="Rechtliches" className="flex flex-wrap gap-5">
            <Link href="/impressum/" className="hover:text-[#16a34a]">
              Impressum
            </Link>
            <Link href="/datenschutz/" className="hover:text-[#16a34a]">
              Datenschutz
            </Link>
            <Link href="/nutzungsbedingungen/" className="hover:text-[#16a34a]">
              Nutzungsbedingungen
            </Link>
            <Link href="/cookies/" className="hover:text-[#16a34a]">
              Cookie-Einstellungen
            </Link>
            <a href="mailto:kontakt@giantonix.de" className="hover:text-[#16a34a]">
              Kontakt
            </a>
          </nav>
          <p>&copy; 2026 Giantonix. Alle Rechte vorbehalten.</p>
        </div>
      </footer>
    </DemoRequestProvider>
  );
}


