export const anatomyClass = Object.freeze({
  control: 'majom-anatomy-control',
  iconControl: 'majom-anatomy-icon-control',
  surface: 'majom-anatomy-surface',
  label: 'majom-anatomy-label',
  eyebrow: 'majom-anatomy-eyebrow',
  title: 'majom-anatomy-title',
  copy: 'majom-anatomy-copy',
} as const);

export type AnatomyRole = keyof typeof anatomyClass;

export function applyAnatomy<T extends Element>(
  element: T,
  ...roles: readonly AnatomyRole[]
): T {
  element.classList.add(...roles.map((role) => anatomyClass[role]));
  return element;
}
