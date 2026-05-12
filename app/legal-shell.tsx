import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { DemoRequestButton, DemoRequestProvider } from "./demo-request";

const navItems = [
  { label: "Produkt", href: "/produkt" },
  { label: "Lösungen", href: "/#loesung" },
  { label: "Über uns", href: "/#proof" },
];

const legalLinks = [
  { label: "Impressum", href: "/impressum/" },
  { label: "Datenschutz", href: "/datenschutz/" },
  { label: "Nutzungsbedingungen", href: "/nutzungsbedingungen/" },
  { label: "Cookie-Einstellungen", href: "/cookies/" },
];

export function LegalPageFrame({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <DemoRequestProvider>
      <div className="min-h-screen bg-white text-slate-950">
        <header className="mx-auto flex h-[112px] max-w-[1160px] items-center justify-between px-6 font-sans lg:px-0">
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
                className="flex min-h-12 items-center whitespace-nowrap transition-colors hover:text-[#16a34a]"
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <DemoRequestButton className="inline-flex min-h-[54px] items-center justify-center rounded-[7px] bg-[#16a34a] px-9 text-[15px] font-semibold text-white shadow-sm shadow-green-700/10 transition hover:-translate-y-0.5 hover:bg-green-700 hover:shadow-lg hover:shadow-green-700/20">
            Demo anfordern
          </DemoRequestButton>
        </header>

        <main>{children}</main>

        <footer className="border-t border-slate-200 bg-white px-6 py-10 lg:px-0">
          <div className="mx-auto flex max-w-[1160px] flex-col gap-6 text-sm text-slate-600 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="font-bold text-slate-950">Giantonix KIAN</p>
              <p className="mt-1">AI Powering Production.</p>
            </div>
            <nav aria-label="Rechtliches" className="flex flex-wrap gap-5">
              {legalLinks.map((item) => (
                <Link key={item.label} href={item.href} className="hover:text-[#16a34a]">
                  {item.label}
                </Link>
              ))}
              <a href="mailto:kontakt@giantonix.de" className="hover:text-[#16a34a]">
                Kontakt
              </a>
            </nav>
            <p>&copy; 2026 Giantonix. Alle Rechte vorbehalten.</p>
          </div>
        </footer>
      </div>
    </DemoRequestProvider>
  );
}

export function SectionCard({
  title,
  children,
  id,
}: {
  title: string;
  children: React.ReactNode;
  id?: string;
}) {
  return (
    <section
      id={id}
      className="rounded-[24px] border border-slate-200 bg-white p-6 shadow-sm md:p-8"
    >
      <h2 className="text-2xl font-bold tracking-[-0.02em] text-slate-950">
        {title}
      </h2>
      <div className="mt-5 space-y-4 text-[15px] leading-8 text-slate-700">
        {children}
      </div>
    </section>
  );
}

export function LegalPill({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <span className="inline-flex items-center rounded-full border border-green-200 bg-green-50 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#16a34a]">
      {children}
    </span>
  );
}

export function LegalIntro({
  eyebrow,
  title,
  text,
}: {
  eyebrow: string;
  title: string;
  text: string;
}) {
  return (
    <section className="border-b border-slate-100 px-6 py-16 lg:px-0">
      <div className="mx-auto max-w-[1160px]">
        <LegalPill>{eyebrow}</LegalPill>
        <h1 className="mt-5 max-w-[760px] text-[42px] font-bold leading-[1.05] tracking-[-0.03em] text-slate-950 sm:text-[56px]">
          {title}
        </h1>
        <p className="mt-6 max-w-[740px] text-[17px] leading-8 text-slate-700">
          {text}
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href="/#loesung"
            className="inline-flex min-h-[48px] items-center justify-center gap-3 rounded-[6px] bg-[#16a34a] px-6 text-sm font-semibold text-white shadow-sm transition hover:bg-green-700"
          >
            Zur Startseite
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <Link
            href="/produkt/"
            className="inline-flex min-h-[48px] items-center justify-center gap-3 rounded-[6px] border border-slate-300 bg-white px-6 text-sm font-semibold text-slate-950 transition hover:border-green-600 hover:text-green-700"
          >
            Produkt ansehen
          </Link>
        </div>
      </div>
    </section>
  );
}
