import Link from "next/link";
import { RESUME_URL, LINKEDIN_URL } from "./links";

// The new home page: big name, big Resume / LinkedIn buttons,
// and two large links to the Written Works and Visual Projects pages.
const sections = [
  { href: "/works", title: "Written Works", blurb: "Essays, research & policy papers" },
  { href: "/projects", title: "Visual Projects", blurb: "Presentations, explainers & design" },
];

export default function Home() {
  return (
    <div className="flex flex-col">
      <section className="px-6 md:px-12 pt-16 md:pt-24 pb-12 md:pb-16">
        <h1
          className="text-[22vw] md:text-[15vw] leading-[0.85] font-bold uppercase tracking-tight"
          style={{ fontFamily: "var(--font-display)", color: "var(--ink)" }}
        >
          Lian Benz
        </h1>

        <div className="mt-10 md:mt-12 flex flex-wrap gap-4">
          <a
            href={RESUME_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm md:text-base tracking-[0.25em] uppercase font-semibold px-8 py-4 rounded-full transition-opacity hover:opacity-80"
            style={{ fontFamily: "var(--font-body)", background: "var(--d-gold)", color: "var(--coffee-bean)" }}
          >
            Resume ↗
          </a>
          <a
            href={LINKEDIN_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm md:text-base tracking-[0.25em] uppercase font-semibold px-8 py-4 rounded-full border-2 transition-colors hover:bg-[var(--ink)] hover:text-[var(--background)]"
            style={{ fontFamily: "var(--font-body)", borderColor: "var(--ink)", color: "var(--ink)" }}
          >
            LinkedIn ↗
          </a>
        </div>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-2 border-t" style={{ borderColor: "var(--rule)" }}>
        {sections.map((s, i) => (
          <Link
            key={s.href}
            href={s.href}
            className={`group flex flex-col justify-between gap-12 px-6 md:px-12 py-12 md:py-16 transition-colors hover:bg-[var(--d-card)] ${
              i === 0 ? "border-b md:border-b-0 md:border-r" : ""
            }`}
            style={{ borderColor: "var(--rule)" }}
          >
            <h2
              className="text-[13vw] md:text-[5.5vw] leading-none font-bold uppercase tracking-tight transition-transform duration-200 origin-left group-hover:scale-[1.03]"
              style={{ fontFamily: "var(--font-display)", color: "var(--ink)" }}
            >
              {s.title}
            </h2>
            <div className="flex items-end justify-between gap-6">
              <p
                className="text-xs tracking-[0.25em] uppercase"
                style={{ fontFamily: "var(--font-body)", color: "var(--ink-mid)" }}
              >
                {s.blurb}
              </p>
              <span
                className="text-4xl md:text-5xl leading-none transition-transform duration-200 group-hover:translate-x-2"
                style={{ color: "var(--d-orange)" }}
              >
                →
              </span>
            </div>
          </Link>
        ))}
      </section>
    </div>
  );
}
