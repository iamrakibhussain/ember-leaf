# Good versus bad fixes

## Good

- Find the fixed child that creates overflow, then make that child fluid within the existing layout rule.
- Reuse the project’s mobile navigation component and breakpoint.
- Verify a change at the failing width, both adjacent widths, and a representative desktop width.

## Bad

- Add `overflow-x: hidden` to the page without finding the overflowing element.
- Add several overlapping media-query overrides for one component.
- Hide text, cards, or controls solely to make a screenshot fit.
- Rebuild a working component when one width or sizing rule is responsible.
