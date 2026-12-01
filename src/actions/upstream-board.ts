import { applyAnatomy } from '../internal/anatomy.js';

export type ActionsUpstreamStage = 'inbox' | 'explore' | 'shape' | 'ready';

export interface ActionsUpstreamItem {
  id: string;
  title: string;
  stage: ActionsUpstreamStage;
  rank: number;
}

export interface ActionsUpstreamMove {
  actionId: string;
  stage: ActionsUpstreamStage;
  position: number;
}

export interface ActionsUpstreamBoardOptions {
  items?: readonly ActionsUpstreamItem[];
  loading?: boolean;
  saving?: boolean;
  error?: string | Error | null;
  onMove?: (move: ActionsUpstreamMove) => void;
}

export interface ActionsUpstreamBoardController {
  element: HTMLDivElement;
  render: (options: Omit<ActionsUpstreamBoardOptions, 'onMove'>) => void;
  destroy: () => void;
}

const stages: ReadonlyArray<{
  id: ActionsUpstreamStage;
  label: string;
}> = [
  { id: 'inbox', label: 'Inbox' },
  { id: 'explore', label: 'Explore' },
  { id: 'shape', label: 'Shape' },
  { id: 'ready', label: 'Ready' },
];

function insertionPosition(
  container: Element,
  clientY: number,
  draggedActionId: string,
): number {
  const cards = [
    ...container.querySelectorAll<HTMLElement>('[data-action-id]'),
  ].filter((card) => card.dataset.actionId !== draggedActionId);
  const index = cards.findIndex((card) => {
    const rectangle = card.getBoundingClientRect();
    return clientY < rectangle.top + rectangle.height / 2;
  });
  return index < 0 ? cards.length : index;
}

