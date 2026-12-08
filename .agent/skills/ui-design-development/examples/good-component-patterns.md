# Good component patterns

## Data-driven repeated UI

~~~tsx
const actions = [
  { label: "Shop coffee", href: "/coffee" },
  { label: "Shop tea", href: "/tea" },
];

function ActionList() {
  return (
    <nav aria-label="Product categories">
      {actions.map((action) => (
        <a className="button button-secondary" href={action.href} key={action.href}>
          {action.label}
        </a>
      ))}
    </nav>
  );
}
~~~

Content is data, repeated markup has one renderer, and the existing button token is reused.

## Behavior at the component boundary

A dismissible banner should own dismissal behavior and expose content, destination, and configuration through typed props. The page should provide data and placement, not duplicate storage logic or markup.

If the project already has a Button component, extend its variant API instead of introducing a second button implementation with copied focus and disabled styles.
