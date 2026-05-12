"use client";

import {
  createContext,
  type FormEvent,
  type ReactNode,
  useContext,
  useState,
} from "react";
import { X } from "lucide-react";

type DemoRequestContextValue = {
  open: () => void;
};

const DemoRequestContext = createContext<DemoRequestContextValue | null>(null);

function useDemoRequest() {
  const context = useContext(DemoRequestContext);

  if (!context) {
    throw new Error("DemoRequestButton must be used inside DemoRequestProvider");
  }

  return context;
}

export function DemoRequestProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  function open() {
    setIsSubmitted(false);
    setIsOpen(true);
  }

  function close() {
    setIsOpen(false);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsSubmitted(true);
  }

  return (
    <DemoRequestContext.Provider value={{ open }}>
      {children}
      <div
        className={`fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/60 px-4 backdrop-blur-sm transition-opacity duration-200 ${
          isOpen
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none opacity-0"
        }`}
        aria-hidden={!isOpen}
        onMouseDown={close}
      >
        <div
          aria-modal="true"
          role="dialog"
          aria-labelledby="demo-request-title"
          className={`relative max-h-[90vh] w-full max-w-[560px] overflow-y-auto rounded-2xl bg-white p-7 text-slate-950 shadow-2xl transition-all duration-200 sm:p-8 ${
            isOpen ? "translate-y-0 scale-100" : "translate-y-3 scale-95"
          }`}
          onMouseDown={(event) => event.stopPropagation()}
        >
          <button
            type="button"
            aria-label="Schließen"
            onClick={close}
            className="absolute right-5 top-5 inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 text-slate-500 transition hover:border-green-600 hover:text-green-700"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>

          <div className="pr-10">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#16a34a]">
              KIAN Demo
            </p>
            <h2
              id="demo-request-title"
              className="mt-3 text-3xl font-bold tracking-[-0.02em]"
            >
              Demo anfordern
            </h2>
            <p className="mt-4 text-sm leading-6 text-slate-700">
              Erhalten Sie Zugang zu KIAN und testen Sie die Plattform selbst.
              Nach Ihrer Anfrage erhalten Sie einen persönlichen Zugangscode
              sowie Login-Daten.
            </p>
          </div>

          {isSubmitted ? (
            <div className="mt-7 rounded-xl border border-green-200 bg-green-50 p-5 text-sm font-semibold leading-6 text-green-800">
              Vielen Dank! Wir melden uns in Kürze mit Ihren Zugangsdaten.
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-7 grid gap-4">
              <label className="grid gap-2 text-sm font-semibold text-slate-800">
                Name
                <input
                  required
                  name="name"
                  className="min-h-12 rounded-lg border border-slate-300 px-4 text-sm font-normal outline-none transition focus:border-[#16a34a] focus:ring-4 focus:ring-green-100"
                />
              </label>
              <label className="grid gap-2 text-sm font-semibold text-slate-800">
                Unternehmen
                <input
                  required
                  name="company"
                  className="min-h-12 rounded-lg border border-slate-300 px-4 text-sm font-normal outline-none transition focus:border-[#16a34a] focus:ring-4 focus:ring-green-100"
                />
              </label>
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="grid gap-2 text-sm font-semibold text-slate-800">
                  E-Mail
                  <input
                    required
                    type="email"
                    name="email"
                    className="min-h-12 rounded-lg border border-slate-300 px-4 text-sm font-normal outline-none transition focus:border-[#16a34a] focus:ring-4 focus:ring-green-100"
                  />
                </label>
                <label className="grid gap-2 text-sm font-semibold text-slate-800">
                  Telefonnummer
                  <input
                    required
                    type="tel"
                    name="phone"
                    className="min-h-12 rounded-lg border border-slate-300 px-4 text-sm font-normal outline-none transition focus:border-[#16a34a] focus:ring-4 focus:ring-green-100"
                  />
                </label>
              </div>
              <label className="grid gap-2 text-sm font-semibold text-slate-800">
                Nachricht <span className="font-normal text-slate-500">Optional</span>
                <textarea
                  name="message"
                  rows={4}
                  className="resize-none rounded-lg border border-slate-300 px-4 py-3 text-sm font-normal outline-none transition focus:border-[#16a34a] focus:ring-4 focus:ring-green-100"
                />
              </label>
              <button
                type="submit"
                className="mt-2 inline-flex min-h-[52px] items-center justify-center rounded-lg bg-[#16a34a] px-7 text-sm font-semibold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-green-700 hover:shadow-lg hover:shadow-green-700/20"
              >
                Demo anfordern
              </button>
            </form>
          )}
        </div>
      </div>
    </DemoRequestContext.Provider>
  );
}

export function DemoRequestButton({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const { open } = useDemoRequest();

  return (
    <button type="button" onClick={open} className={className}>
      {children}
    </button>
  );
}
