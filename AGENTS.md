
## Cards
- Card look comes only from the classes in the "Dimensional card system" block of src/index.css: `card-static` (informational, no lift), `card-interactive` (clickable, lifts on hover), and their `-dark` variants for navy sections. Why: one place controls depth sitewide.
- Lay cards out in a normal `gap-6` grid, never the old `gap-px bg-border` hairline grid. Why: joined cells cannot carry their own shadow.
- Small accent labels on navy use `text-accent-on-dark`, not `text-accent`. Why: `text-accent` on navy measures 2.5:1, below WCAG AA.
