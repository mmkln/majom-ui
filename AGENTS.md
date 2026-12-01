# Majom UI project rules

- Keep the package framework-agnostic and browser-native.
- Public APIs must work from both JavaScript and TypeScript consumers.
- Export compiled ES modules, declarations, and CSS; never require consumers to
  compile this package's Tailwind classes.
- Prefix CSS classes and custom properties with `majom-`.
- Follow the design-system dependency order: scales → theme semantics → anatomy
  → component/product recipes. Do not bypass an earlier layer with duplicated
  literals in a later one.
- Keep product domain behavior and application state outside this repository.
- Keep product-specific presentational components in a named source namespace
  (for example `src/actions`) and prefix their CSS with `majom-<product>-`.
- Add a behavior-focused test for every public interactive primitive.
- Treat accessibility, keyboard behavior, and cleanup as part of the component
  contract.
- Compose new DOM components from the internal anatomy roles before adding
  component-specific CSS.
- Introduce a shared primitive only when it is reusable by at least two Majom
  apps. Product-kit components are allowed when they remain presentational and
  are isolated in their product namespace.
