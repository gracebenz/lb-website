// Small icons for buttons and links, drawn as shapes instead of text characters (+, ↑, →, ←, ✓).
// RULE FOR THIS SITE: never type a symbol character into a button or link — add a shape here and use it.
// Text symbols sit at slightly different heights in every font and phones can turn
// them into emoji; these are always exactly centered next to the button text.

const common = {
  "aria-hidden": true,
  viewBox: "0 0 12 12",
  className: "w-[1em] h-[1em] shrink-0",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.4,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

export function PlusIcon() {
  return (
    <svg {...common}>
      <path d="M6 1.5v9M1.5 6h9" />
    </svg>
  );
}

export function UpArrowIcon() {
  // Narrower box: trims the empty space beside the arrow so the button label stays centered
  return (
    <svg {...common} viewBox="1 0 10 12" className="w-[0.8333em] h-[1em] shrink-0">
      <path d="M6 11V1M2.5 4.5 6 1l3.5 3.5" />
    </svg>
  );
}

export function RightArrowIcon() {
  return (
    <svg {...common}>
      <path d="M1 6h10M7.5 2.5 11 6 7.5 9.5" />
    </svg>
  );
}

export function LeftArrowIcon() {
  return (
    <svg {...common}>
      <path d="M11 6H1M4.5 2.5 1 6l3.5 3.5" />
    </svg>
  );
}

export function CheckIcon() {
  return (
    <svg {...common}>
      <path d="M1.5 6.5 4.5 9.5 10.5 2.5" />
    </svg>
  );
}

// Text inside a button. Letter spacing adds an invisible gap after the last letter,
// which pushes the words left of center; the negative margin cancels it.
// Pass the same value as the button's letter spacing, e.g. tracking="0.1em" for tracking-widest.
export function BtnLabel({ children, tracking }: { children: React.ReactNode; tracking: string }) {
  return <span style={{ marginRight: `-${tracking}` }}>{children}</span>;
}
