"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { RESUME_URL, LINKEDIN_URL } from "./links";

// Top bar shown on every page except the home page (which has its own big version).
export function SiteHeader() {
  const pathname = usePathname();
  if (pathname === "/") return null;

  const navLink = (href: string, label: string) => {
    const active = pathname === href || pathname.startsWith(href + "/");
    return (
      <Link
        href={href}
        className="tracking-[0.2em] uppercase font-medium transition-opacity hover:opacity-70"
        style={{ fontSize: "0.625rem", color: active ? "var(--d-gold)" : "var(--ink-mid)" }}
      >
        {label}
      </Link>
    );
  };

  // Extra left padding balances the letter spacing after the last letter, so labels are centered.
  const pill = "inline-flex items-center justify-center tracking-[0.2em] uppercase font-medium pl-[calc(1rem+0.2em)] pr-4 py-1.5 rounded-full border transition-colors hover:opacity-70";

  return (
    <header
      className="px-6 md:px-12 py-5 flex flex-wrap items-center justify-between gap-4 border-b"
      style={{ borderColor: "var(--rule)", fontFamily: "var(--font-body)" }}
    >
      <div className="flex items-center gap-6">
        <Link href="/" className="tracking-[0.2em] uppercase font-bold transition-opacity hover:opacity-70" style={{ fontSize: "0.75rem", color: "var(--ink)" }}>
          Lian Benz
        </Link>
        {navLink("/works", "Written Works")}
        {navLink("/projects", "Visual Projects")}
      </div>
      <div className="flex items-center gap-3">
        <a href={RESUME_URL} target="_blank" rel="noopener noreferrer" className={pill}
          style={{ fontSize: "0.625rem", borderColor: "var(--rule)", color: "var(--ink-mid)" }}>
          Resume
        </a>
        <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" className={pill}
          style={{ fontSize: "0.625rem", borderColor: "var(--rule)", color: "var(--ink-mid)" }}>
          LinkedIn
        </a>
      </div>
    </header>
  );
}
