# Majom UI project rules

- Keep the package framework-agnostic and browser-native.
- Public APIs must work from both JavaScript and TypeScript consumers.
- Export compiled ES modules, declarations, and CSS; never require consumers to
  compile this package's Tailwind classes.
- Prefix CSS classes and custom properties with `majom-`.
- Keep product domain behavior and application state outside this repository.
- Add a behavior-focused test for every public interactive primitive.
- Treat accessibility, keyboard behavior, and cleanup as part of the component
  contract.
- Introduce a primitive only when it is reusable by at least two Majom apps.
