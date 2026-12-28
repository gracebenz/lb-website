import Link from "next/link";
import { RESUME_URL, LINKEDIN_URL } from "./links";

// The new home page: big name, big Resume / LinkedIn buttons,
// and two large links to the Written Works and Visual Projects pages.
const sections = [
  { href: "/works", title: "Written Works", blurb: "Essays, research & policy papers" },
  { href: "/projects", title: "Visual Projects", blurb: "Presentations & visual work" },
];

// A small "↗" arrow drawn as an icon, so iPhones don't swap it for an emoji.
function ExternalArrow() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 12 12"
      className="w-[1em] h-[1em] shrink-0"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M3.5 8.5 8.5 3.5M4.5 3.5h4v4" />
    </svg>
  );
}

export default function Home() {
  return (
    <div className="flex flex-col">
      {/* On phones the space above the name matches the space above each panel heading */}
      <section className="px-6 md:px-12 pt-12 md:pt-24 pb-12 md:pb-16">
        <h1
          className="text-[19.1vw] md:text-[13.1vw] leading-[0.85] font-bold uppercase tracking-tight"
          // The negative margin cancels the font's built-in space before the "L",
          // so the name lines up with the text and buttons below it.
          style={{ fontFamily: "var(--font-display)", color: "var(--ink)", marginLeft: "-0.053em" }}
        >
          Lian Benz
        </h1>

        {/* Short line about Lian, under the name */}
        <p
          className="mt-5 md:mt-6 text-sm md:text-xl tracking-[0.25em] uppercase"
          style={{ fontFamily: "var(--font-body)", color: "var(--ink-mid)" }}
        >
          NYU Gallatin{" "}
          {/* Orange dot drawn as a small circle so its size is easy to control */}
          <span
            aria-hidden="true"
            className="inline-block rounded-full align-middle"
            style={{ width: "0.22em", height: "0.22em", background: "var(--d-orange)", margin: "-0.1em 0.38em 0 0.13em" }}
          />{" "}
          Class of 2031
        </p>

        <div className="mt-8 md:mt-10 flex flex-wrap gap-4">
          <a
            href={RESUME_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2.5 leading-none text-xs md:text-sm tracking-[0.25em] uppercase font-semibold px-6 py-3.5 rounded-full transition-opacity hover:opacity-80"
            style={{ fontFamily: "var(--font-body)", background: "var(--d-gold)", color: "var(--coffee-bean)" }}
          >
            {/* The negative margin cancels the extra letter spacing after the last letter, so the label is truly centered */}
            <span className="btn-label" style={{ marginRight: "-0.25em" }}>Resume</span>
            <ExternalArrow />
          </a>
          <a
            href={LINKEDIN_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2.5 leading-none text-xs md:text-sm tracking-[0.25em] uppercase font-semibold px-6 py-3.5 rounded-full border-2 transition-opacity hover:opacity-80"
            style={{ fontFamily: "var(--font-body)", borderColor: "var(--ink)", color: "var(--ink)" }}
          >
            {/* The negative margin cancels the extra letter spacing after the last letter, so the label is truly centered */}
            <span className="btn-label" style={{ marginRight: "-0.25em" }}>LinkedIn</span>
            <ExternalArrow />
          </a>
        </div>
      </section>

      {/* On phones there is a line above the panels; on computers only the line between them (see below) */}
      <section className="grid grid-cols-1 md:grid-cols-2 border-t md:border-t-0" style={{ borderColor: "var(--rule)" }}>
        {/* On phones the bottom padding is 7px more than the top, because the heading font leaves extra room
            above its capitals; this makes the blue space above and below each panel's content look the same. */}
        {sections.map((s, i) => (
          <Link
            key={s.href}
            href={s.href}
            className={`group flex flex-col justify-between gap-12 px-6 md:px-12 pt-12 pb-[55px] md:py-16 transition-colors hover:bg-[var(--d-card)] ${
              i === 0 ? "border-b md:border-b-0 md:border-r" : ""
            }`}
            style={{ borderColor: "var(--rule)" }}
          >
            <h2
              className="text-[11.3vw] md:text-[4.8vw] leading-none font-bold uppercase tracking-tight transition-transform duration-200 origin-left group-hover:scale-[1.03]"
              style={{ fontFamily: "var(--font-display)", color: "var(--ink)" }}
            >
              {s.title}
            </h2>
            {/* Triangle is lined up with the middle of the description line */}
            <div className="flex items-center justify-between gap-6">
              {/* Grows a little on hover, together with the heading and the triangle */}
              <p
                className="btn-label text-[0.8125rem] md:text-sm tracking-[0.25em] uppercase transition-transform duration-200 origin-left group-hover:scale-[1.03]"
                style={{ fontFamily: "var(--font-body)", color: "var(--ink-mid)" }}
              >
                {s.blurb}
              </p>
              {/* Solid orange triangle, drawn as an icon so iPhones don't turn it into an emoji */}
              <svg
                aria-hidden="true"
                viewBox="0 0 12 14"
                className="w-7 h-8 md:w-[2.125rem] md:h-10 mr-2 md:mr-3 shrink-0 transition-transform duration-200 group-hover:translate-x-2"
              >
                <path d="M1 1 11 7 1 13Z" fill="var(--d-orange)" />
              </svg>
            </div>
          </Link>
        ))}
      </section>
    </div>
  );
}
