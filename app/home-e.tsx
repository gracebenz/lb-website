import { AnimatedCard } from "./animated-card";
import type { Work } from "@/lib/works";
import type { CanvaProject } from "@/lib/canva";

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
            className="block border-b group"
            style={{ borderColor: "var(--rule)" }}
          >
            <div className="px-6 md:px-12 py-10 md:py-14">
              {/* Title — gold */}
              <h2
                className="text-[6.25vw] md:text-[4.7vw] leading-none font-bold uppercase tracking-tight mb-1 transition-transform duration-200 origin-left group-hover:scale-[1.02]"
                style={{ fontFamily: "var(--font-display)", color: "var(--ink)" }}
              >
                {work.title}
              </h2>
              {/* Subtitle — steel blue-gray */}
              {work.subtitle && (
                <p
                  className="text-[3.1vw] md:text-[1.95vw] leading-none font-semibold uppercase tracking-tight mb-8 transition-transform duration-200 origin-left group-hover:scale-[1.02]"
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
                <span>{work.author}</span>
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
                {/* CTA — gold bg, prussian blue text */}
                <span
                  className="shrink-0 text-xs tracking-[0.25em] uppercase font-medium px-4 py-2 rounded-full transition-colors"
                  style={{ fontFamily: "var(--font-body)", background: "var(--d-gold)", color: "var(--coffee-bean)" }}
                >
                  Read →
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
                  className="text-[1.75rem] md:text-[2.35rem] font-bold uppercase leading-none tracking-tight mb-2 transition-transform duration-200 origin-left group-hover:scale-[1.02]"
                  style={{ fontFamily: "var(--font-display)", color: "var(--ink)" }}
                >
                  {p.title}
                </h3>
                {/* Subtitle — same style as written works */}
                {p.subtitle && (
                  <p
                    className="text-[0.975rem] md:text-[1.17rem] leading-none font-semibold uppercase tracking-tight mb-6"
                    style={{ fontFamily: "var(--font-display)", color: "var(--ink-mid)" }}
                  >
                    {p.subtitle}
                  </p>
                )}
                {/* Author · venue · date — orange, same as written works */}
                {(p.author || p.venue || p.date) && (
                  <div
                    className="flex flex-wrap gap-x-6 gap-y-1 text-xs tracking-widest uppercase mt-4 mb-4"
                    style={{ fontFamily: "var(--font-body)", color: "var(--d-orange)" }}
                  >
                    {p.author && <span>{p.author}</span>}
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
              {/* Gold button, same style as "Read →" on written works */}
              <span
                className="self-end text-xs tracking-[0.25em] uppercase font-medium px-4 py-2 rounded-full"
                style={{ fontFamily: "var(--font-body)", background: "var(--d-gold)", color: "var(--coffee-bean)" }}
              >
                View →
              </span>
            </a>
          </AnimatedCard>
        ))}
      </div>
    </div>
  );
}
