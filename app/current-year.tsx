"use client";

import { useEffect, useState } from "react";

// Shows the current year using the visitor's own clock, so the footer
// switches to the new year at midnight on January 1 on every page,
// without needing a new upload or rebuild.
export function CurrentYear() {
  const [year, setYear] = useState<number | null>(null);
  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);
  return <span suppressHydrationWarning>{year ?? new Date().getFullYear()}</span>;
}
