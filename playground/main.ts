import {
  ActionsConnectionState,
  createActionsCard,
  createActionsConnectionButton,
  createActionsConnectionStatus,
  createActionsDecompositionCard,
  createActionsGuestPreview,
  createActionsUpstreamBoard,
  createBadge,
  createButton,
  createCheckbox,
  createIcon,
  createIconButton,
  createModal,
  createSelectField,
  createSurface,
  createTextField,
  createToastRegion,
  nextThemeMode,
  resolveTheme,
} from '../src/index.js';
import type {
  ActionsCardType,
  ActionsUpstreamItem,
  ActionsUpstreamMove,
  ThemeMode,
  ToastTone,
} from '../src/index.js';
import './playground.css';

const app = document.querySelector<HTMLElement>('#app');

if (!app) {
  throw new Error('Playground root was not found.');
}

function createElement<K extends keyof HTMLElementTagNameMap>(
  tag: K,
  className?: string,
  text?: string,
): HTMLElementTagNameMap[K] {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (text) element.textContent = text;
  return element;
}

function createSection(
  id: string,
  eyebrow: string,
  title: string,
  description: string,
): HTMLElement {
  const section = createElement('section', 'catalog-section');
  const header = createElement('header', 'catalog-section__header');
  const eyebrowElement = createElement('span', 'catalog-eyebrow', eyebrow);
  const heading = createElement('h2', 'catalog-section__title', title);
  const copy = createElement('p', 'catalog-section__description', description);
  section.id = id;
  header.append(eyebrowElement, heading, copy);
  section.append(header);
  return section;
}

function createDemo(label: string): HTMLDivElement {
  const demo = createElement('div', 'component-demo');
  demo.append(createElement('span', 'component-demo__label', label));
  return demo;
}

function createRow(): HTMLDivElement {
  return createElement('div', 'component-row');
}

let mode: ThemeMode = 'system';
const systemTheme = window.matchMedia('(prefers-color-scheme: dark)');
const toastRegion = createToastRegion();
document.body.append(toastRegion.element);

const topbar = createElement('header', 'catalog-topbar');
const topbarInner = createElement('div', 'catalog-topbar__inner');
const brand = createElement('a', 'catalog-brand');
const brandMark = createElement('span', 'catalog-brand__mark');
const brandCopy = createElement('span', 'catalog-brand__copy');
brand.href = '#top';
brandMark.append(createIcon('sparkles', 18));
brandCopy.append(
  createElement('strong', '', 'Majom UI'),
  createElement('small', '', 'Component catalog'),
);
brand.append(brandMark, brandCopy);

const themeButton = createButton({
  label: 'Theme: system',
  variant: 'secondary',
  size: 'small',
  onClick: () => {
    mode = nextThemeMode(mode);
    renderTheme();
  },
});

topbarInner.append(brand, themeButton);
topbar.append(topbarInner);

const page = createElement('main', 'catalog-page');
page.id = 'top';

const hero = createElement('section', 'catalog-hero');
const heroCopy = createElement('div', 'catalog-hero__copy');
const heroMeta = createElement('div', 'catalog-hero__meta');
heroMeta.append(
  createBadge({ label: 'v0.1.0', tone: 'accent' }),
  createBadge({ label: 'Browser native', tone: 'success' }),
  createBadge({ label: '15 components' }),
);
heroCopy.append(
  heroMeta,
  createElement(
    'h1',
    'catalog-hero__title',
    'A shared visual language for Majom.',
  ),
  createElement(
    'p',
    'catalog-hero__description',
    'Framework-agnostic controls, fields, feedback, and overlays designed to feel consistent across every Majom product.',
  ),
);

const heroPreview = createSurface({
  title: 'Ready to compose',
  description: 'Small APIs, semantic tokens, accessible defaults.',
  tone: 'accent',
});
const heroActions = createRow();
heroActions.append(
  createButton({ label: 'Explore components', size: 'small' }),
  createIconButton({ label: 'Add component', icon: 'plus', size: 'small' }),
);
heroPreview.append(heroActions);
hero.append(heroCopy, heroPreview);
page.append(hero);

const foundations = createSection(
  'foundations',
  '01 · Foundations',
  'Tokens',
  'Semantic color, spacing, radius, and elevation values adapt automatically between light and dark themes.',
);
const swatches = createElement('div', 'swatch-grid');
const swatchData: ReadonlyArray<readonly [string, string]> = [
  ['Accent', 'var(--majom-color-accent)'],
  ['Surface', 'var(--majom-color-surface)'],
  ['Success', 'var(--majom-color-success)'],
  ['Warning', 'var(--majom-color-warning)'],
  ['Danger', 'var(--majom-color-danger)'],
];

