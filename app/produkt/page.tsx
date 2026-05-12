import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { DemoRequestButton, DemoRequestProvider } from "../demo-request";
import {
  ArrowRight,
  BookOpenText,
  Boxes,
  BrainCircuit,
  Check,
  Clock3,
  Database,
  FileSearch,
  FileText,
  GitBranch,
  History,
  Layers3,
  LockKeyhole,
  MessageSquareText,
  Network,
  PlugZap,
  SearchCheck,
  ServerCog,
  ShieldCheck,
  Sparkles,
  Workflow,
  Wrench,
  Zap,
} from "lucide-react";

export const metadata: Metadata = {
  metadataBase: new URL("https://giantonix.de"),
  title: "Produkt - KIAN KI-Assistent für die Produktion",
  description:
    "KIAN ist der KI-Assistent für Produktionsteams: Daten verstehen, Entscheidungen beschleunigen und Systeme nahtlos integrieren.",
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: "https://giantonix.de/produkt/",
  },
  openGraph: {
    title: "KIAN - Ihr KI-Assistent für die Produktion",
    description:
      "Produktseite für KIAN: industrielle KI, schnelle Entscheidungen und nahtlose Integration.",
    url: "https://giantonix.de/produkt/",
    siteName: "Giantonix",
    locale: "de_DE",
    type: "website",
    images: [
      {
        url: "/dashboard.jpeg",
        width: 1600,
        height: 900,
        alt: "KIAN Produkt Dashboard",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "KIAN - Ihr KI-Assistent für die Produktion",
    description:
      "Produktseite für KIAN: industrielle KI, schnelle Entscheidungen und nahtlose Integration.",
    images: ["/dashboard.jpeg"],
  },
};

const navItems = [
  { label: "Produkt", href: "/produkt" },
  { label: "Lösungen", href: "/#loesung" },
  { label: "Über uns", href: "/ueber-uns" },
];

const problemCards = [
  {
    icon: Wrench,
    title: "Stillstände",
    text: "Ursachen liegen oft in alten Tickets, Schichtnotizen oder verstreuten Erfahrungswerten.",
  },
  {
    icon: BrainCircuit,
    title: "Wissensverlust",
    text: "Kritisches Prozesswissen bleibt in Köpfen und ist bei Schichtwechseln schwer verfügbar.",
  },
  {
    icon: Clock3,
    title: "Schichtübergaben",
    text: "Informationen werden verdichtet, gekürzt oder gehen zwischen Teams und Linien verloren.",
  },
  {
    icon: FileSearch,
    title: "Dokumentenchaos",
    text: "SOPs, PDFs und Wartungsunterlagen sind vorhanden, aber im Moment der Entscheidung zu langsam auffindbar.",
  },
  {
    icon: SearchCheck,
    title: "Langsame Fehlersuche",
    text: "Teams verlieren Zeit, weil ähnliche Fälle und bewährte Maßnahmen nicht sofort sichtbar sind.",
  },
];

const processSteps = [
  {
    icon: PlugZap,
    title: "Datenquellen verbinden",
    text: "KIAN nutzt bestehende Systeme, Maschinenereignisse, Tickets und Dokumente als kontrollierte Wissensbasis.",
  },
  {
    icon: FileText,
    title: "Dokumente analysieren",
    text: "Anleitungen, SOPs und Wartungswissen werden semantisch erschlossen und mit Produktionskontext verknüpft.",
  },
  {
    icon: Network,
    title: "Maschinenwissen strukturieren",
    text: "Historische Fälle, Muster und Prozesssignale werden zu nachvollziehbaren Zusammenhängen verdichtet.",
  },
  {
    icon: MessageSquareText,
    title: "Antworten liefern",
    text: "Teams fragen in natürlicher Sprache und erhalten klare Empfehlungen mit Quellen und Kontext.",
  },
];

const capabilities = [
  {
    icon: SearchCheck,
    title: "Semantische Suche",
    text: "Findet relevante Antworten auch dann, wenn Teams nicht die exakten Begriffe kennen.",
    size: "lg:col-span-2",
  },
  {
    icon: BrainCircuit,
    title: "Produktionswissen",
    text: "Macht Expertenwissen nutzbar, ohne neue Silos aufzubauen.",
    size: "",
  },
  {
    icon: History,
    title: "Maschinenhistorie",
    text: "Verknüpft aktuelle Signale mit vergangenen Ereignissen und Maßnahmen.",
    size: "",
  },
  {
    icon: GitBranch,
    title: "Ursachenanalyse",
    text: "Ordnet Symptome, Ereignisse und Dokumentation zu belastbaren Hypothesen.",
    size: "",
  },
  {
    icon: BookOpenText,
    title: "SOP-Unterstützung",
    text: "Liefert passende Standards, Prüfschritte und Hinweise direkt im Arbeitskontext.",
    size: "",
  },
  {
    icon: Layers3,
    title: "Wissensmanagement",
    text: "Strukturiert Wissen aus Dokumenten, Schichten und Erfahrungswerten kontinuierlich.",
    size: "",
  },
  {
    icon: ServerCog,
    title: "Systemintegration",
    text: "Fügt sich in bestehende ERP-, MES- und Ticketlandschaften ein.",
    size: "",
  },
  {
    icon: Zap,
    title: "Echtzeitkontext",
    text: "Bringt Produktionsdaten, Dokumente und Schichtwissen in den Moment der Entscheidung.",
    size: "lg:col-span-2",
  },
];

const integrations = [
  "ERP",
  "MES",
  "PDFs",
  "Maschinensteuerungen",
  "Ticketsysteme",
  "SharePoint",
  "Wartungsdaten",
  "Qualitätsdokumente",
];

const trustItems = [
  {
    value: "DSGVO",
    title: "Datenschutz eingebaut",
    text: "Rollen, Zugriffe und sensible Informationen bleiben kontrollierbar.",
  },
  {
    value: "EU",
    title: "Hosting-Optionen",
    text: "Auslegung für europäische Datenschutz- und Compliance-Anforderungen.",
  },
  {
    value: "On-Prem",
    title: "Enterprise-fähig",
    text: "Geeignet für kontrollierte industrielle IT-Umgebungen und klare Sicherheitsanforderungen.",
  },
];

function Header() {
  return (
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
  );
}

function TextureFill({
  src,
  className,
  priority = false,
}: {
  src: "/tissue.jpeg" | "/tissue2.jpeg";
  className: string;
  priority?: boolean;
}) {
  return (
    <Image
      src={src}
      alt=""
      aria-hidden="true"
      fill
      priority={priority}
      sizes="100vw"
      className={`pointer-events-none object-cover ${className}`}
    />
  );
}

function SectionIntro({
  eyebrow,
  title,
  text,
  align = "center",
}: {
  eyebrow: string;
  title: string;
  text?: string;
  align?: "left" | "center";
}) {
  return (
    <div
      className={
        align === "center"
          ? "mx-auto max-w-[780px] text-center"
          : "max-w-[760px]"
      }
    >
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

function DashboardFrame() {
  return (
    <div className="relative">
      <div className="absolute -inset-6 rounded-[32px] bg-[#16a34a]/10 blur-3xl" />
      <div className="absolute -inset-3 rounded-[30px] border border-white/80 bg-white/50 backdrop-blur-xl" />
      <div className="relative overflow-hidden rounded-[22px] border border-slate-200/80 bg-white p-2 shadow-[0_30px_80px_rgba(15,23,42,0.16)]">
        <Image
          src="/dashboard.jpeg"
          alt="KIAN Dashboard mit Produktionsübersicht, Meldungen und Chat"
          width={1600}
          height={900}
          priority
          sizes="(min-width: 1024px) 650px, 100vw"
          className="h-auto w-full rounded-[16px]"
        />
      </div>
      <div className="absolute -left-3 top-8 hidden rounded-2xl border border-white/80 bg-white/90 p-4 shadow-xl shadow-slate-950/10 backdrop-blur md:block">
        <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#16a34a]">
          Antwortzeit
        </p>
        <p className="mt-2 text-2xl font-bold tracking-[-0.02em] text-slate-950">
          Sekunden
        </p>
      </div>
      <div className="absolute -right-4 bottom-10 hidden max-w-[220px] rounded-2xl border border-slate-200/80 bg-white/90 p-4 text-slate-950 shadow-xl shadow-slate-950/10 backdrop-blur md:block">
        <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#16a34a]">
          Quellenklarheit
        </p>
        <p className="mt-2 text-sm leading-6 text-slate-700">
          Antworten bleiben nachvollziehbar durch Dokument- und Ereigniskontext.
        </p>
      </div>
    </div>
  );
}

export default function ProductPage() {
  return (
    <DemoRequestProvider>
      <Header />
      <main className="bg-white text-slate-950">
        <section className="relative isolate overflow-hidden px-6 pb-20 pt-10 lg:px-0">
          <div className="absolute inset-0 bg-white">
            <TextureFill
              src="/tissue2.jpeg"
              className="scale-[1.28] opacity-[0.16] blur-2xl saturate-125 mix-blend-multiply"
              priority
            />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_78%_24%,rgba(22,163,74,0.16),transparent_34%),radial-gradient(circle_at_18%_8%,rgba(187,247,208,0.36),transparent_30%),linear-gradient(135deg,rgba(255,255,255,0.98)_0%,rgba(248,250,252,0.94)_48%,rgba(240,253,244,0.82)_100%)]" />
            <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-white to-transparent" />
          </div>
          <div className="relative z-10 mx-auto grid max-w-[1160px] items-center gap-12 pt-12 lg:grid-cols-[0.78fr_1fr] lg:pt-20">
            <div>
              <p className="mb-5 inline-flex rounded-full border border-green-200 bg-white/75 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.12em] text-[#16a34a] shadow-sm shadow-green-900/5 backdrop-blur">
                KIAN Industrial AI Platform
              </p>
              <h1 className="text-[44px] font-bold leading-[1.04] tracking-[-0.02em] text-slate-950 sm:text-[58px]">
                Produktionswissen wird zur entscheidungsfähigen KI.
              </h1>
              <p className="mt-7 max-w-[560px] text-[17px] leading-8 text-slate-700">
                KIAN verbindet Maschinendaten, Dokumente und Erfahrungswissen
                zu einem KI-Assistenten, der operative Teams schneller zu
                belastbaren Entscheidungen führt.
              </p>
              <div className="mt-9 flex flex-col gap-4 sm:flex-row">
                <DemoRequestButton className="inline-flex min-h-[54px] items-center justify-center gap-5 rounded-[6px] bg-[#16a34a] px-8 text-sm font-semibold text-white shadow-sm shadow-green-700/10 transition hover:-translate-y-0.5 hover:bg-green-700 hover:shadow-lg hover:shadow-green-700/20">
                  Demo anfordern
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </DemoRequestButton>
                <a
                  href="#capabilities"
                  className="inline-flex min-h-[54px] items-center justify-center gap-5 rounded-[6px] border border-slate-300 bg-white/80 px-8 text-sm font-semibold text-slate-950 shadow-sm backdrop-blur transition hover:-translate-y-0.5 hover:border-green-600 hover:text-green-700"
                >
                  Fähigkeiten ansehen
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
              <div className="mt-8 grid max-w-[560px] gap-3 text-sm text-slate-600 sm:grid-cols-3">
                {["DSGVO-ready", "Systemoffen", "Für Produktionsteams"].map(
                  (item) => (
                    <div key={item} className="flex items-center gap-2">
                      <Check className="h-4 w-4 text-[#16a34a]" />
                      <span>{item}</span>
                    </div>
                  ),
                )}
              </div>
            </div>
            <DashboardFrame />
          </div>
        </section>

        <section className="relative isolate overflow-hidden bg-white px-6 py-20 lg:px-0">
          <div className="absolute -right-28 top-16 h-[420px] w-[420px] opacity-50">
            <TextureFill
              src="/tissue2.jpeg"
              className="scale-[1.8] blur-3xl opacity-25 mix-blend-multiply"
            />
          </div>
          <div className="relative z-10 mx-auto max-w-[1160px]">
            <SectionIntro
              eyebrow="Warum Produktionswissen verloren geht"
              title="Die Daten sind vorhanden. Der Kontext fehlt im entscheidenden Moment."
              text="In Produktionsumgebungen entsteht Wissen täglich. Ohne Verbindung zwischen Systemen, Dokumenten und Erfahrung bleibt es zu langsam verfügbar."
            />
            <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-5">
              {problemCards.map((card, index) => {
                const Icon = card.icon;
                return (
                  <article
                    key={card.title}
                    className={`group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-green-200 hover:shadow-xl hover:shadow-slate-950/10 ${
                      index === 0 || index === 4 ? "lg:col-span-2" : ""
                    }`}
                  >
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-green-50 text-[#16a34a] ring-1 ring-green-100 transition group-hover:bg-[#16a34a] group-hover:text-white">
                      <Icon className="h-6 w-6" aria-hidden="true" />
                    </div>
                    <h3 className="mt-5 text-lg font-bold text-slate-950">
                      {card.title}
                    </h3>
                    <p className="mt-3 text-sm leading-6 text-slate-700">
                      {card.text}
                    </p>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section className="bg-slate-50 px-6 py-20 lg:px-0">
          <div className="mx-auto max-w-[1160px] rounded-[28px] border border-slate-200 bg-white p-8 shadow-sm md:p-10">
            <SectionIntro
              eyebrow="Wie KIAN funktioniert"
              title="Von verteiltem Produktionswissen zu belastbaren Antworten."
              text="KIAN erklärt Technologie so, wie operative Teams sie brauchen: nachvollziehbar, quellenbasiert und direkt nutzbar."
            />
            <div className="mt-12 grid gap-5 lg:grid-cols-4">
              {processSteps.map((step, index) => {
                const Icon = step.icon;
                return (
                  <article
                    key={step.title}
                    className="relative rounded-2xl border border-slate-200 bg-slate-50 p-6"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white text-[#16a34a] shadow-sm ring-1 ring-slate-200">
                        <Icon className="h-6 w-6" aria-hidden="true" />
                      </div>
                      <span className="text-sm font-bold text-slate-300">
                        0{index + 1}
                      </span>
                    </div>
                    <h3 className="mt-6 text-lg font-bold text-slate-950">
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

        <section className="relative isolate overflow-hidden bg-slate-950 px-6 py-24 text-white lg:px-0">
          <div className="absolute inset-0">
            <TextureFill
              src="/tissue2.jpeg"
              className="scale-110 opacity-50 saturate-125"
            />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_34%_20%,rgba(22,163,74,0.28),transparent_34%),linear-gradient(120deg,rgba(2,6,23,0.96),rgba(4,47,46,0.78)_52%,rgba(2,6,23,0.92))]" />
          </div>
          <div className="relative z-10 mx-auto grid max-w-[1160px] items-end gap-10 md:grid-cols-[0.72fr_0.28fr]">
            <div>
              <p className="text-[13px] font-bold uppercase tracking-[0.18em] text-green-200">
                Industrial Intelligence
              </p>
              <h2 className="mt-5 max-w-[820px] text-[40px] font-bold leading-tight tracking-[-0.03em] text-white sm:text-[58px]">
                Eine KI-Schicht für die industrielle Entscheidungsqualität.
              </h2>
              <p className="mt-6 max-w-[650px] text-[17px] leading-8 text-slate-200">
                KIAN macht vorhandene Produktionssysteme intelligenter, ohne
                sie zu ersetzen. Wissen, Daten und Prozesse bleiben verbunden
                und kontrollierbar.
              </p>
            </div>
            <DemoRequestButton className="inline-flex min-h-[54px] items-center justify-center gap-5 rounded-[6px] bg-white px-8 text-sm font-semibold text-slate-950 shadow-sm transition hover:-translate-y-0.5 hover:bg-green-50">
              Demo anfordern
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </DemoRequestButton>
          </div>
        </section>

        <section id="capabilities" className="px-6 py-20 lg:px-0">
          <div className="mx-auto max-w-[1160px]">
            <SectionIntro
              eyebrow="Produktfähigkeiten"
              title="Alles, was industrielle Teams für schnellere Entscheidungen brauchen."
              text="KIAN bündelt Suche, Kontext, Analyse und Wissensmanagement in einer Oberfläche für Produktion, Qualität und Instandhaltung."
            />
            <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
              {capabilities.map((capability) => {
                const Icon = capability.icon;
                return (
                  <article
                    key={capability.title}
                    className={`group relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-green-200 hover:shadow-xl hover:shadow-slate-950/10 ${capability.size}`}
                  >
                    <div className="absolute -right-16 -top-16 h-40 w-40 opacity-0 transition group-hover:opacity-30">
                      <TextureFill
                        src="/tissue.jpeg"
                        className="scale-150 blur-2xl mix-blend-multiply"
                      />
                    </div>
                    <div className="relative flex h-12 w-12 items-center justify-center rounded-xl bg-green-50 text-[#16a34a] ring-1 ring-green-100">
                      <Icon className="h-6 w-6" aria-hidden="true" />
                    </div>
                    <h3 className="relative mt-5 text-lg font-bold text-[#16a34a]">
                      {capability.title}
                    </h3>
                    <p className="relative mt-3 text-sm leading-6 text-slate-700">
                      {capability.text}
                    </p>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section className="relative isolate overflow-hidden bg-slate-50 px-6 py-20 lg:px-0">
          <div className="absolute -left-32 bottom-0 h-[520px] w-[520px] opacity-50">
            <TextureFill
              src="/tissue2.jpeg"
              className="scale-[1.65] blur-3xl opacity-20 mix-blend-multiply"
            />
          </div>
          <div className="relative z-10 mx-auto grid max-w-[1160px] items-center gap-12 lg:grid-cols-[0.48fr_0.52fr]">
            <SectionIntro
              align="left"
              eyebrow="Dashboard Showcase"
              title="Operative Transparenz in einer Oberfläche."
              text="KIAN zeigt Teams, was relevant ist: schnelle Antworten, nachvollziehbare Quellen und konkrete Handlungsempfehlungen für bessere Entscheidungen."
            />
            <DashboardFrame />
          </div>
        </section>

        <section className="px-6 py-20 lg:px-0">
          <div className="mx-auto max-w-[1160px]">
            <SectionIntro
              eyebrow="Integrationen und Datenquellen"
              title="KIAN nutzt bestehende Systeme, statt sie zu ersetzen."
              text="Die Plattform verbindet industrielle Datenquellen mit Dokumentation und Erfahrungswissen. So entsteht Kontext, ohne Produktionsprozesse neu aufzubauen."
            />
            <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {integrations.map((item) => (
                <div
                  key={item}
                  className="flex min-h-[82px] items-center justify-between rounded-2xl border border-slate-200 bg-white px-5 shadow-sm transition hover:-translate-y-1 hover:border-green-200 hover:shadow-lg hover:shadow-slate-950/10"
                >
                  <span className="text-sm font-bold text-slate-950">{item}</span>
                  <Boxes className="h-5 w-5 text-[#16a34a]" aria-hidden="true" />
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-slate-50 px-6 py-20 lg:px-0">
          <div className="mx-auto max-w-[1160px]">
            <SectionIntro
              eyebrow="Vertrauen und Sicherheit"
              title="Gebaut für industrielle Verantwortung."
              text="KIAN ist auf kontrollierte Datenflüsse, klare Verantwortlichkeiten und Enterprise-Anforderungen ausgelegt."
            />
            <div className="mt-12 grid gap-5 md:grid-cols-3">
              {trustItems.map((item) => (
                <article
                  key={item.title}
                  className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-3xl font-bold tracking-[-0.02em] text-slate-950">
                      {item.value}
                    </span>
                    <ShieldCheck className="h-8 w-8 text-[#16a34a]" />
                  </div>
                  <h3 className="mt-6 text-xl font-bold text-[#16a34a]">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-6 text-slate-700">
                    {item.text}
                  </p>
                </article>
              ))}
            </div>
            <div className="mt-8 grid gap-4 rounded-[24px] border border-slate-200 bg-white p-6 shadow-sm md:grid-cols-3">
              {[
                { icon: LockKeyhole, text: "Rollen- und Zugriffskonzepte" },
                { icon: Workflow, text: "Nachvollziehbare Quellen und Empfehlungen" },
                { icon: Database, text: "Kontrollierte Datenanbindung" },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.text} className="flex items-center gap-3">
                    <Icon className="h-5 w-5 text-[#16a34a]" />
                    <span className="text-sm font-semibold text-slate-800">
                      {item.text}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <section className="relative isolate overflow-hidden px-6 py-20 text-center lg:px-0">
          <div className="absolute inset-0">
            <TextureFill
              src="/tissue.jpeg"
              className="scale-125 opacity-20 blur-[1px] mix-blend-multiply"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-white/90 via-white/95 to-white" />
          </div>
          <div className="relative z-10 mx-auto max-w-[760px]">
            <Sparkles className="mx-auto h-10 w-10 text-[#16a34a]" />
            <h2 className="mt-5 text-[34px] font-bold tracking-[-0.02em] text-slate-950 sm:text-[44px]">
              Bereit, KIAN in Ihrer Produktion zu sehen?
            </h2>
            <p className="mt-4 text-[17px] leading-8 text-slate-700">
              Wir zeigen Ihnen, wie KIAN bestehende Daten, Dokumente und
              Produktionswissen in eine nutzbare KI-Erfahrung übersetzt.
            </p>
            <div className="mt-9 flex flex-col justify-center gap-4 sm:flex-row">
              <DemoRequestButton className="inline-flex min-h-[54px] items-center justify-center gap-5 rounded-[6px] bg-[#16a34a] px-8 text-sm font-semibold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-green-700">
                Demo anfordern
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </DemoRequestButton>
              <a
                href="mailto:kontakt@giantonix.de"
                className="inline-flex min-h-[54px] items-center justify-center gap-5 rounded-[6px] border border-slate-300 bg-white px-8 text-sm font-semibold text-slate-950 transition hover:border-green-600 hover:text-green-700"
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
              "@type": "SoftwareApplication",
              name: "KIAN",
              applicationCategory: "BusinessApplication",
              operatingSystem: "Web",
              provider: {
                "@type": "Organization",
                name: "Giantonix",
                url: "https://giantonix.de/",
                logo: "https://giantonix.de/logo.jpeg",
              },
            }),
          }}
        />
      </main>
    </DemoRequestProvider>
  );
}
