import { applyAnatomy } from '../internal/anatomy.js';

export type BadgeTone = 'neutral' | 'accent' | 'success' | 'warning' | 'danger';

export interface BadgeOptions {
  label: string;
  tone?: BadgeTone;
}

export function createBadge(options: BadgeOptions): HTMLSpanElement {
  const { label, tone = 'neutral' } = options;
  const badge = document.createElement('span');
  badge.textContent = label;
  badge.classList.add('majom-badge', `majom-badge--${tone}`);
  applyAnatomy(badge, 'label');
  return badge;
}
