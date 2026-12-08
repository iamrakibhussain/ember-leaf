# Component architecture

Use the smallest boundary that creates real reuse or a clear responsibility.

Before creating a component, search for existing components, utilities, hooks, tokens, and similar markup. Confirm whether the UI is page-specific or likely to appear elsewhere.

A good component owns a coherent visual responsibility, interaction state, accessibility behavior, or repeated rendering pattern. Keep content data outside the component when the renderer should support multiple records or messages. Prefer explicit typed props and keep side effects local to the owner.

Avoid wrappers that only rename a div, one-off abstractions for a trivial style, generic components that expose every CSS detail, and parallel components with copied markup.

Review whether an existing component should be extended, repeated markup is data-driven, client-only behavior is isolated, states are represented, and another developer can understand the component without unrelated files.
