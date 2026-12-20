// Big heading at the top of the Written Works and Visual Projects pages.
export function PageHeading({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <div className="px-6 md:px-12 pt-12 md:pt-16 pb-8 border-b" style={{ borderColor: "var(--rule)" }}>
      <h1
        className="text-[12vw] md:text-[7vw] leading-none font-bold uppercase tracking-tight"
        style={{ fontFamily: "var(--font-display)", color: "var(--ink)" }}
      >
        {title}
      </h1>
      {subtitle && (
        <p
          className="mt-4 text-xs tracking-[0.25em] uppercase"
          style={{ fontFamily: "var(--font-body)", color: "var(--ink-mid)" }}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
