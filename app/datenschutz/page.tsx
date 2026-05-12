import type { Metadata } from "next";
import Link from "next/link";
import { LegalIntro, LegalPageFrame, LegalPill, SectionCard } from "../legal-shell";
import { ShieldCheck, Lock, Users, Database, Mail } from "lucide-react";

export const metadata: Metadata = {
  metadataBase: new URL("https://giantonix.de"),
  title: "Datenschutz - Giantonix KIAN",
  description:
    "Datenschutzerklärung für die KIAN Website von Giantonix mit Consent-first Struktur und klaren Informationen zur Datenverarbeitung.",
  robots: {
    index: false,
    follow: true,
  },
  alternates: {
    canonical: "https://giantonix.de/datenschutz/",
  },
  openGraph: {
    title: "Datenschutz - Giantonix KIAN",
    description:
      "Datenschutzerklärung mit klarer Beschreibung von Datenverarbeitung, Cookies, Hosting und Betroffenenrechten.",
    url: "https://giantonix.de/datenschutz/",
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

const toc = [
  { id: "verantwortlicher", label: "Verantwortlicher" },
  { id: "daten", label: "Datenverarbeitung" },
  { id: "cookies", label: "Cookies und Consent" },
  { id: "demo", label: "Demo-Anfragen" },
  { id: "logs", label: "Server-Logs" },
  { id: "hosting", label: "Hosting und Sicherheit" },
  { id: "rechte", label: "Rechte der Nutzer" },
  { id: "speicherung", label: "Speicherdauer" },
];

function Callout({
  icon: Icon,
  title,
  text,
}: {
  icon: typeof ShieldCheck;
  title: string;
  text: string;
}) {
  return (
    <div className="rounded-2xl border border-green-200 bg-green-50/70 p-5">
      <div className="flex items-start gap-4">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-[#16a34a] shadow-sm">
          <Icon className="h-5 w-5" aria-hidden="true" />
        </div>
        <div>
          <h3 className="text-[16px] font-semibold text-slate-950">{title}</h3>
          <p className="mt-2 text-sm leading-7 text-slate-700">{text}</p>
        </div>
      </div>
    </div>
  );
}

export default function DatenschutzPage() {
  return (
    <LegalPageFrame>
      <LegalIntro
        eyebrow="Rechtliches"
        title="Datenschutzerklärung"
        text="Diese Datenschutzerklärung beschreibt die Verarbeitung personenbezogener Daten auf der KIAN Website in einer klaren Consent-first Struktur."
      />

      <section className="px-6 py-16 lg:px-0">
        <div className="mx-auto grid max-w-[1160px] gap-8 lg:grid-cols-[250px_1fr]">
          <aside className="lg:sticky lg:top-8 lg:self-start">
            <div className="rounded-[24px] border border-slate-200 bg-slate-50 p-6 shadow-sm">
              <LegalPill>Inhalt</LegalPill>
              <nav className="mt-5 space-y-3 text-sm font-medium text-slate-700">
                {toc.map((item) => (
                  <Link
                    key={item.id}
                    href={`#${item.id}`}
                    className="block rounded-xl px-3 py-2 transition hover:bg-white hover:text-[#16a34a]"
                  >
                    {item.label}
                  </Link>
                ))}
              </nav>
              <div className="mt-6 rounded-2xl border border-green-200 bg-white p-4">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#16a34a]">
                  Consent-first
                </p>
                <p className="mt-2 text-sm leading-6 text-slate-700">
                  Es werden keine Analyse- oder Marketingdienste ohne
                  Zustimmung geladen.
                </p>
              </div>
            </div>
          </aside>

          <div className="space-y-6">
            <SectionCard id="verantwortlicher" title="1. Verantwortlicher">
              <p>
                Verantwortlich für die Verarbeitung personenbezogener Daten auf
                dieser Website ist Giantonix KIAN. Die konkreten Kontaktdaten
                und Registerangaben werden im Impressum ausgewiesen.
              </p>
              <p>
                Für Datenschutzanfragen, Auskunftsersuchen oder Widerrufe kann
                die im Impressum genannte Kontaktadresse verwendet werden.
              </p>
            </SectionCard>

            <SectionCard id="daten" title="2. Erhebung und Verarbeitung personenbezogener Daten">
              <p>
                Wir verarbeiten personenbezogene Daten nur, soweit dies für den
                Betrieb der Website, die Kommunikation mit Interessenten und die
                Bearbeitung von Demo-Anfragen erforderlich ist.
              </p>
              <p>
                Dazu gehören insbesondere Angaben aus Formularen, technische
                Informationen aus Logfiles sowie Inhalte, die Sie freiwillig
                übermitteln.
              </p>
            </SectionCard>

            <Callout
              icon={ShieldCheck}
              title="Analyse- und Marketingdienste erst nach Zustimmung"
              text="Die Website ist auf Consent-first ausgelegt. Analyse- oder Marketingdienste werden nicht geladen, solange keine ausdrückliche Zustimmung vorliegt."
            />

            <SectionCard id="cookies" title="3. Cookies und Consent">
              <p>
                Cookies werden ausschließlich im Rahmen der geltenden
                Datenschutzvorgaben eingesetzt. Technisch notwendige Cookies
                dienen der Basisfunktion der Website und bleiben aktiv.
              </p>
              <p>
                Optionale Cookies für Statistik, Marketing oder externe Medien
                werden nur nach aktiver Entscheidung geladen und können jederzeit
                widerrufen werden.
              </p>
            </SectionCard>

            <SectionCard id="demo" title="4. Kontaktformular und Demo-Anfragen">
              <p>
                Wenn Sie eine Demo anfordern oder das Kontaktformular nutzen,
                verarbeiten wir die von Ihnen angegebenen Daten zur
                Bearbeitung Ihrer Anfrage und zur anschließenden Kommunikation.
              </p>
              <p>
                Rechtsgrundlage ist regelmäßig die Durchführung vorvertraglicher
                Maßnahmen oder Ihre Einwilligung, sofern diese abgefragt wurde.
              </p>
            </SectionCard>

            <SectionCard id="logs" title="5. Server-Logfiles">
              <p>
                Beim Aufruf der Website können technische Zugriffsdaten in
                Server-Logfiles erfasst werden. Dazu gehören unter anderem
                IP-Adresse, Datum und Uhrzeit des Zugriffs, aufgerufene Seite,
                Browsertyp und Betriebssystem.
              </p>
              <p>
                Die Speicherung erfolgt zur Gewährleistung eines sicheren und
                stabilen Betriebs sowie zur Fehleranalyse.
              </p>
            </SectionCard>

            <SectionCard id="hosting" title="6. Hosting und Sicherheit">
              <p>
                Die Website wird bei einem professionellen Hosting-Anbieter
                betrieben. Dabei setzen wir technische und organisatorische
                Maßnahmen ein, um Daten gegen Verlust, Manipulation und
                unbefugten Zugriff zu schützen.
              </p>
              <p>
                Dazu zählen unter anderem TLS-Verschlüsselung, restriktive
                Zugriffsrechte und die Beschränkung personenbezogener Daten auf
                das notwendige Maß.
              </p>
            </SectionCard>

            <SectionCard id="rechte" title="7. Rechte der Nutzer">
              <div className="grid gap-4 md:grid-cols-2">
                {[
                  {
                    icon: Users,
                    title: "Auskunft",
                    text: "Sie können Auskunft über die zu Ihrer Person gespeicherten Daten verlangen.",
                  },
                  {
                    icon: Database,
                    title: "Berichtigung und Löschung",
                    text: "Sie können unrichtige Daten berichtigen oder die Löschung beantragen, soweit keine Aufbewahrungspflichten bestehen.",
                  },
                  {
                    icon: Lock,
                    title: "Einschränkung und Widerspruch",
                    text: "Sie können die Verarbeitung in bestimmten Fällen einschränken oder ihr widersprechen.",
                  },
                  {
                    icon: Mail,
                    title: "Widerruf",
                    text: "Eine erteilte Einwilligung kann jederzeit mit Wirkung für die Zukunft widerrufen werden.",
                  },
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <article
                      key={item.title}
                      className="rounded-2xl border border-slate-200 bg-slate-50 p-5"
                    >
                      <Icon className="h-7 w-7 text-[#16a34a]" aria-hidden="true" />
                      <h3 className="mt-4 text-lg font-semibold text-slate-950">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-sm leading-6 text-slate-700">
                        {item.text}
                      </p>
                    </article>
                  );
                })}
              </div>
            </SectionCard>

            <SectionCard id="speicherung" title="8. Speicherdauer und Löschung">
              <p>
                Personenbezogene Daten werden nur so lange gespeichert, wie es
                für den jeweiligen Zweck erforderlich ist oder gesetzliche
                Aufbewahrungsfristen bestehen.
              </p>
              <p>
                Danach werden die Daten gelöscht oder anonymisiert, soweit keine
                weiteren rechtlichen Gründe für eine Speicherung bestehen.
              </p>
            </SectionCard>

            <SectionCard title="9. Änderungen dieser Erklärung">
              <p>
                Wir behalten uns vor, diese Datenschutzerklärung bei rechtlichen
                oder technischen Änderungen anzupassen. Die jeweils aktuelle
                Version ist jederzeit auf dieser Website abrufbar.
              </p>
            </SectionCard>
          </div>
        </div>
      </section>
    </LegalPageFrame>
  );
}
