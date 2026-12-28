"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

// A tab in the admin top bar. The tab for the page you're on shows in gold,
// the same way the top bar on the public site does.
export default function AdminNavLink({
  href,
  label,
  also = [],
}: {
  href: string;
  label: string;
  also?: string[]; // other addresses that count as this tab
}) {
  const pathname = usePathname() ?? "";
  const active = [href, ...also].some((p) => pathname === p || pathname.startsWith(p + "/"));
  return (
    <Link
      href={href}
      className="text-xs tracking-widest uppercase transition-opacity hover:opacity-70"
      style={{ color: active ? "var(--d-gold)" : undefined }}
      aria-current={active ? "page" : undefined}
    >
      {label}
    </Link>
  );
}
