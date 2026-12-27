# Project architecture
- Use TanStack Start file routes for each screen; keep shared training UI in src/components and pure progression rules in src/lib so behavior is testable.
- AWAKEN PC is intentionally account-free: persist versioned, validated training data in browser localStorage after hydration, as explicitly requested; never reuse Athlete Mode.
- Use semantic design tokens in src/styles.css for the premium dark athletic interface.
