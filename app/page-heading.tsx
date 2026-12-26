// Big heading at the top of the Written Works and Visual Projects pages.
export function PageHeading({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <div className="px-6 md:px-12 pt-10 md:pt-14 pb-6 border-b" style={{ borderColor: "var(--rule)" }}>
      <h1
        className="text-[1.17rem] md:text-[2.35rem] leading-none font-bold uppercase tracking-wide"
        style={{ fontFamily: "var(--font-display)", color: "var(--d-gold)" }}
      >
        {title}
      </h1>
      {subtitle && (
        <p
          className="mt-3 text-xs tracking-[0.25em] uppercase"
          style={{ fontFamily: "var(--font-body)", color: "var(--ink-mid)" }}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
