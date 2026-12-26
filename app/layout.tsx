import type { Metadata } from "next";
import { Saira, Inter } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "./site-header";
import { CurrentYear } from "./current-year";
import { CONTACT_EMAIL } from "./links";

// Heading font: Saira, set slightly narrow (82% width, see globals.css).
const saira = Saira({
  variable: "--font-display",
  subsets: ["latin"],
  axes: ["wdth"],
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
    <html lang="en" className={`${saira.variable} ${inter.variable}`}>
      <body className="min-h-screen flex flex-col" style={{ background: "var(--background)", color: "var(--ink)" }}>
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <footer
          className="px-6 md:px-12 py-6 text-xs tracking-widest uppercase border-t flex flex-wrap items-center justify-between gap-4"
          style={{ borderColor: "var(--rule)", color: "var(--ink-mid)", fontFamily: "var(--font-body)" }}
        >
          <span>© <CurrentYear /> Lian Benz</span>
          {/* Gold outline button with slightly softened corners */}
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="inline-flex items-center gap-2 leading-none font-semibold tracking-[0.22em] px-4 py-2.5 rounded-[3px] border-[1.5px] border-[var(--d-gold)] text-[var(--d-gold)] transition-colors hover:bg-[var(--d-gold)] hover:text-[var(--background)]"
          >
            <span>Email me</span>
            {/* The negative margin cancels the letter spacing after the arrow, so the label is centered */}
            <span aria-hidden="true" style={{ marginRight: "-0.22em" }}>→</span>
          </a>
        </footer>
      </body>
    </html>
  );
}
