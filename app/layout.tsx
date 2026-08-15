import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Alim — Nuestra Historia",
  description: "Un pequeño lugar creado para guardar nuestros recuerdos.",
  robots: { index: false, follow: false },
  other: {
    "codex-preview": "development",
  },
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
