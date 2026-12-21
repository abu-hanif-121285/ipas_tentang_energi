import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "ENERGY ROBOT ADVENTURE — Misi Penjelajah Energi",
  description: "Game edukasi IPAS kelas 6 tentang energi: jelajahi zona, pelajari materi, eksperimen di laboratorium, dan jadilah Energy Master!",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="id">
      <body className="antialiased">{children}</body>
    </html>
  );
}
