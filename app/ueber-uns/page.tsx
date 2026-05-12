import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { DemoRequestButton, DemoRequestProvider } from "../demo-request";
import {
  ArrowRight,
  Blocks,
  BrainCircuit,
  Check,
  Database,
  Factory,
  GitBranch,
  Layers3,
  LockKeyhole,
  Network,
  ServerCog,
  ShieldCheck,
  Sparkles,
  UsersRound,
  Workflow,
  Wrench,
  Zap,
} from "lucide-react";

export const metadata: Metadata = {
  metadataBase: new URL("https://giantonix.de"),
  title: "Über uns - Giantonix KIAN",
  description:
    "Giantonix verbindet industrielle Praxis, Softwareentwicklung und KI-Systeme, um Produktionswissen mit KIAN nutzbar zu machen.",
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: "https://giantonix.de/ueber-uns/",
  },
  openGraph: {
    title: "Über uns - Giantonix KIAN",
    description:
      "Industrieerfahrung trifft moderne KI: Giantonix baut KIAN für reale Produktionsprozesse.",
    url: "https://giantonix.de/ueber-uns/",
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

const navItems = [
  { label: "Produkt", href: "/produkt" },
  { label: "Lösungen", href: "/#loesung" },
  { label: "Über uns", href: "/ueber-uns" },
];

const missionPoints = [
  "Produktionswissen entsteht täglich in Schichten, Tickets, Wartungen und Gesprächen, bleibt aber oft schwer auffindbar.",
  "Viele KI-Projekte bleiben zu theoretisch, weil sie operative Abläufe, Zeitdruck und bestehende Systeme nicht ernst genug nehmen.",
  "KIAN wurde gebaut, um Produktionsrealität mit moderner KI zu verbinden: pragmatisch, integrierbar und nachvollziehbar.",
];

const expertiseCards = [
  {
    icon: Factory,
    title: "Industriekompetenz",
    text: "Verständnis für Linien, Schichten, Maschinenereignisse und die Realität operativer Entscheidungen.",
  },
  {
    icon: Workflow,
    title: "Prozessverständnis",
    text: "Strukturierung von Abläufen, Übergaben, Eskalationen und Standards entlang realer Produktionsprozesse.",
  },
  {
    icon: BrainCircuit,
    title: "KI-Systeme",
    text: "Entwicklung von KI-Assistenten, die Kontext verstehen, Quellen nutzen und nachvollziehbare Antworten liefern.",
  },
  {
    icon: Database,
    title: "Datenintegration",
    text: "Verbindung von Dokumenten, Tickets, Maschinenhistorie und Systemdaten zu einer kontrollierten Wissensbasis.",
  },
  {
    icon: ServerCog,
    title: "Softwareentwicklung",
    text: "Robuste Produktarchitektur, klare Schnittstellen und Enterprise-taugliche Web-Erfahrungen.",
  },
  {
    icon: Wrench,
    title: "Produktionsoptimierung",
    text: "Fokus auf Stillstand, Fehlersuche, Qualität, Wissenssicherung und schnellere operative Entscheidungen.",
  },
];

const values = [
  {
    icon: UsersRound,
    title: "Nähe zur Produktion",
    text: "Wir denken nicht vom Modell aus, sondern vom Arbeitsalltag der Menschen, die Entscheidungen treffen müssen.",
  },
  {
    icon: Zap,
    title: "Schnelle Umsetzung",
    text: "Wir priorisieren nutzbare Schritte, klare Datenanbindungen und messbaren Mehrwert vor abstrakten Plattformversprechen.",
  },
  {
    icon: Network,
    title: "Bestehende Systeme nutzen",
    text: "KIAN ersetzt nicht alles. Die Plattform verbindet, was bereits vorhanden ist, und macht es operativ nutzbar.",
  },
  {
    icon: GitBranch,
    title: "Technische Tiefe",
    text: "Integration, Datenqualität, Rollenmodelle und Nachvollziehbarkeit werden von Beginn an mitgedacht.",
  },
];

const philosophy = [
  "Technologie muss Menschen unterstützen, nicht zusätzliche Komplexität erzeugen.",
  "KI muss erklärbar bleiben, besonders wenn Entscheidungen Qualität, Verfügbarkeit und Kosten beeinflussen.",
  "Industrie braucht robuste Lösungen, die in bestehende Systemlandschaften passen.",
  "Mehrwert entsteht nicht durch Hype, sondern durch schnellere, bessere und nachvollziehbare Entscheidungen.",
];

const securityItems = [
  {
    icon: ShieldCheck,
    title: "DSGVO und EU-Fokus",
    text: "KIAN wird mit Blick auf europäische Datenschutz- und Compliance-Anforderungen entwickelt.",
  },
  {
    icon: LockKeyhole,
    title: "Datensicherheit",
    text: "Rollen, Zugriffe und sensible Informationen werden als Kernanforderungen behandelt.",
  },
  {
    icon: Layers3,
    title: "Keine Blackbox-KI",
    text: "Antworten sollen nachvollziehbar bleiben und auf Quellen, Kontext und kontrollierten Datenflüssen basieren.",
  },
];

const competenceAreas = [
  "Industrial Engineering",
  "AI Systems",
  "Data Infrastructure",
  "Manufacturing Operations",
  "Software Engineering",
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
      <DemoRequestButton className="inline-flex min-h-[54px] items-center justify-center rounded-[7px] bg-[#16a34a] px-9 text-[15px] font-semibold text-white shadow-sm shadow-green-700/10 transition hover:-translate-y-0.5 hover:bg-green-700 hover:shadow-lg hover:shadow-green-700/20">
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
  src: "/tissue.jpeg" | "/tissue2.jpeg" | "/kian.jpeg";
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

export default function AboutPage() {
  return (
    <DemoRequestProvider>
      <Header />
      <main className="bg-white text-slate-950">
        <section className="relative isolate overflow-hidden px-6 pb-20 pt-10 lg:px-0">
          <div className="absolute inset-0 bg-white">
            <TextureFill
              src="/tissue2.jpeg"
              className="scale-[1.35] opacity-[0.14] blur-2xl saturate-125 mix-blend-multiply"
              priority
            />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_78%_18%,rgba(22,163,74,0.16),transparent_34%),radial-gradient(circle_at_18%_8%,rgba(187,247,208,0.34),transparent_30%),linear-gradient(135deg,rgba(255,255,255,0.98)_0%,rgba(248,250,252,0.94)_50%,rgba(240,253,244,0.78)_100%)]" />
            <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-white to-transparent" />
          </div>
          <div className="relative z-10 mx-auto grid max-w-[1160px] items-center gap-12 pt-12 lg:grid-cols-[0.74fr_1fr] lg:pt-20">
            <div>
              <p className="mb-5 inline-flex rounded-full border border-green-200 bg-white/75 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.12em] text-[#16a34a] shadow-sm shadow-green-900/5 backdrop-blur">
                Über Giantonix
              </p>
              <h1 className="text-[44px] font-bold leading-[1.04] tracking-[-0.02em] text-slate-950 sm:text-[58px]">
                Industrieerfahrung trifft moderne KI.
              </h1>
              <p className="mt-7 max-w-[600px] text-[17px] leading-8 text-slate-700">
                KIAN verbindet industrielle Praxis mit moderner KI-Technologie,
                um Produktionswissen nutzbar, skalierbar und
                entscheidungsfähig zu machen.
              </p>
              <div className="mt-9 flex flex-col gap-4 sm:flex-row">
                <DemoRequestButton className="inline-flex min-h-[54px] items-center justify-center gap-5 rounded-[6px] bg-[#16a34a] px-8 text-sm font-semibold text-white shadow-sm shadow-green-700/10 transition hover:-translate-y-0.5 hover:bg-green-700 hover:shadow-lg hover:shadow-green-700/20">
                  Demo anfordern
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </DemoRequestButton>
                <a
                  href="mailto:kontakt@giantonix.de"
                  className="inline-flex min-h-[54px] items-center justify-center gap-5 rounded-[6px] border border-slate-300 bg-white/80 px-8 text-sm font-semibold text-slate-950 shadow-sm backdrop-blur transition hover:-translate-y-0.5 hover:border-green-600 hover:text-green-700"
                >
                  Gespräch vereinbaren
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>
            <div className="relative min-h-[420px] overflow-hidden rounded-[28px] border border-slate-200 bg-slate-950 shadow-[0_30px_80px_rgba(15,23,42,0.16)]">
              <TextureFill
                src="/kian.jpeg"
                className="opacity-55 saturate-110"
                priority
              />
              <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(2,6,23,0.72),rgba(4,47,46,0.56)_52%,rgba(15,23,42,0.84))]" />
              <div className="absolute inset-x-6 bottom-6 rounded-2xl border border-white/15 bg-white/10 p-5 text-white shadow-2xl shadow-slate-950/20 backdrop-blur-md">
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-green-200">
                  Industrial AI, real operational context
                </p>
                <p className="mt-3 text-[15px] leading-7 text-slate-100">
                  Unser Anspruch: KI nicht als Experiment, sondern als
                  belastbare Unterstützung für Produktion, Qualität und
                  Instandhaltung.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="px-6 py-20 lg:px-0">
          <div className="mx-auto grid max-w-[1160px] gap-12 lg:grid-cols-[0.44fr_0.56fr]">
            <SectionIntro
              align="left"
              eyebrow="Unsere Mission"
              title="Produktionswissen darf nicht im Alltag verloren gehen."
              text="KIAN wurde entwickelt, weil viele Industrieunternehmen zwar über Daten, Dokumente und Erfahrung verfügen, diese Ressourcen aber im Moment der Entscheidung nicht schnell genug zusammenkommen."
            />
            <div className="grid gap-5">
              {missionPoints.map((point, index) => (
                <article
                  key={point}
                  className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
                >
                  <div className="flex gap-5">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-green-50 text-sm font-bold text-[#16a34a] ring-1 ring-green-100">
                      0{index + 1}
                    </span>
                    <p className="text-[15px] leading-7 text-slate-700">
                      {point}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="relative isolate overflow-hidden bg-slate-50 px-6 py-20 lg:px-0">
          <div className="absolute -right-28 top-12 h-[460px] w-[460px] opacity-50">
            <TextureFill
              src="/tissue.jpeg"
              className="scale-[1.7] blur-3xl opacity-25 mix-blend-multiply"
            />
          </div>
          <div className="relative z-10 mx-auto max-w-[1160px]">
            <SectionIntro
              eyebrow="Unsere Expertise"
              title="Mehrere Kompetenzen, ein industrieller Produktfokus."
              text="Hinter KIAN stehen Kompetenzfelder, die in der Industrie zusammengehören: Prozessverständnis, Software, KI, Datenintegration und operative Optimierung."
            />
            <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {expertiseCards.map((card) => {
                const Icon = card.icon;
                return (
                  <article
                    key={card.title}
                    className="group rounded-2xl border border-slate-200 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:border-green-200 hover:shadow-xl hover:shadow-slate-950/10"
                  >
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-green-50 text-[#16a34a] ring-1 ring-green-100 transition group-hover:bg-[#16a34a] group-hover:text-white">
                      <Icon className="h-6 w-6" aria-hidden="true" />
                    </div>
                    <h3 className="mt-6 text-xl font-bold text-slate-950">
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

        <section className="px-6 py-20 lg:px-0">
          <div className="mx-auto max-w-[1160px]">
            <SectionIntro
              eyebrow="Warum Unternehmen mit uns arbeiten"
              title="Pragmatisch genug für den Shopfloor. Tief genug für Enterprise-IT."
              text="Wir arbeiten an Lösungen, die operative Realität ernst nehmen und gleichzeitig technisch sauber integrierbar bleiben."
            />
            <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
              {values.map((value) => {
                const Icon = value.icon;
                return (
                  <article
                    key={value.title}
                    className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-green-200 hover:shadow-xl hover:shadow-slate-950/10"
                  >
                    <Icon className="h-8 w-8 text-[#16a34a]" aria-hidden="true" />
                    <h3 className="mt-5 text-lg font-bold text-[#16a34a]">
                      {value.title}
                    </h3>
                    <p className="mt-3 text-sm leading-6 text-slate-700">
                      {value.text}
                    </p>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section className="bg-slate-50 px-6 py-20 lg:px-0">
          <div className="mx-auto grid max-w-[1160px] gap-10 rounded-[28px] border border-slate-200 bg-white p-8 shadow-sm md:p-10 lg:grid-cols-[0.42fr_0.58fr]">
            <SectionIntro
              align="left"
              eyebrow="Unsere Philosophie"
              title="Robuste Industrie-KI entsteht nicht durch Hype."
            />
            <div className="grid gap-4">
              {philosophy.map((item) => (
                <div
                  key={item}
                  className="flex gap-4 rounded-2xl border border-slate-200 bg-slate-50 p-5"
                >
                  <Check className="mt-1 h-5 w-5 shrink-0 text-[#16a34a]" />
                  <p className="text-[15px] leading-7 text-slate-700">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="relative isolate overflow-hidden px-6 py-24 lg:px-0">
          <div className="absolute inset-0">
            <TextureFill
              src="/tissue2.jpeg"
              className="scale-125 opacity-20 blur-[1px] mix-blend-multiply"
            />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_30%,rgba(22,163,74,0.18),transparent_34%),linear-gradient(135deg,rgba(255,255,255,0.94),rgba(248,250,252,0.96)_45%,rgba(240,253,244,0.84))]" />
          </div>
          <div className="relative z-10 mx-auto max-w-[980px] text-center">
            <p className="text-[13px] font-bold uppercase tracking-[0.18em] text-[#16a34a]">
              Industrial Intelligence
            </p>
            <h2 className="mt-5 text-[40px] font-bold leading-tight tracking-[-0.03em] text-slate-950 sm:text-[56px]">
              Die Zukunft der Produktion entsteht dort, wo Wissen, Prozesse und
              KI zusammenkommen.
            </h2>
            <p className="mx-auto mt-6 max-w-[700px] text-[17px] leading-8 text-slate-700">
              Wir bauen KIAN für Unternehmen, die Produktionswissen nicht nur
              dokumentieren, sondern im operativen Alltag nutzbar machen wollen.
            </p>
          </div>
        </section>

        <section className="px-6 py-20 lg:px-0">
          <div className="mx-auto max-w-[1160px]">
            <SectionIntro
              eyebrow="Vertrauen und Sicherheit"
              title="Entwickelt für kontrollierte industrielle Umgebungen."
              text="Datensicherheit, Integrationsfähigkeit und Nachvollziehbarkeit sind keine Extras, sondern Grundbedingungen für KI in der Produktion."
            />
            <div className="mt-12 grid gap-5 md:grid-cols-3">
              {securityItems.map((item) => {
                const Icon = item.icon;
                return (
                  <article
                    key={item.title}
                    className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm"
                  >
                    <Icon className="h-8 w-8 text-[#16a34a]" aria-hidden="true" />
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

        <section className="bg-slate-50 px-6 py-20 lg:px-0">
          <div className="mx-auto max-w-[1160px]">
            <SectionIntro
              eyebrow="Team und Kompetenzbereiche"
              title="Keine Insellösung. Ein interdisziplinärer Produktansatz."
              text="Statt künstlicher Team-Inszenierung zeigen wir die Kompetenzbereiche, die KIAN prägen."
            />
            <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
              {competenceAreas.map((area) => (
                <div
                  key={area}
                  className="flex min-h-[118px] flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:border-green-200 hover:shadow-lg hover:shadow-slate-950/10"
                >
                  <Blocks className="h-6 w-6 text-[#16a34a]" />
                  <p className="mt-5 text-sm font-bold leading-6 text-slate-950">
                    {area}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="relative isolate overflow-hidden px-6 py-20 text-center lg:px-0">
          <div className="absolute inset-0">
            <TextureFill
              src="/tissue.jpeg"
              className="scale-125 opacity-16 blur-[1px] mix-blend-multiply"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-white/92 via-white/96 to-white" />
          </div>
          <div className="relative z-10 mx-auto max-w-[760px]">
            <Sparkles className="mx-auto h-10 w-10 text-[#16a34a]" />
            <h2 className="mt-5 text-[34px] font-bold tracking-[-0.02em] text-slate-950 sm:text-[44px]">
              Lassen Sie uns gemeinsam Produktionswissen nutzbar machen.
            </h2>
            <p className="mt-4 text-[17px] leading-8 text-slate-700">
              Wir zeigen Ihnen, wie KIAN industrielle Abläufe, Datenquellen und
              Erfahrungswissen in eine belastbare KI-Erfahrung übersetzt.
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
                Gespräch vereinbaren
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
              "@type": "AboutPage",
              name: "Über uns - Giantonix KIAN",
              url: "https://giantonix.de/ueber-uns/",
              publisher: {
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
