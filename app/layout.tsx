import type { Metadata } from "next";
import { Barlow_Condensed, Inter } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "./site-header";
import { CurrentYear } from "./current-year";

const barlowCondensed = Barlow_Condensed({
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
    <html lang="en" className={`${barlowCondensed.variable} ${inter.variable}`}>
      <body className="min-h-screen flex flex-col" style={{ background: "var(--background)", color: "var(--ink)" }}>
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <footer
          className="px-6 md:px-12 py-6 text-xs tracking-widest uppercase border-t"
          style={{ borderColor: "var(--rule)", color: "var(--ink-mid)", fontFamily: "var(--font-body)" }}
        >
          © <CurrentYear /> Lian Benz
        </footer>
      </body>
    </html>
  );
}
