# Responsive issue report example

## Audit Summary

- Pages: `/`, `/shop`
- Components: header, product grid, product modal
- Viewports: 375px, 768px, 1024px, 1440px
- Tools: browser emulation, lint, typecheck

## Issues Found

| Severity | Component | Viewport | Symptom | Root cause | Recommendation |
| --- | --- | --- | --- | --- | --- |
| High | Product grid | 375px | Horizontal scroll | Fixed card width exceeds the grid track | Use the existing mobile grid rule and allow cards to shrink |

## Changes Made

- Modified: `src/components/ProductGrid.tsx`
- Reused: existing grid tokens and mobile breakpoint
- Scope: targeted width correction only

## Verification

- Rechecked: 320px, 375px, 768px, 1024px, 1440px
- Interactions: menu, modal close, keyboard focus
- Regression: desktop grid and modal layout preserved
- Limitations: browser emulation only; no physical device testing
