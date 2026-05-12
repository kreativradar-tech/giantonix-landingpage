import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Giantonix KIAN",
    template: "%s - Giantonix KIAN",
  },
  description:
    "Giantonix KIAN verbindet industrielle Daten, Produktionswissen und KI für messbare Effizienz.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="de" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
