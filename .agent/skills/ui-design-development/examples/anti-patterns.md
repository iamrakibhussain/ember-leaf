# Anti-patterns

## Duplicated repeated markup

~~~tsx
<div className="card">Coffee</div>
<div className="card">Tea</div>
<div className="card">Gifts</div>
~~~

Prefer a typed data array and one renderer when structure and behavior are the same.

## Hardcoded brand drift

~~~css
.hero-button { background: #7d4c2a; }
~~~

If the project has a primary action token, use it. A new raw color silently creates a second brand system.

## Desktop-only layout

~~~css
.grid { display: grid; grid-template-columns: repeat(4, 1fr); }
~~~

A fixed desktop grid without a responsive strategy can overflow or create unusable cards. Adapt the composition at established breakpoints.

## Fake interactions

A search icon that does nothing or a Subscribe button with no outcome is misleading. Implement the behavior, connect it to an existing flow, or make it non-interactive.
