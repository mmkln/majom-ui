# Majom UI system architecture

Majom UI uses one visual grammar across shared primitives and product kits.
Product components may keep a distinct voice, but they must not invent a
parallel spacing, typography, geometry, interaction, or elevation system.

## The four layers

1. **Scales** — stable numeric decisions in `src/foundations/scales.css`:
   typography, the 4px spatial rhythm, control sizes, radii, borders, and
   motion.
2. **Theme semantics** — light/dark roles in
   `src/foundations/themes.css`: canvas, layers, ink, strokes, accent, status,
   and elevation. Components consume roles rather than palette values.
3. **Anatomy** — reusable structural contracts in
   `src/foundations/anatomy.css`: control, icon control, surface, label,
   eyebrow, title, and copy. `src/internal/anatomy.ts` applies these internal
   roles to DOM created by the library.
4. **Recipes** — public components in `src/components` and product recipes in
   namespaces such as `src/actions`. A recipe composes anatomy roles and only
   adds behavior or product-specific expression.

```text
Scales → Theme semantics → Anatomy → Component/product recipes
```

## Product token boundary

Product tokens belong beside the product recipe. For example,
`src/actions/tokens.css` contains the editorial paper and ink colors used by
Actions cards. It deliberately reuses shared radius, spacing, typography,
motion, and elevation tokens.

A product token is justified when it communicates domain meaning. It is not a
place to introduce another generic button height, border radius, focus ring, or
font scale.

## Anatomy contract

The anatomy roles are internal implementation details, not public component
APIs:

- `control`: size, focus, disabled state, interaction motion;
- `iconControl`: square control geometry and icon centering;
- `surface`: border, layer, radius, elevation, and base ink;
- `label`: compact UI labels;
- `eyebrow`: uppercase contextual metadata;
- `title`: title hierarchy and tracking;
- `copy`: readable supporting text.

Every new recipe should start by composing these roles. Component CSS may
override anatomy through custom properties or semantic tokens, but should not
copy the contract from scratch.

## Decision rules

- Use a scale token before adding a literal size.
- Use semantic theme roles before adding a palette value.
- Keep product palette values in the product token file.
- Keep state and focus behavior consistent across products.
- Prefer one shared icon registry; product icons are names in that registry.
- Test public behavior and test that public components receive their expected
  anatomy roles.

This structure intentionally separates system coherence from art direction.
Future visual redesigns can change scales, semantics, or a recipe without
rewriting every component independently.
