import { createIcon, type IconName } from '../components/icon.js';
import { applyAnatomy } from '../internal/anatomy.js';

export function createActionsGuestPreview(): HTMLDivElement {
  const preview = document.createElement('div');
  preview.className = 'majom-actions-guest-preview';
  preview.setAttribute('aria-hidden', 'true');

  const connections = document.createElementNS(
    'http://www.w3.org/2000/svg',
    'svg',
  );
  connections.classList.add('majom-actions-guest-preview__connections');
  connections.setAttribute('viewBox', '0 0 320 220');
  connections.setAttribute('preserveAspectRatio', 'none');
  for (const pathData of [
    'M94 48 C196 48 222 68 250 108',
    'M104 174 C198 174 224 146 250 112',
  ]) {
    const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    path.setAttribute('d', pathData);
    connections.append(path);
  }

  const cards: Array<[string, IconName, string, string]> = [
    ['thought', 'thought', 'Thought', 'Capture the idea'],
    ['action', 'action', 'Action', 'Shape the next move'],
    ['task', 'task', 'Task', 'Make it concrete'],
  ];

  preview.append(connections);
  for (const [tone, iconName, label, title] of cards) {
    const card = document.createElement('div');
    const icon = document.createElement('span');
    const copy = document.createElement('span');
    const small = document.createElement('small');
    const strong = document.createElement('strong');
    card.classList.add(
      'majom-actions-guest-preview__card',
      `majom-actions-guest-preview__card--${tone}`,
    );
    applyAnatomy(card, 'surface');
    icon.className = 'majom-actions-guest-preview__icon';
    copy.className = 'majom-actions-guest-preview__copy';
    small.textContent = label;
    applyAnatomy(small, 'eyebrow');
    strong.textContent = title;
    applyAnatomy(strong, 'title');
    icon.append(createIcon(iconName, 18));
    copy.append(small, strong);
    card.append(icon, copy);
    preview.append(card);
  }

  return preview;
}
