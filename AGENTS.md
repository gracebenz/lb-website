<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# Design rules for this site (please follow for every change)

These rules come from the site owner. Follow them whenever you add or change a button, link or icon,
on the public site or the admin page.

## 1. Symbols are always drawn shapes, never typed characters
- Never put a symbol character (→ ← ↑ ↓ ↗ + ✓ ✕ × ▶ • etc.) into a button, link, label or message.
  Text symbols sit at different heights in different fonts, and iPhones can turn some into emoji.
- Use the SVG icons in `app/icons.tsx` (`PlusIcon`, `UpArrowIcon`, `RightArrowIcon`, `LeftArrowIcon`, `CheckIcon`).
  If a new symbol is needed, add a new icon there in the same style (12×12 viewBox, `currentColor`,
  sized `1em`), and keep its drawing centered in its box with no extra empty space on one side.
- A plain word like "+ Add" must become `<PlusIcon />` followed by the word.

## 2. Text and icons inside buttons must be exactly centered (top to bottom and left to right)
- Make buttons `inline-flex items-center justify-center`, with a `gap-*` between icon and text.
- Letter spacing (`tracking-*`) adds an invisible gap after the last letter, which pushes the label
  left of center. Cancel it in one of two ways:
  - wrap the words in `<BtnLabel tracking="…">` from `app/icons.tsx`, using the same value as the
    button's letter spacing (`tracking-widest` = `0.1em`, `tracking-[0.25em]` = `0.25em`); or
  - add that same amount to the left padding, e.g. `pl-[calc(1.25rem+0.1em)] pr-5` instead of `px-5`.
- For pill buttons that must match the homepage Resume/LinkedIn buttons, also use the `btn-label`
  class (in `app/globals.css`) on the words, which trims the space above and below the capitals.
- After making a button, check it: the space on the left and right of the text, and above and below
  it, should match to within half a pixel.
