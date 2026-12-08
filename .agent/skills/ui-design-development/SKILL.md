---
name: ui-design-development
description: Design and implement polished, accessible, responsive frontend interfaces by first inspecting the existing project, reusing its architecture and design system, and verifying both code quality and rendered UI.
metadata:
  short-description: Build polished, reusable, accessible UI
---

# UI Design & Development

Use this skill for frontend UI work in an existing codebase: pages, components, responsive layouts, design-system alignment, interaction states, and visual refinement. It is framework- and styling-library-independent.

## Non-negotiable principles

- Inspect before editing. Identify the framework, entrypoints, dependencies, styling method, design tokens, existing assets, similar components, and relevant tests.
- Preserve the project's architecture, branding, public behavior, and working functionality unless the request explicitly changes them.
- Reuse existing components, hooks, utilities, tokens, and libraries before creating new ones.
- Extract a reusable component only when it has a clear responsibility or realistic reuse opportunity. Avoid duplicate markup and premature abstraction.
- Prefer readable, typed, focused code over clever or deeply nested implementations.
- Keep changes limited to the requested surface; do not add dependencies or refactor unrelated code.
- Do not use placeholder interactions that imply functionality which does not exist.

## Required workflow

1. **Understand** — Read repository guidance, package scripts, the relevant route or entrypoint, neighboring components, tokens, assets, and similar UI.
2. **Analyze** — Identify reusable code, duplication, meaningful states, responsive constraints, and likely file impact.
3. **Plan** — For non-trivial work, state component boundaries, data flow, responsive behavior, accessibility, and verification steps.
4. **Implement** — Follow discovered framework and styling conventions. Separate content/configuration from reusable rendering logic when it improves reuse.
5. **Verify** — Run lint, typecheck, tests, and build commands. When browser or screenshot tools exist, inspect desktop and mobile renderings and exercise interactions.
6. **Report** — Summarize implementation, files changed, reused code, new reusable pieces, checks, visual verification, and limitations.

## Design system and branding

Treat the current project's brand system as authoritative. Identify colors, typography, spacing, radii, shadows, surfaces, controls, icons, assets, and theme variants before styling. Reuse tokens and variables rather than hardcoding new values.

If the brand is incomplete, infer only from established UI patterns. Ask for a decision when a critical brand choice cannot be determined reliably. Do not introduce random colors, fonts, gradients, icon families, or visual language.

Read [references/branding-guidelines.md](references/branding-guidelines.md) when branding or token decisions matter.

## UI quality

Aim for clear hierarchy, balanced spacing, appropriate density, intuitive navigation, meaningful calls to action, consistent feedback, and coherent information architecture. Account for relevant default, hover, focus, active, disabled, loading, empty, error, and success states.

Read [references/design-principles.md](references/design-principles.md) for visual decisions and [references/component-architecture.md](references/component-architecture.md) for reuse and boundaries.

## Responsive and accessible implementation

Consider mobile, tablet, desktop, and large desktop layouts. Prevent overflow, preserve readable type, support touch targets, and adapt navigation rather than merely shrinking desktop layouts.

Use semantic HTML, correct button/link roles, visible focus, labels, meaningful alt text, sufficient contrast, and ARIA only where native semantics are insufficient.

Read [references/responsive-accessibility.md](references/responsive-accessibility.md) when responsive behavior or interaction design is involved.

## Performance and scope

Prefer the framework's appropriate rendering strategy, avoid unnecessary client-side JavaScript and re-renders, reuse image optimization, and avoid new network requests or dependencies unless they solve a demonstrated need.

Do not rewrite working components without a reason, duplicate existing functionality, change established branding without authorization, modify unrelated files, remove behavior without authorization, or make destructive changes without explicit approval.

## Quality gate

Before reporting completion, review the diff for duplicate markup/styles, stale references, accidental behavior changes, and scope creep. Run the project checks and use [references/quality-checklist.md](references/quality-checklist.md). Read the examples when practical patterns or anti-patterns are relevant.

## Premium motion and advanced visual effects

When a UI genuinely benefits from elevated motion or visual depth, apply the existing brand system with intentional, restrained animation. Use smooth entrance/exit transitions, scroll-triggered reveals, short staggered sequences, micro-interactions, section transitions, subtle hover feedback, and meaningful loading or status animation only when each has a clear visual or functional purpose.

Use glassmorphism, subtle gradients or gradient motion, soft glow, layered shadows, blur/backdrop effects, animated backgrounds, and interactive visual elements selectively. Use CSS transforms and existing project capabilities for simple effects. Use perspective, 3D card depth, parallax, or other 3D interactions only when they improve hierarchy or affordance; do not add heavy WebGL or 3D dependencies for effects CSS can provide.

Inspect existing animation libraries and dependencies before choosing CSS, Motion/Framer Motion, GSAP, or another tool. Prefer transform and opacity, avoid layout-triggering animation, prevent layout shifts and unwanted scrolling, consider mobile performance, and respect `prefers-reduced-motion`. Essential content and interactions must remain accessible without animation.

Read [references/motion-design.md](references/motion-design.md) when the task includes premium animation, advanced visual effects, depth, parallax, 3D interaction, or motion quality verification. When browser inspection is available, verify timing, easing, smoothness, brand consistency, responsive behavior, mobile performance, accessibility, and the absence of distracting effects or layout shifts.
