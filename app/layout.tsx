import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "Yodha Club — Chapter 01: Choose Your Yodha",
  description:
    "Three warriors enter the modern world. Ancient stories. Anime energy. Heavyweight tees.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-ink font-body text-cream antialiased">{children}</body>
    </html>
  );
}
