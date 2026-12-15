---
name: ui-design-dev
description: Design and implement luxury, animated, premium web interfaces in an existing codebase while preserving its branding, architecture, and maintainability.
metadata:
  short-description: Build branded luxury animated UI without duplication
---

# UI Design Dev

Use this skill for frontend design and implementation work when the goal is a polished, modern, luxury interface with purposeful animation.

## Non-negotiable workflow

1. Inspect before coding. Read the project guidance, package scripts, framework entrypoints, route/component structure, styling system, design tokens, assets, fonts, and existing similar components. If the project is Next.js, read the relevant installed Next.js guidance before changing code.
2. Treat the existing codebase as the source of truth. Reuse existing components, hooks, utilities, tokens, assets, and interaction patterns. Search before creating anything new.
3. Plan the smallest coherent change. Keep the requested surface in scope, preserve working behavior, and clarify only when a missing choice would materially change the result. The user's current command and constraints take priority.
4. Implement with senior-level maintainability: clear component boundaries, typed props, readable data flow, semantic markup, reusable primitives, and no duplicated markup or styles. Do not add dependencies when the existing stack can solve the problem.
5. Verify the result. Run the available lint, typecheck, test, and build commands. When browser or screenshot tools exist, inspect desktop, tablet, mobile, hover, focus, keyboard, touch, and reduced-motion states.

## Design direction

- Follow the established brand system first: colors, typography, spacing, radii, surfaces, shadows, imagery, icons, and tone. Add the smallest missing semantic token instead of scattering new values.
- Aim for restrained luxury: strong hierarchy, editorial composition, generous spacing, tactile controls, refined contrast, layered depth, and one coherent visual language.
- Make animation purposeful. Use a small motion system with consistent easing and timing for reveals, transitions, stagger, hover feedback, active states, and ambient effects. Prefer CSS transforms and opacity for simple motion.
- Use gradients, blur, glow, glass, parallax, perspective, or 3D only when they improve hierarchy or affordance. Avoid decorative noise, excessive floating elements, distracting loops, and heavy animation dependencies.
- Keep essential content and actions immediately available without animation. Preserve a readable final state if motion is disabled or interrupted.

## Responsive and accessible behavior

- Build for desktop, tablet, and narrow mobile layouts. Prevent horizontal overflow, layout shifts, clipped controls, and unreadable long labels.
- Use semantic HTML, real links for navigation, buttons for actions, meaningful image alt text, visible focus states, comfortable touch targets, and correct heading order.
- Respect `prefers-reduced-motion: reduce`: disable non-essential loops and simplify transitions while keeping content and functionality intact.
- For auto-rotating content, provide accessible manual controls, pause during hover/focus/touch interaction where appropriate, and keep one authoritative state.

## Final review

Before reporting completion, review the diff for duplicate code, stale selectors, accidental behavior changes, unrelated scope creep, missing responsive states, and reduced-motion regressions. Report what changed, what was reused, verification results, and any visual inspection limitation.
