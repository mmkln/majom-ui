import { createIcon } from '../components/icon.js';
import { applyAnatomy } from '../internal/anatomy.js';

export const ActionsConnectionState = Object.freeze({
  IDLE: 'idle',
  SOURCE: 'source',
  AVAILABLE: 'available',
  SELECTED: 'selected',
} as const);

export type ActionsConnectionState =
  (typeof ActionsConnectionState)[keyof typeof ActionsConnectionState];

export interface ActionsConnectionStateInput {
  editing?: boolean;
  source?: boolean;
  selected?: boolean;
}

export function getActionsConnectionState({
  editing = false,
  source = false,
  selected = false,
}: ActionsConnectionStateInput = {}): ActionsConnectionState {
  if (!editing) return ActionsConnectionState.IDLE;
  if (source) return ActionsConnectionState.SOURCE;
  if (selected) return ActionsConnectionState.SELECTED;
  return ActionsConnectionState.AVAILABLE;
}

export interface ActionsConnectionButtonOptions {
  state?: ActionsConnectionState;
  title?: string;
  ariaLabel?: string;
  count?: number | null;
  onClick?: (event: MouseEvent) => void;
}

export interface ActionsConnectionButtonController {
  element: HTMLButtonElement;
  update: (options: Omit<ActionsConnectionButtonOptions, 'onClick'>) => void;
  destroy: () => void;
}

export function createActionsConnectionButton(
  options: ActionsConnectionButtonOptions = {},
): ActionsConnectionButtonController {
  const element = document.createElement('button');
  const countElement = document.createElement('span');
  const icons = document.createElement('span');
  const onClick = options.onClick;

  element.className = 'majom-actions-connection-action';
  applyAnatomy(element, 'control', 'iconControl');
  element.type = 'button';
  icons.className = 'majom-actions-connection-action__icons';
  countElement.className = 'majom-actions-connection-action__count';
  countElement.hidden = true;

  for (const [state, icon] of [
    [ActionsConnectionState.IDLE, 'link'],
    [ActionsConnectionState.SOURCE, 'checkmark'],
    [ActionsConnectionState.AVAILABLE, 'plus'],
    [ActionsConnectionState.SELECTED, 'checkmark'],
  ] as const) {
    const holder = document.createElement('span');
    holder.className = 'majom-actions-connection-action__icon';
    holder.dataset.state = state;
    holder.append(createIcon(icon));
    icons.append(holder);
  }

  element.append(icons, countElement);
  if (onClick) element.addEventListener('click', onClick);

  function update(next: Omit<ActionsConnectionButtonOptions, 'onClick'>): void {
    const state = next.state ?? ActionsConnectionState.IDLE;
    const title = next.title ?? 'Manage connections';
    const showCount = Number.isInteger(next.count) && Number(next.count) >= 0;
    element.dataset.state = state;
    element.title = title;
    element.setAttribute('aria-label', next.ariaLabel ?? title);
    element.setAttribute(
      'aria-pressed',
      String(
        state === ActionsConnectionState.SOURCE ||
          state === ActionsConnectionState.SELECTED,
      ),
    );
    countElement.hidden = !showCount;
    countElement.textContent = showCount ? String(next.count) : '';
  }

  function destroy(): void {
    if (onClick) element.removeEventListener('click', onClick);
    element.remove();
  }

  update(options);
  return Object.freeze({ element, update, destroy });
}
