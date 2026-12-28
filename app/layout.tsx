import type { Metadata } from "next";
import { Barlow_Semi_Condensed, Inter } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "./site-header";
import { CurrentYear } from "./current-year";
import { CONTACT_EMAIL } from "./links";
import { RightArrowIcon } from "./icons";

// Heading font: Barlow Semi Condensed (a little wider than the earlier Barlow Condensed).
const barlow = Barlow_Semi_Condensed({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["600", "700"],
});

const inter = Inter({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["300", "400", "500"],
});

// Title, description and preview picture shown when someone shares a link to the site.
// The picture itself is app/opengraph-image.png (and twitter-image.png for X/Twitter).
export const metadata: Metadata = {
  metadataBase: new URL("https://www.lianbenz.com"),
  title: "Lian Benz",
  description: "Written works and visual projects by Lian Benz.",
  openGraph: {
    title: "Lian Benz",
    description: "Written works and visual projects by Lian Benz.",
    url: "/",
    siteName: "Lian Benz",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Lian Benz",
    description: "Written works and visual projects by Lian Benz.",
  },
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
          {/* Gold outline button with slightly softened corners */}
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="inline-flex items-center gap-2 leading-none font-semibold tracking-[0.22em] px-4 py-2.5 rounded-[3px] border-[1.5px] border-[var(--d-gold)] text-[var(--d-gold)] transition-colors hover:bg-[var(--d-gold)] hover:text-[var(--background)]"
          >
            {/* The negative margin cancels the letter spacing after the last letter, so the label and arrow are centered */}
            <span style={{ marginRight: "-0.22em" }}>Email me</span>
            <RightArrowIcon />
          </a>
        </footer>
      </body>
    </html>
  );
}