for (const [label, color] of swatchData) {
  const swatch = createElement('div', 'swatch');
  const sample = createElement('span', 'swatch__sample');
  sample.style.background = color;
  swatch.append(sample, createElement('span', 'swatch__label', label));
  swatches.append(swatch);
}

const foundationArchitecture = createDemo('System architecture');
const architectureStack = createElement('div', 'architecture-stack');
for (const [index, title, description] of [
  ['01', 'Scales', 'Type, space, geometry, motion'],
  ['02', 'Semantics', 'Canvas, layers, ink, status'],
  ['03', 'Anatomy', 'Control, surface, label, title, copy'],
  ['04', 'Recipes', 'Button, Modal, Actions Card'],
] as const) {
  const layer = createElement('div', 'architecture-layer');
  layer.append(
    createElement('span', 'architecture-layer__index', index),
    createElement('strong', 'architecture-layer__title', title),
    createElement('small', 'architecture-layer__copy', description),
  );
  architectureStack.append(layer);
}
foundationArchitecture.append(architectureStack);

const foundationSpecimens = createElement('div', 'foundation-specimens');
const typeSpecimen = createDemo('Type roles');
const typeStack = createElement('div', 'type-stack');
typeStack.append(
  createElement(
    'span',
    'type-specimen type-specimen--eyebrow',
    'Eyebrow · Context',
  ),
  createElement(
    'strong',
    'type-specimen type-specimen--title',
    'Title · Intent',
  ),
  createElement(
    'span',
    'type-specimen type-specimen--copy',
    'Copy · Meaning and guidance across every Majom product.',
  ),
);
typeSpecimen.append(typeStack);

const geometrySpecimen = createDemo('Geometry');
const geometryRow = createElement('div', 'geometry-row');
for (const [label, radius] of [
  ['XS · 6', 'var(--majom-radius-xs)'],
  ['SM · 10', 'var(--majom-radius-sm)'],
  ['MD · 14', 'var(--majom-radius-md)'],
  ['LG · 18', 'var(--majom-radius-lg)'],
] as const) {
  const item = createElement('span', 'geometry-sample');
  item.style.borderRadius = radius;
  item.append(createElement('small', '', label));
  geometryRow.append(item);
}
geometrySpecimen.append(geometryRow);
foundationSpecimens.append(typeSpecimen, geometrySpecimen);

const foundationContent = createElement('div', 'foundation-content');
foundationContent.append(swatches, foundationArchitecture, foundationSpecimens);
foundations.append(foundationContent);
page.append(foundations);

const actions = createSection(
  'actions',
  '02 · Actions',
  'Buttons',
  'Clear hierarchy for primary, secondary, quiet, destructive, and icon-only actions.',
);
const actionGrid = createElement('div', 'demo-grid');
const variantsDemo = createDemo('Variants');
const variantsRow = createRow();
variantsRow.append(
  createButton({ label: 'Primary' }),
  createButton({ label: 'Secondary', variant: 'secondary' }),
  createButton({ label: 'Ghost', variant: 'ghost' }),
  createButton({ label: 'Danger', variant: 'danger' }),
  createButton({ label: 'Disabled', disabled: true }),
);
variantsDemo.append(variantsRow);

const sizesDemo = createDemo('Sizes & icons');
const sizesRow = createRow();
sizesRow.append(
  createButton({ label: 'Small', size: 'small' }),
  createButton({ label: 'Medium', size: 'medium' }),
  createButton({ label: 'Large', size: 'large' }),
  createIconButton({ label: 'Add item', icon: 'plus', size: 'small' }),
  createIconButton({ label: 'Information', icon: 'info' }),
  createIconButton({
    label: 'Quiet action',
    icon: 'sparkles',
    variant: 'ghost',
    size: 'large',
  }),
);
sizesDemo.append(sizesRow);
actionGrid.append(variantsDemo, sizesDemo);
actions.append(actionGrid);
page.append(actions);

const fields = createSection(
  'fields',
  '03 · Inputs',
  'Form controls',
  'Labels, guidance, validation, disabled states, and mobile-safe input sizing are built into each field.',
);
const fieldGrid = createElement('div', 'field-grid');
const nameField = createTextField({
  label: 'Workspace name',
  placeholder: 'My Majom space',
  helperText: 'Visible to everyone in this workspace.',
  required: true,
});
const errorField = createTextField({
  label: 'Email address',
  type: 'email',
  value: 'hello@',
  error: 'Enter a complete email address.',
});
const disabledField = createTextField({
  label: 'Account ID',
  value: 'majom-2048',
  disabled: true,
});
const productField = createSelectField({
  label: 'Majom product',
  placeholder: 'Choose a product',
  helperText: 'This controls the product theme preview.',
  options: [
    { label: 'Majom Canvas', value: 'canvas' },
    { label: 'Majom Actions', value: 'actions' },
    { label: 'Flying Thoughts', value: 'thoughts' },
    { label: 'Flying Questions', value: 'questions' },
  ],
});
fieldGrid.append(
  nameField.element,
  errorField.element,
  disabledField.element,
  productField.element,
);

