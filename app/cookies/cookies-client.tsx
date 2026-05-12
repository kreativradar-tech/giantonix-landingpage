"use client";

import { useMemo, useState } from "react";
import { Check, Cookie, EyeOff, Film, BarChart3, ShieldCheck } from "lucide-react";

type CookieKey = "essential" | "statistics" | "marketing" | "media";

type CookieState = Record<CookieKey, boolean>;

const initialState: CookieState = {
  essential: true,
  statistics: false,
  marketing: false,
  media: false,
};

const categories: Array<{
  key: CookieKey;
  title: string;
  description: string;
  icon: typeof Cookie;
}> = [
  {
    key: "essential",
    title: "Essenziell",
    description:
      "Ermöglicht die Grundfunktionen der Website, Sicherheit und Formularübermittlung. Diese Cookies sind immer aktiv.",
    icon: ShieldCheck,
  },
  {
    key: "statistics",
    title: "Statistik",
    description:
      "Hilft beim Verständnis von Seitennutzung und Performance, wird aber erst nach Zustimmung aktiviert.",
    icon: BarChart3,
  },
  {
    key: "marketing",
    title: "Marketing",
    description:
      "Dient der Reichweitenmessung und zielgerichteten Ansprache. Wird auf dieser Seite standardmäßig nicht geladen.",
    icon: EyeOff,
  },
  {
    key: "media",
    title: "Externe Medien",
    description:
      "Steuert eingebettete Inhalte von Drittanbietern, falls solche später ergänzt werden.",
    icon: Film,
  },
];

function Switch({
  checked,
  disabled,
  onClick,
  label,
}: {
  checked: boolean;
  disabled?: boolean;
  onClick: () => void;
  label: string;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      disabled={disabled}
      onClick={onClick}
      className={`inline-flex h-8 w-14 items-center rounded-full border px-1 transition ${
        checked
          ? "border-[#16a34a] bg-[#16a34a]"
          : "border-slate-300 bg-slate-200"
      } ${disabled ? "cursor-not-allowed opacity-50" : "hover:shadow-sm"}`}
    >
      <span
        className={`h-6 w-6 rounded-full bg-white shadow transition ${
          checked ? "translate-x-6" : "translate-x-0"
        }`}
      />
    </button>
  );
}

export default function CookiesPageClient() {
  const [state, setState] = useState<CookieState>(initialState);
  const [message, setMessage] = useState("");

  const activeLabels = useMemo(
    () =>
      categories
        .filter((item) => state[item.key])
        .map((item) => item.title)
        .join(", "),
    [state]
  );

  const setAllOptional = (enabled: boolean) => {
    setState({
      essential: true,
      statistics: enabled,
      marketing: enabled,
      media: enabled,
    });
  };

  const handleSave = (nextState: CookieState = state) => {
    setState(nextState);
    setMessage("Einstellungen gespeichert.");
  };

  return (
    <section className="px-6 py-16 lg:px-0">
      <div className="mx-auto max-w-[1160px]">
        <div className="rounded-[28px] border border-slate-200 bg-slate-50 p-6 shadow-sm md:p-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-[760px]">
              <p className="text-[13px] font-bold uppercase tracking-[0.18em] text-[#16a34a]">
                Cookie-Einstellungen
              </p>
              <h2 className="mt-4 text-[34px] font-bold tracking-[-0.02em] text-slate-950 sm:text-[42px]">
                Transparente Zustimmung für technisch notwendige und optionale
                Cookies.
              </h2>
              <p className="mt-4 text-[16px] leading-8 text-slate-700">
                Es werden standardmäßig nur technisch notwendige Cookies
                geladen. Alle weiteren Kategorien werden erst nach Ihrer
                Entscheidung aktiviert.
              </p>
            </div>
            <div className="rounded-2xl border border-green-200 bg-white px-4 py-3 text-sm text-slate-700 shadow-sm">
              Aktiver Status:{` `}
              <span className="font-semibold text-slate-950">
                {activeLabels || "Nur essenzielle Cookies"}
              </span>
            </div>
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {categories.map((category) => {
              const Icon = category.icon;
              const checked = state[category.key];
              const disabled = category.key === "essential";

              return (
                <article
                  key={category.key}
                  className="rounded-[24px] border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-xl hover:shadow-slate-950/10"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-start gap-4">
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-green-50 text-[#16a34a]">
                        <Icon className="h-6 w-6" aria-hidden="true" />
                      </div>
                      <div>
                        <h3 className="text-[18px] font-bold text-[#16a34a]">
                          {category.title}
                        </h3>
                        <p className="mt-2 text-sm leading-6 text-slate-700">
                          {category.description}
                        </p>
                      </div>
                    </div>
                    <Switch
                      checked={checked}
                      disabled={disabled}
                      onClick={() =>
                        !disabled &&
                        setState((current) => ({
                          ...current,
                          [category.key]: !current[category.key],
                        }))
                      }
                      label={category.title}
                    />
                  </div>
                </article>
              );
            })}
          </div>

          <div className="mt-8 grid gap-5 lg:grid-cols-[1fr_auto]">
            <div className="rounded-[24px] border border-slate-200 bg-white p-6">
              <h3 className="text-lg font-semibold text-slate-950">
                Consent-first Logik
              </h3>
              <p className="mt-3 text-sm leading-7 text-slate-700">
                Technisch notwendige Cookies werden für den Betrieb der Seite
                benötigt. Statistik, Marketing und externe Medien bleiben
                deaktiviert, bis Sie sie explizit freigeben.
              </p>
              {message ? (
                <div className="mt-4 rounded-2xl border border-green-200 bg-green-50 px-4 py-3 text-sm font-medium text-green-800">
                  {message}
                </div>
              ) : null}
            </div>

            <div className="flex flex-col gap-3 sm:flex-row lg:flex-col lg:justify-end">
              <button
                type="button"
                onClick={() => {
                  setAllOptional(true);
                  handleSave({
                    essential: true,
                    statistics: true,
                    marketing: true,
                    media: true,
                  });
                }}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-[6px] bg-[#16a34a] px-6 text-sm font-semibold text-white shadow-sm transition hover:bg-green-700"
              >
                Akzeptieren
                <Check className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() =>
                  handleSave({
                    essential: true,
                    statistics: false,
                    marketing: false,
                    media: false,
                  })
                }
                className="inline-flex min-h-[48px] items-center justify-center rounded-[6px] border border-slate-300 bg-white px-6 text-sm font-semibold text-slate-950 transition hover:border-green-600 hover:text-green-700"
              >
                Ablehnen
              </button>
              <button
                type="button"
                onClick={() => handleSave()}
                className="inline-flex min-h-[48px] items-center justify-center rounded-[6px] border border-slate-300 bg-slate-950 px-6 text-sm font-semibold text-white transition hover:bg-slate-800"
              >
                Speichern
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
