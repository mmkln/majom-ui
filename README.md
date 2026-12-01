# Majom UI

Framework-agnostic UI primitives shared by Majom Canvas, Majom Notes, Majom
Actions, Flying Thoughts, and Flying Questions.

The source is TypeScript, while the published package provides browser-ready
ES modules, generated type declarations, and compiled CSS. Consumers do not
need React, Tailwind, or TypeScript.

## Component catalog

Run the interactive catalog to review every component, state, and theme:

```powershell
npm run dev
```

The initial catalog includes buttons, icon buttons, badges, text fields,
checkboxes, selects, surfaces, modals, and toast notifications.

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

Majom UI owns reusable design tokens, theme behavior, icons, controls, and
overlay primitives. Product domain behavior, API access, canvas geometry,
graphs, cards, and application state remain in their respective applications.