const checkboxDemo = createDemo('Checkbox states');
const checkboxGrid = createElement('div', 'checkbox-grid');
checkboxGrid.append(
  createCheckbox({
    label: 'Share theme across products',
    description: 'New Majom apps will inherit these semantic tokens.',
    checked: true,
  }).element,
  createCheckbox({
    label: 'Enable experimental controls',
    description: 'Preview components before they are stable.',
  }).element,
  createCheckbox({ label: 'Unavailable option', disabled: true }).element,
);
checkboxDemo.append(checkboxGrid);
fields.append(fieldGrid, checkboxDemo);
page.append(fields);

const feedback = createSection(
  'feedback',
  '04 · Feedback',
  'Status & surfaces',
  'Compact badges and calm structural surfaces communicate state without adding unnecessary chrome.',
);
const badgeDemo = createDemo('Badge tones');
const badgeRow = createRow();
badgeRow.append(
  createBadge({ label: 'Neutral' }),
  createBadge({ label: 'Accent', tone: 'accent' }),
  createBadge({ label: 'Synced', tone: 'success' }),
  createBadge({ label: 'Needs review', tone: 'warning' }),
  createBadge({ label: 'Blocked', tone: 'danger' }),
);
badgeDemo.append(badgeRow);

const surfaceGrid = createElement('div', 'surface-grid');
surfaceGrid.append(
  createSurface({
    title: 'Default surface',
    description: 'For content that needs a clear container.',
    content: 'One border, one purpose, and enough space to stay legible.',
  }),
  createSurface({
    title: 'Subtle surface',
    description: 'For quiet grouping inside a larger workspace.',
    content: 'Uses contrast rather than elevation to establish hierarchy.',
    tone: 'subtle',
  }),
  createSurface({
    title: 'Accent surface',
    description: 'For onboarding, highlights, or selected contexts.',
    content: 'Keeps the product accent present without overwhelming content.',
    tone: 'accent',
  }),
);
const feedbackContent = createElement('div', 'feedback-content');
feedbackContent.append(badgeDemo, surfaceGrid);
feedback.append(feedbackContent);
page.append(feedback);

const actionsKit = createSection(
  'actions-kit',
  '05 · Product kit',
  'Majom Actions',
  'The visual language from Actions is available as isolated, browser-native components without carrying application state or canvas logic into the library.',
);

const actionsCardGrid = createElement('div', 'actions-card-grid');
const actionsCardData: ReadonlyArray<readonly [ActionsCardType, string]> = [
  ['thought', 'What if planning felt lighter?'],
  ['action', 'Outline the next release'],
  ['achievement', 'Ship the shared UI system'],
  ['task', 'Review component states'],
  ['requirement', 'All controls support keyboard navigation'],
  ['gap', 'Missing loading state'],
  ['vector', 'Build a consistent product language'],
  ['goal', 'Launch Majom UI'],
];

for (const [type, title] of actionsCardData) {
  actionsCardGrid.append(
    createActionsCard({
      type,
      title,
      ...(type === 'action'
        ? {
            canOpen: true,
            onOpen: () => {
              toastRegion.show({
                title: 'Action opened',
                message: title,
                tone: 'info',
              });
            },
          }
        : {}),
    }),
  );
}

const actionsInteractionGrid = createElement('div', 'actions-interaction-grid');
const decompositionDemo = createDemo('Decomposition');
const decompositionStack = createElement('div', 'actions-decomposition-stack');
decompositionStack.append(
  createActionsDecompositionCard({
    title: 'Prepare the release',
    role: 'root',
    onOpen: () => {
      toastRegion.show({ title: 'Root action opened', tone: 'info' });
    },
  }),
  createActionsDecompositionCard({
    title: 'Verify the component catalog',
    role: 'step',
    onOpen: () => {
      toastRegion.show({ title: 'Step opened', tone: 'info' });
    },
  }),
);
decompositionDemo.append(decompositionStack);