export function createActionsUpstreamBoard(
  options: ActionsUpstreamBoardOptions = {},
): ActionsUpstreamBoardController {
  const element = document.createElement('div');
  let draggedActionId: string | null = null;
  let dropTarget: Omit<ActionsUpstreamMove, 'actionId'> | null = null;
  let currentItems: readonly ActionsUpstreamItem[] = [];
  let disabled = false;
  element.className = 'majom-actions-upstream-board';
  element.setAttribute('aria-label', 'Actions upstream board');

  function clearDragUi(): void {
    element.querySelector('.majom-actions-upstream-drop-indicator')?.remove();
    element.querySelector('.is-dragging')?.classList.remove('is-dragging');
    element
      .querySelector('.is-drop-target')
      ?.classList.remove('is-drop-target');
    draggedActionId = null;
    dropTarget = null;
  }

  function moveWithKeyboard(actionId: string, direction: -1 | 1): void {
    const item = currentItems.find(({ id }) => id === actionId);
    if (!item || disabled) return;
    const currentStageIndex = stages.findIndex(({ id }) => id === item.stage);
    const targetStage = stages[currentStageIndex + direction];
    if (!targetStage) return;
    const position = currentItems.filter(
      ({ stage }) => stage === targetStage.id,
    ).length;
    options.onMove?.({ actionId, stage: targetStage.id, position });
  }

  function createCard(item: ActionsUpstreamItem): HTMLElement {
    const card = document.createElement('article');
    const title = document.createElement('strong');
    const controls = document.createElement('span');
    card.className = 'majom-actions-upstream-card';
    applyAnatomy(card, 'surface');
    card.dataset.actionId = item.id;
    card.draggable = !disabled;
    card.setAttribute('role', 'listitem');
    title.textContent = item.title;
    controls.className = 'majom-actions-upstream-card__controls';

    for (const [label, direction] of [
      ['Move left', -1],
      ['Move right', 1],
    ] as const) {
      const button = document.createElement('button');
      button.type = 'button';
      applyAnatomy(button, 'control', 'iconControl');
      button.textContent = direction < 0 ? '←' : '→';
      button.disabled =
        disabled ||
        (direction < 0 && item.stage === stages[0]?.id) ||
        (direction > 0 && item.stage === stages.at(-1)?.id);
      button.setAttribute('aria-label', `${label}: ${item.title}`);
      button.addEventListener('click', () =>
        moveWithKeyboard(item.id, direction),
      );
      controls.append(button);
    }

    card.append(title, controls);
    return card;
  }

  function handleDragStart(event: DragEvent): void {
    if (!(event.target instanceof Element) || !event.dataTransfer) return;
    const card = event.target.closest<HTMLElement>('[data-action-id]');
    if (!card || card.draggable !== true || !card.dataset.actionId) return;
    draggedActionId = card.dataset.actionId;
    card.classList.add('is-dragging');
    event.dataTransfer.effectAllowed = 'move';
    event.dataTransfer.setData('text/plain', draggedActionId);
  }

  function handleDragOver(event: DragEvent): void {
    if (!draggedActionId || !(event.target instanceof Element)) return;
    const container = event.target.closest<HTMLElement>('[data-stage-items]');
    const column = container?.closest<HTMLElement>('[data-stage]');
    const stage = column?.dataset.stage as ActionsUpstreamStage | undefined;
    if (!container || !column || !stage) return;
    event.preventDefault();
    if (event.dataTransfer) event.dataTransfer.dropEffect = 'move';
    const position = insertionPosition(
      container,
      event.clientY,
      draggedActionId,
    );
    element
      .querySelector('.is-drop-target')
      ?.classList.remove('is-drop-target');
    column.classList.add('is-drop-target');
    element.querySelector('.majom-actions-upstream-drop-indicator')?.remove();
    const indicator = document.createElement('div');
    indicator.className = 'majom-actions-upstream-drop-indicator';
    indicator.setAttribute('aria-hidden', 'true');
    const cards = [
      ...container.querySelectorAll<HTMLElement>('[data-action-id]'),
    ].filter((card) => card.dataset.actionId !== draggedActionId);
    if (position >= cards.length) container.append(indicator);
    else cards[position]?.before(indicator);
    dropTarget = { stage, position };
  }

  function handleDrop(event: DragEvent): void {
    if (!draggedActionId || !dropTarget) return;
    event.preventDefault();
    const move = { actionId: draggedActionId, ...dropTarget };
    clearDragUi();
    options.onMove?.(move);
  }

  function render(next: Omit<ActionsUpstreamBoardOptions, 'onMove'>): void {
    clearDragUi();
    currentItems = next.items ?? [];
    disabled = (next.loading ?? false) || (next.saving ?? false);
    element.replaceChildren();

    for (const stage of stages) {
      const items = currentItems
        .filter((item) => item.stage === stage.id)
        .sort((left, right) => left.rank - right.rank);
      const column = document.createElement('section');
      const header = document.createElement('header');
      const heading = document.createElement('h3');
      const count = document.createElement('span');
      const list = document.createElement('div');
      column.className = 'majom-actions-upstream-column';
      applyAnatomy(column, 'surface');
      column.dataset.stage = stage.id;
      header.className = 'majom-actions-upstream-column__header';
      heading.textContent = stage.label;
      applyAnatomy(heading, 'title');
      count.className = 'majom-actions-upstream-column__count';
      count.textContent = String(items.length);
      count.setAttribute('aria-label', `${items.length} actions`);
      list.className = 'majom-actions-upstream-column__items';
      list.dataset.stageItems = '';
      list.setAttribute('role', 'list');
      list.setAttribute('aria-label', `${stage.label} actions`);
      list.append(...items.map(createCard));
      header.append(heading, count);
      column.append(header, list);
      element.append(column);
    }

    if (next.loading || next.error) {
      const status = document.createElement('p');
      status.className = 'majom-actions-upstream-board__status';
      status.setAttribute('role', 'status');
      status.textContent = next.loading
        ? 'Loading actions…'
        : next.error instanceof Error
          ? next.error.message
          : (next.error ?? 'Couldn’t load actions.');
      element.append(status);
    }
  }

  element.addEventListener('dragstart', handleDragStart);
  element.addEventListener('dragover', handleDragOver);
  element.addEventListener('drop', handleDrop);
  element.addEventListener('dragend', clearDragUi);
  render(options);

  return Object.freeze({
    element,
    render,
    destroy: () => {
      element.removeEventListener('dragstart', handleDragStart);
      element.removeEventListener('dragover', handleDragOver);
      element.removeEventListener('drop', handleDrop);
      element.removeEventListener('dragend', clearDragUi);
      element.remove();
    },
  });
}
