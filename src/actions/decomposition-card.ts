import { createActionsIcon } from './icon.js';

export type ActionsDecompositionRole = 'root' | 'step';

export interface ActionsDecompositionCardOptions {
  title: string;
  role?: ActionsDecompositionRole;
  loading?: boolean;
  canOpen?: boolean;
  onOpen?: () => void;
}

export function createActionsDecompositionCard(
  options: ActionsDecompositionCardOptions,
): HTMLElement {
  const {
    title,
    role = 'step',
    loading = false,
    canOpen = true,
    onOpen,
  } = options;
  const article = document.createElement('article');
  const content = document.createElement('div');
  const heading = document.createElement('strong');
  const openButton = document.createElement('button');

  article.classList.add(
    'majom-actions-decomposition-card',
    `majom-actions-decomposition-card--${role}`,
  );
  article.toggleAttribute('data-loading', loading);
  article.setAttribute('aria-busy', String(loading));
  content.className = 'majom-actions-decomposition-card__content';
  heading.className = 'majom-actions-decomposition-card__title';
  heading.textContent = loading ? 'Loading action…' : title;
  openButton.className = 'majom-actions-decomposition-card__open';
  openButton.type = 'button';
  openButton.disabled = !canOpen || loading;
  openButton.setAttribute('aria-label', 'Open action');
  openButton.append(createActionsIcon('chevron-right'));
  if (onOpen) openButton.addEventListener('click', onOpen);
  content.append(heading);
  article.append(content, openButton);
  return article;
}
