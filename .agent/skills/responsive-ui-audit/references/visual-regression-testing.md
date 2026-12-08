# Visual and interaction verification

When browser automation or visual inspection is available:

1. Start the project using its existing command and open each relevant route.
2. Capture or inspect representative mobile, tablet, laptop, desktop, and large-screen viewports chosen from the project’s breakpoints.
3. Exercise navigation, menus, forms, modals, tabs, buttons, scroll, sticky/fixed controls, touch alternatives, and keyboard focus.
4. Compare before/after only for affected areas and check adjacent widths for regressions.
5. Confirm there is no horizontal overflow, clipping, overlap, layout shift, inaccessible content, or unwanted scrolling.

Use existing browser tooling and project dependencies first. Consider Playwright only when it is already available or clearly appropriate; do not install tooling just to satisfy the checklist. If browser inspection is unavailable, state that limitation and use the strongest available code-level checks plus project lint, typecheck, tests, and build.
