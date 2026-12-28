import { AnimatedCard } from "./animated-card";
import type { Work } from "@/lib/works";
import type { CanvaProject } from "@/lib/canva";

// Small right arrow drawn as a shape (not a text character), so it sits exactly
// in the middle of the Read / View buttons and looks the same on every device.
function RightArrow() {
  return (
    <svg aria-hidden="true" viewBox="0 0 12 12" className="w-[1em] h-[1em] shrink-0" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round">
      <path d="M1 6h10M7.5 2.5 11 6 7.5 9.5" />
    </svg>
  );
}

// The list of written works (used on /works).
export function WorksList({ works }: { works: Work[] }) {
  return (
    <div>
      {works.map((work, i) => (
        <AnimatedCard key={i} delay={i * 80}>
          <a
            href={work.href ?? "#"}
            target="_blank"
            rel="noopener noreferrer"
            className="block border-b group transition-colors duration-200 hover:bg-[var(--d-card)]"
            style={{ borderColor: "var(--rule)" }}
          >
            <div className="px-6 md:px-12 py-10 md:py-14">
              {/* Title — on phones the same size as the Visual Projects titles; bigger on computers */}
              <h2
                className="text-[1.96rem] md:text-[5.2vw] leading-none font-bold uppercase tracking-tight mb-2 md:mb-1"
                style={{ fontFamily: "var(--font-display)", color: "var(--ink)" }}
              >
                {work.title}
              </h2>
              {/* Subtitle — steel blue-gray */}
              {work.subtitle && (
                <p
                  className="text-[1.09rem] md:text-[2.2vw] leading-none font-semibold uppercase tracking-tight mb-6 md:mb-8"
                  style={{ fontFamily: "var(--font-display)", color: "var(--ink-mid)" }}
                >
                  {work.subtitle}
                </p>
              )}

              {/* Metadata — steel blue-gray */}
              <div
                className="flex flex-wrap gap-x-8 gap-y-1 text-xs tracking-widest uppercase mb-6"
                style={{ fontFamily: "var(--font-body)", color: "var(--d-orange)" }}
              >
                {/* Author is hidden on the site for now (still saved in the admin page) */}
                <span>{work.venue}</span>
                <span>{work.date}</span>
              </div>

              <div className="flex flex-col md:flex-row md:items-end gap-6 md:gap-16">
                {/* Description — soft linen */}
                <p
                  className="max-w-2xl text-sm leading-relaxed font-light"
                  style={{ fontFamily: "var(--font-body)", color: "var(--ink-mid)" }}
                >
                  {work.description}
                </p>
                {/* CTA — gold bg, prussian blue text; grows a little when pointed at */}
                <span
                  className="self-end md:self-auto shrink-0 inline-flex items-center justify-center gap-[0.75em] leading-none text-xs tracking-[0.25em] uppercase font-medium px-4 py-2.5 rounded-full transition-transform duration-200 hover:scale-[1.12]"
                  style={{ fontFamily: "var(--font-body)", background: "var(--d-gold)", color: "var(--coffee-bean)" }}
                >
                  {/* The negative margin cancels the extra letter spacing after the last letter, so the word is truly centered */}
                  <span className="btn-label" style={{ marginRight: "-0.25em" }}>Read</span>
                  <RightArrow />
                </span>
              </div>
            </div>
          </a>
        </AnimatedCard>
      ))}
    </div>
  );
}

// The grid of visual projects (used on /projects).
export function CanvaGrid({ canvaProjects }: { canvaProjects: CanvaProject[] }) {
  return (
    <div className="px-6 md:px-12 py-10 md:py-14">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {canvaProjects.map((p, i) => (
          <AnimatedCard key={p.id ?? p.title} delay={i * 80} className="h-full">
            <a
              href={p.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group h-full min-h-[16rem] md:min-h-[20rem] flex flex-col justify-between gap-10 border rounded-sm p-8 md:p-10 transition-all duration-200 hover:border-[var(--ink)] hover:bg-[var(--d-card)]"
              style={{ borderColor: "var(--rule)" }}
            >
              <div>
                {/* Project title */}
                <h3
                  className="text-[1.96rem] md:text-[2.6rem] font-bold uppercase leading-none tracking-tight mb-2"
                  style={{ fontFamily: "var(--font-display)", color: "var(--ink)" }}
                >
                  {p.title}
                </h3>
                {/* Subtitle — same style as written works */}
                {p.subtitle && (
                  <p
                    className="text-[1.09rem] md:text-[1.31rem] leading-none font-semibold uppercase tracking-tight mb-6"
                    style={{ fontFamily: "var(--font-display)", color: "var(--ink-mid)" }}
                  >
                    {p.subtitle}
                  </p>
                )}
                {/* Author · venue · date — orange, same as written works */}
                {(p.venue || p.date) && (
                  <div
                    className="flex flex-wrap gap-x-6 gap-y-1 text-xs tracking-widest uppercase mt-4 mb-4"
                    style={{ fontFamily: "var(--font-body)", color: "var(--d-orange)" }}
                  >
                    {/* Author is hidden on the site for now (still saved in the admin page) */}
                    {p.venue && <span>{p.venue}</span>}
                    {p.date && <span>{p.date}</span>}
                  </div>
                )}
                {/* Description */}
                {p.description && (
                  <p
                    className="text-sm leading-relaxed font-light"
                    style={{ fontFamily: "var(--font-body)", color: "var(--ink-mid)" }}
                  >
                    {p.description}
                  </p>
                )}
              </div>
              {/* Gold button, same style as the Read button on written works; grows a little when pointed at */}
              <span
                className="self-end inline-flex items-center justify-center gap-[0.75em] leading-none text-xs tracking-[0.25em] uppercase font-medium px-4 py-2.5 rounded-full transition-transform duration-200 hover:scale-[1.12]"
                style={{ fontFamily: "var(--font-body)", background: "var(--d-gold)", color: "var(--coffee-bean)" }}
              >
                <span className="btn-label" style={{ marginRight: "-0.25em" }}>View</span>
                <RightArrow />
              </span>
            </a>
          </AnimatedCard>
        ))}
      </div>
    </div>
  );
}
