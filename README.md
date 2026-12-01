# Majom UI

Framework-agnostic UI primitives shared by Majom Canvas, Majom Notes, Majom
Actions, Flying Thoughts, and Flying Questions.

The source is TypeScript, while the published package provides browser-ready
ES modules, generated type declarations, and compiled CSS. Consumers do not
need React, Tailwind, or TypeScript.

The internal design-system architecture is documented in
[`docs/DESIGN_SYSTEM.md`](docs/DESIGN_SYSTEM.md).

## Component catalog

Run the interactive catalog to review every component, state, and theme:

```powershell
npm run dev
```

The catalog includes buttons, icon buttons, badges, text fields, checkboxes,
selects, surfaces, modals, toast notifications, and the Majom Actions product
kit: eight canvas card styles, decomposition cards, connection controls,
connection status, guest preview, and upstream board.

## Development

```powershell
npm install
```

The playground is served by Vite. Before committing, run:

```powershell
npm run check
```

## Build output

```text
dist/
├─ index.js
├─ index.js.map
├─ index.d.ts
└─ styles.css
```

## Consumer usage

```js
import '@majom/ui/styles.css';
import { createButton, resolveTheme } from '@majom/ui';

const saveButton = createButton({
  label: 'Save',
  onClick: () => save(),
});

document.body.append(saveButton);
```

Product-specific components live in explicit namespaces. For example:

```js
import '@majom/ui/styles.css';
import { createActionsCard, createActionsUpstreamBoard } from '@majom/ui';

const action = createActionsCard({
  type: 'action',
  title: 'Prepare the release',
  canOpen: true,
  onOpen: () => openAction(),
});

document.body.append(action);
```

Use a packed tarball for cross-repository testing without committing a
machine-specific `file:` dependency:

```powershell
# In majom-ui
npm pack

# In a consuming application
npm install C:\Users\GOD\Documents\GitHub\majom-ui\majom-ui-0.1.0.tgz
```

Published versions should use semantic versioning. Keep `private: true` until
the package registry and release workflow are configured.

## Ownership boundary

Majom UI owns reusable design tokens, theme behavior, icons, controls, overlay
primitives, and presentational product kits under explicit namespaces such as
`actions`. API access, persistence, canvas geometry, graph behavior, and
application state remain in their respective applications.
