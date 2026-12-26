import type { Metadata } from "next";
import { Barlow, Inter } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "./site-header";
import { CurrentYear } from "./current-year";
import { CONTACT_EMAIL } from "./links";

// Heading font: Barlow (squarer letters than the earlier Barlow Condensed).
const barlow = Barlow({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["600", "700"],
});

const inter = Inter({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["300", "400", "500"],
});

export const metadata: Metadata = {
  title: "Lian Benz",
  description: "Essays and published works by Lian Benz.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${barlow.variable} ${inter.variable}`}>
      <body className="min-h-screen flex flex-col" style={{ background: "var(--background)", color: "var(--ink)" }}>
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <footer
          className="px-6 md:px-12 py-6 text-xs tracking-widest uppercase border-t flex flex-wrap items-center justify-between gap-4"
          style={{ borderColor: "var(--rule)", color: "var(--ink-mid)", fontFamily: "var(--font-body)" }}
        >
          <span>© <CurrentYear /> Lian Benz</span>
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="transition-opacity hover:opacity-70"
            style={{ color: "var(--d-gold)" }}
          >
            Email me →
          </a>
        </footer>
      </body>
    </html>
  );
}
