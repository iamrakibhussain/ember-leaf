---
name: responsive-ui-audit
description: Audit existing frontend interfaces for responsive layout, interaction, accessibility, and visual consistency across representative viewport sizes; optionally implement only the minimal targeted fixes when requested.
metadata:
  short-description: Audit and fix responsive UI issues
---

# Responsive UI Audit

Use this skill when a user asks to inspect, report on, or fix responsive behavior in an existing frontend project. It is framework-agnostic and applies to pages, routes, components, and shared UI.

## Operating modes

Choose the mode from the user's request before editing:

- **Audit Only:** inspect code and rendered behavior, document issues, causes, severity, and recommended fixes. Do not modify source code.
- **Audit & Fix:** complete the audit first, plan minimal targeted changes, implement only the requested responsive fixes, and verify affected and adjacent viewports.

Never turn an Audit Only request into an implementation request.

## Non-negotiable principles

- Inspect the project structure, framework, styling approach, dependencies, entrypoints, reusable components, breakpoints, and relevant tests before making decisions.
- Preserve existing architecture, behavior, branding, design tokens, business logic, and component conventions.
- Reuse existing components, utilities, and responsive patterns. Do not duplicate CSS, media queries, markup, or interaction logic.
- Diagnose the root cause before changing code. Prefer the smallest maintainable fix over overrides, `!important`, hidden content, unnecessary wrappers, or component rewrites.
- Keep the skill focused on responsive quality. Do not add features or unrelated refactors.

## Audit workflow

1. Map relevant routes, shared layout, components, assets, CSS, breakpoints, and interactions.
2. Establish representative viewport widths from the project's actual layout transitions; use the ranges in [viewport-testing.md](references/viewport-testing.md) as coverage guidance, not as mandatory breakpoints.
3. Inspect each relevant page and UI element, including responsive states and realistic content lengths. Use [element-audit-checklist.md](references/element-audit-checklist.md).
4. Record each issue with the affected element, viewport, observable symptom, root cause, severity, and the narrowest viable fix.
5. In Audit & Fix mode, implement only approved/in-scope fixes using established project conventions.
6. Recheck the changed viewport, adjacent transition widths, a representative desktop width, and all affected interactions. Use [visual-regression-testing.md](references/visual-regression-testing.md) when browser inspection is available.
7. Run relevant lint, typecheck, tests, and build commands. Report what was actually verified and any limitations.

## What to inspect

Audit the relationships between elements, not only the outer container. Cover navigation and branding, headers, footers, buttons, links, forms, inputs, cards, grids, flex layouts, images, video, tables, sidebars, modals, dialogs, dropdowns, menus, typography, icons, spacing, sticky/fixed elements, animated states, and touch interactions.

Look for horizontal overflow, clipping, overlap, fixed-width failures, distorted media, incorrect aspect ratios, broken grid/flex behavior, unstable positioning, excessive whitespace, navigation failures, modal/table overflow, typography problems, unreadable contrast, small touch targets, hover-only behavior, unwanted scrolling, and layout shifts. Consult [responsive-patterns.md](references/responsive-patterns.md) for diagnosis patterns.

## Accessibility and interaction requirements

Confirm that content remains readable and available at small widths; controls remain usable by touch and keyboard; focus states remain visible; forms and dialogs remain operable; semantic structure is preserved; and hover-dependent affordances have an appropriate touch or keyboard alternative. Do not claim physical-device coverage when only browser emulation was used.

## Reporting

Use the report structure in [examples/responsive-issues.md](examples/responsive-issues.md): audit summary, issues found, changes made, verification, regressions, and limitations. Never claim a viewport, interaction, screenshot, test, or browser check that was not actually performed.
