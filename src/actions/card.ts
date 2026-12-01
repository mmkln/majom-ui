import { createIcon, type IconName } from '../components/icon.js';
import { applyAnatomy } from '../internal/anatomy.js';

export type ActionsCardType =
  | 'action'
  | 'vector'
  | 'thought'
  | 'goal'
  | 'task'
  | 'achievement'
  | 'requirement'
  | 'gap';

export interface ActionsCardOptions {
  type: ActionsCardType;
  title: string;
  loading?: boolean;
  canOpen?: boolean;
  onOpen?: () => void;
}

const cardConfig: Record<ActionsCardType, { label: string; icon: IconName }> = {
  action: { label: 'Action', icon: 'action' },
  vector: { label: 'Vector', icon: 'vector' },
  thought: { label: 'Thought', icon: 'thought' },
  goal: { label: 'Goal', icon: 'target' },
  task: { label: 'Task', icon: 'task' },
  achievement: { label: 'Achievement', icon: 'achievement' },
  requirement: { label: 'Requirement', icon: 'requirement' },
  gap: { label: 'Gap', icon: 'gap' },
};

function createSkeleton(): HTMLSpanElement {
  const skeleton = document.createElement('span');
  const firstLine = document.createElement('span');
  const secondLine = document.createElement('span');
  skeleton.className = 'majom-actions-card-skeleton';
  skeleton.setAttribute('aria-hidden', 'true');
  firstLine.className = 'majom-actions-card-skeleton__line';
  secondLine.className =
    'majom-actions-card-skeleton__line majom-actions-card-skeleton__line--short';
  skeleton.append(firstLine, secondLine);
  return skeleton;
}

function createTitle(
  title: string,
  className: string,
  loading: boolean,
  quoted = false,
): HTMLElement {
  const element = quoted
    ? document.createElement('blockquote')
    : document.createElement('p');
  element.className = className;
  applyAnatomy(element, 'title');
  if (loading) element.append(createSkeleton());
  else element.textContent = quoted ? `“${title}”` : title;
  return element;
}

export function createActionsCard(options: ActionsCardOptions): HTMLElement {
  const { type, title, loading = false, canOpen = false, onOpen } = options;
  const config = cardConfig[type];
  const article = document.createElement('article');
  article.classList.add('majom-actions-card', `majom-actions-card--${type}`);
  applyAnatomy(article, 'surface');
  article.dataset.cardType = type;
  article.toggleAttribute('data-loading', loading);
  article.setAttribute('aria-busy', String(loading));

  if (type === 'thought') {
    article.append(
      createTitle(title, 'majom-actions-card__thought-quote', loading, true),
    );
    return article;
  }

  if (type === 'achievement' || type === 'task') {
    const header = document.createElement('header');
    const icon = document.createElement('span');
    const label = document.createElement('span');
    header.className = 'majom-actions-card__editorial-header';
    icon.className = 'majom-actions-card__editorial-icon';
    label.className = 'majom-actions-card__editorial-label';
    applyAnatomy(label, 'eyebrow');
    label.textContent = config.label;
    icon.append(createIcon(config.icon));
    header.append(icon, label);
    article.append(
      header,
      createTitle(title, 'majom-actions-card__editorial-title', loading),
    );
    return article;
  }

  if (type === 'requirement') {
    const icon = document.createElement('span');
    const content = document.createElement('div');
    const label = document.createElement('span');
    icon.className = 'majom-actions-card__requirement-icon';
    content.className = 'majom-actions-card__requirement-content';
    label.className = 'majom-actions-card__requirement-label';
    applyAnatomy(label, 'eyebrow');
    label.textContent = config.label;
    icon.append(createIcon(config.icon));
    content.append(
      label,
      createTitle(title, 'majom-actions-card__requirement-title', loading),
    );
    article.append(icon, content);
    return article;
  }

  if (type === 'gap') {
    const header = document.createElement('header');
    const icon = document.createElement('span');
    const label = document.createElement('span');
    header.className = 'majom-actions-card__gap-header';
    icon.className = 'majom-actions-card__gap-icon';
    label.className = 'majom-actions-card__gap-label';
    applyAnatomy(label, 'eyebrow');
    label.textContent = config.label;
    header.append(icon, label);
    article.append(
      header,
      createTitle(title, 'majom-actions-card__gap-title', loading),
    );
    return article;
  }

  if (type === 'action') {
    const content = document.createElement('div');
    const openButton = document.createElement('button');
    content.className = 'majom-actions-card__action-content';
    content.append(
      createTitle(title, 'majom-actions-card__action-title', loading),
    );
    openButton.className = 'majom-actions-card__open';
    applyAnatomy(openButton, 'control', 'iconControl');
    openButton.type = 'button';
    openButton.disabled = !canOpen || loading;
    openButton.setAttribute('aria-label', 'Open action');
    openButton.append(createIcon('chevron-right'));
    if (onOpen) openButton.addEventListener('click', onOpen);
    article.append(content, openButton);
    return article;
  }

  const icon = document.createElement('span');
  const body = document.createElement('div');
  icon.className = 'majom-actions-card__icon';
  body.className = 'majom-actions-card__body';
  icon.append(createIcon(config.icon));
  body.append(createTitle(title, 'majom-actions-card__regular-title', loading));
  article.append(icon, body);
  return article;
}
