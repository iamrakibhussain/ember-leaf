# Responsive diagnosis patterns

Prefer the project’s existing layout system and tokens. Common targeted fixes include:

- Use fluid sizing, `clamp()`, wrapping, or grid min/max tracks for content that must scale; do not hide meaningful content to remove overflow.
- Add `min-width: 0` to flex/grid children that must shrink, and inspect long unbroken strings before adding truncation.
- Keep media aspect ratios intentional with responsive dimensions and `object-fit`; preserve the subject’s focal point at small widths.
- Let controls wrap or switch to the project’s mobile pattern rather than forcing desktop navigation into a narrow row.
- Anchor overlays to a stable containing block and reserve space for sticky/fixed elements so content is not obscured.
- Prefer one existing breakpoint or layout rule that solves the cause over layered overrides and repeated media queries.
- Replace hover-only disclosure with a keyboard- and touch-usable control when the interaction is essential.
- Preserve semantic order and keyboard order when changing visual layout; avoid reordering content only to patch a screenshot.

Treat these as diagnostic options, not a checklist to apply indiscriminately. Validate the fix at adjacent widths and against long, short, empty, and dynamic content.
