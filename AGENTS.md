
## Cards
- Card look comes only from the classes in the "Dimensional card system" block of src/index.css: `card-static` (informational), `card-interactive` (clickable link), and their `-dark` variants for navy sections. All four share the same resting depth and the same hover lift; only cursor, link and arrow tell them apart. Never add per-page card hover or shadow classes. Why: one place controls depth sitewide and the owner wants identical response on every card.
- Card colours and shadows are tokens in src/index.css with separate `:root` and `.dark` values; the dark setting relies on a blue edge and lit top rim, not shadow alone. Why: dark shadows are invisible on a near-black page.
- Lay cards out in a normal `gap-6` grid, never the old `gap-px bg-border` hairline grid. Why: joined cells cannot carry their own shadow.
- Small accent labels on navy use `text-accent-on-dark`, not `text-accent`. Why: `text-accent` on navy measures 2.5:1, below WCAG AA.

## Capability extensions
- ServiceTemplate accepts additionalContent after capability cards; use it for practice-specific sections so existing service layouts stay consistent.
- CRM concept pages share local-only fictional records and a scoped design theme; never connect concept interactions to client systems or describe them as delivered client work.
- Uploaded CRM gallery previews use optimized assets with separate original-resolution enlargements; exclude screenshots containing personal or financial details until public-display approval is confirmed.
- Homepage canvas reads semantic CSS colors, limits drawing frequency and pauses offscreen; preserve a static rendered composition for reduced motion.
