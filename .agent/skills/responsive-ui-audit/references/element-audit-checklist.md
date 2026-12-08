# Element audit checklist

Inspect each relevant item in its default, active, focused, open, loading, empty, and error state where applicable:

- Header, logo, navigation, search, account, cart, menu, and sticky behavior
- Hero content, headings, body copy, buttons, links, labels, and icons
- Forms, inputs, validation, selects, tabs, dropdowns, modals, and dialogs
- Cards, product/content grids, lists, sidebars, tables, and data-heavy regions
- Images, video, object-fit behavior, intrinsic sizes, captions, and loading states
- Fixed or sticky controls, banners, announcements, toasts, and footers
- Animated or interactive elements, including hover, keyboard, touch, and reduced-motion states
- Margins, padding, gaps, line length, wrapping, hierarchy, and visual balance

For every finding, connect the symptom to the responsible rule or component. Examples: a fixed child width causing overflow; an unbounded flex item causing shrink failure; a missing `min-width: 0` causing text expansion; a media element lacking `object-fit`; or a hover-only action with no touch equivalent.