const connectionDemo = createDemo('Connections');
const connectionRow = createRow();
for (const [state, title, count] of [
  [ActionsConnectionState.IDLE, 'Manage connections', 2],
  [ActionsConnectionState.SOURCE, 'Connection source', 2],
  [ActionsConnectionState.AVAILABLE, 'Add connection', null],
  [ActionsConnectionState.SELECTED, 'Connection selected', null],
] as const) {
  connectionRow.append(
    createActionsConnectionButton({
      state,
      title,
      count,
      onClick: () => {
        toastRegion.show({ title, tone: 'info' });
      },
    }).element,
  );
}

const connectionStatus = createActionsConnectionStatus({
  visible: true,
  onRetry: () => {
    connectionStatus.setMessage('Connection restored.');
  },
});
connectionDemo.append(connectionRow, connectionStatus.element);

const guestDemo = createDemo('Guest preview');
guestDemo.classList.add('actions-guest-demo');
guestDemo.append(createActionsGuestPreview());
actionsInteractionGrid.append(decompositionDemo, connectionDemo, guestDemo);

const upstreamDemo = createDemo('Upstream board · drag cards or use arrows');
let upstreamItems: ActionsUpstreamItem[] = [
  { id: 'a1', title: 'Capture the release idea', stage: 'inbox', rank: 0 },
  { id: 'a2', title: 'Research component states', stage: 'explore', rank: 0 },
  { id: 'a3', title: 'Shape the public API', stage: 'shape', rank: 0 },
  { id: 'a4', title: 'Publish the first catalog', stage: 'ready', rank: 0 },
  { id: 'a5', title: 'Document product namespaces', stage: 'inbox', rank: 1 },
];
const handleUpstreamMove = ({
  actionId,
  stage,
  position,
}: ActionsUpstreamMove): void => {
  upstreamItems = upstreamItems.map((item) =>
    item.id === actionId ? { ...item, stage, rank: position } : item,
  );
  upstreamBoard.render({ items: upstreamItems });
};
const upstreamBoard = createActionsUpstreamBoard({
  items: upstreamItems,
  onMove: handleUpstreamMove,
});
upstreamDemo.append(upstreamBoard.element);

const actionsKitContent = createElement('div', 'actions-kit-content');
actionsKitContent.append(actionsCardGrid, actionsInteractionGrid, upstreamDemo);
actionsKit.append(actionsKitContent);
page.append(actionsKit);

const overlays = createSection(
  'overlays',
  '06 · Overlays',
  'Modal & toast',
  'Interactive feedback retains focus, exposes semantic roles, and provides explicit dismissal.',
);
const overlayDemo = createDemo('Try the interactions');
const overlayRow = createRow();
const modalContent = createElement(
  'p',
  'modal-demo-copy',
  'This dialog is rendered by the same browser-native API that consuming Majom applications will use.',
);
const modal = createModal({
  title: 'Create a shared component',
  description: 'Accessible focus and dismissal behavior are included.',
  content: modalContent,
});
modal.footer.append(
  createButton({
    label: 'Cancel',
    variant: 'ghost',
    onClick: () => modal.close(),
  }),
  createButton({
    label: 'Create component',
    onClick: () => {
      modal.close();
      toastRegion.show({
        title: 'Component created',
        message: 'The new primitive is ready for the catalog.',
        tone: 'success',
      });
    },
  }),
);

const toastExamples: Array<[string, ToastTone]> = [
  ['Info toast', 'info'],
  ['Success toast', 'success'],
  ['Warning toast', 'warning'],
  ['Danger toast', 'danger'],
];

overlayRow.append(
  createButton({
    label: 'Open modal',
    onClick: () => modal.open(),
  }),
);

for (const [label, tone] of toastExamples) {
  overlayRow.append(
    createButton({
      label,
      variant: 'secondary',
      onClick: () => {
        toastRegion.show({
          title: label,
          message: 'Majom UI keeps feedback consistent across products.',
          tone,
        });
      },
    }),
  );
}

overlayDemo.append(overlayRow);
overlays.append(overlayDemo);
page.append(overlays);

const footer = createElement('footer', 'catalog-footer');
footer.append(
  createElement('span', '', 'Majom UI · framework-agnostic by design'),
  createBadge({ label: '15 components', tone: 'accent' }),
);
page.append(footer);

function renderTheme(): void {
  const resolvedTheme = resolveTheme(mode, systemTheme.matches);
  document.documentElement.dataset.theme = resolvedTheme;
  document.documentElement.style.colorScheme = resolvedTheme;
  themeButton.textContent = `Theme: ${mode}`;
  themeButton.setAttribute(
    'aria-label',
    `Current theme: ${mode}. Change theme.`,
  );
}

systemTheme.addEventListener('change', renderTheme);
app.append(topbar, page);
renderTheme();
