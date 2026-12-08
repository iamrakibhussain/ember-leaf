# Premium motion and visual effects

Use this reference when a UI needs elevated motion, depth, or advanced visual treatment. Motion should make the interface feel intentional and easier to understand, not merely more animated.

## Motion direction

- Give every animation a clear purpose: reveal hierarchy, confirm an action, preserve spatial continuity, communicate status, or add tactile feedback.
- Establish a small motion language before implementing: consistent duration ranges, easing curves, distance, scale, and opacity behavior.
- Prefer calm, restrained movement that complements the existing brand. Premium motion is usually noticed as polish, not as spectacle.
- Keep essential content available without animation and avoid making users wait for decorative transitions.
- Avoid animating every element, excessive simultaneous movement, distracting loops, gratuitous glow, and effects that compete with content.

## Modern UI animation patterns

Choose patterns based on the component's purpose and lifecycle:

- Use smooth entrance and exit transitions for panels, dialogs, menus, banners, and content that changes state.
- Use scroll-triggered reveals for sections when they clarify page rhythm; trigger once when repeated motion would become tiring.
- Use staggered timing for related lists or grouped sections, keeping the delay short and predictable.
- Use micro-interactions for buttons, toggles, cards, navigation, validation, loading, success, and error feedback.
- Use section or page transitions to preserve spatial continuity, not to delay navigation.
- Prefer hover motion that supports affordance: small translation, scale, elevation, color, or underline changes.
- Make loading motion communicate progress or waiting state; do not use an indefinite spinner when a skeleton or progress indicator is more informative.

For scroll-driven work, use Intersection Observer or the framework's existing mechanism when it is sufficient. Avoid scroll handlers that run continuously unless they are throttled and necessary.

## Visual effects

Use effects as part of the composition and brand system:

- Use glassmorphism only where translucency improves layering or focus. Pair blur with a readable surface color, border, and sufficient contrast.
- Use subtle gradients to establish depth, focus, or atmosphere. Animate gradient position or opacity sparingly and only when it supports the visual hierarchy.
- Use soft glows as restrained accents around a focal action or branded element; never use glow as a substitute for contrast.
- Use layered shadows and elevation to establish a clear surface hierarchy. Keep shadow direction, softness, and intensity consistent.
- Use blur and backdrop effects with a solid fallback for browsers or devices that do not support them.
- Use animated backgrounds only when they remain subordinate to content and do not create distraction, flashing, or excessive GPU work.
- Use interactive visual elements when their response helps users understand depth, selection, focus, or affordance.

## 3D, depth, and parallax

- Prefer CSS transforms, perspective, `transform-style`, and carefully bounded `translateZ` effects for simple depth interactions.
- Use perspective-based hover or interactive card effects only when the surface has a clear focal point and the motion remains subtle.
- Use parallax sparingly, with a reduced or disabled version for touch devices and reduced-motion users.
- Keep 3D effects bounded so they do not cause overflow, clipping, unexpected scrolling, or loss of readable content.
- Use WebGL, Three.js, or another dedicated 3D library only when the design genuinely requires real-time 3D, complex geometry, or interaction that CSS cannot provide.
- Do not add a heavy 3D dependency for a tilt, depth, shadow, or simple layered illustration that CSS can handle.

## Technology selection

1. Inspect existing dependencies and animation utilities first.
2. Reuse the project's current motion primitives, tokens, and interaction patterns.
3. Use CSS transitions/keyframes for simple state changes and lightweight decorative motion.
4. Consider Motion or Framer Motion for coordinated React transitions, presence, layout animation, or gesture-driven behavior when the project already uses it or the benefit justifies it.
5. Consider GSAP for complex timelines or scroll choreography only when the interaction cannot be expressed clearly with existing tools.
6. Add a dependency only when it solves a demonstrated complexity; record the reason in the implementation notes.

## Performance and accessibility

- Prefer `transform` and `opacity` for frequently animated elements.
- Avoid animating layout properties such as `width`, `height`, `top`, `left`, and large box-shadow changes when a composited alternative is possible.
- Avoid excessive simultaneous animations, large blurred layers, continuously running effects, and unbounded particle or canvas work.
- Prevent layout shifts by reserving space before animated content appears.
- Consider mobile CPU, GPU, battery, touch input, and lower refresh-rate devices.
- Respect `prefers-reduced-motion: reduce`; remove non-essential movement, shorten transitions, and preserve the final state.
- Do not hide essential information behind an animation or require hover to discover content.
- Ensure focus, keyboard operation, screen-reader output, and contrast remain correct during transitions.

## Verification

When browser or screenshot tooling is available, inspect the rendered result rather than relying only on code review. Verify:

- entrance, exit, hover, loading, and feedback motion feels smooth and intentional;
- timing, easing, stagger, and repetition are consistent;
- effects remain aligned with the brand and do not overwhelm content;
- desktop, tablet, mobile, and touch behavior remain usable;
- reduced-motion behavior removes or simplifies non-essential animation;
- no overflow, clipping, layout shift, flashing, unwanted scrolling, or focus loss occurs;
- performance remains acceptable on mobile-sized viewports;
- loading, empty, error, success, and interrupted-transition states remain understandable.
