import { createIconButton } from './icon-button.js';
import { applyAnatomy } from '../internal/anatomy.js';

let modalId = 0;

export interface ModalOptions {
  title: string;
  description?: string;
  content?: Node | string;
  dismissible?: boolean;
  closeLabel?: string;
  onClose?: () => void;
}

export interface ModalController {
  element: HTMLDialogElement;
  body: HTMLDivElement;
  footer: HTMLDivElement;
  open(): void;
  close(): void;
  destroy(): void;
}

export function createModal(options: ModalOptions): ModalController {
  const {
    title,
    description,
    content,
    dismissible = true,
    closeLabel = 'Close dialog',
    onClose,
  } = options;

  const titleId = `majom-modal-${++modalId}-title`;
  const descriptionId = `${titleId}-description`;
  const element = document.createElement('dialog');
  const panel = document.createElement('div');
  const header = document.createElement('header');
  const headingGroup = document.createElement('div');
  const heading = document.createElement('h2');
  const body = document.createElement('div');
  const footer = document.createElement('div');
  const closeButton = createIconButton({
    label: closeLabel,
    icon: 'close',
    variant: 'ghost',
  });
  let previouslyFocused: HTMLElement | null = null;

  element.className = 'majom-modal';
  element.setAttribute('aria-labelledby', titleId);
  panel.className = 'majom-modal__panel';
  applyAnatomy(panel, 'surface');
  header.className = 'majom-modal__header';
  headingGroup.className = 'majom-modal__heading-group';
  heading.className = 'majom-modal__title';
  applyAnatomy(heading, 'title');
  heading.id = titleId;
  heading.textContent = title;
  body.className = 'majom-modal__body';
  applyAnatomy(body, 'copy');
  footer.className = 'majom-modal__footer';

  headingGroup.append(heading);

  if (description) {
    const descriptionElement = document.createElement('p');
    descriptionElement.id = descriptionId;
    descriptionElement.className = 'majom-modal__description';
    applyAnatomy(descriptionElement, 'copy');
    descriptionElement.textContent = description;
    element.setAttribute('aria-describedby', descriptionId);
    headingGroup.append(descriptionElement);
  }

  if (content) {
    if (typeof content === 'string') body.textContent = content;
    else body.append(content);
  }

  header.append(headingGroup);
  if (dismissible) header.append(closeButton);
  panel.append(header, body, footer);
  element.append(panel);

  const restoreFocus = (): void => {
    previouslyFocused?.focus();
    previouslyFocused = null;
  };

  const close = (): void => {
    if (!element.open) return;
    if (typeof element.close === 'function') element.close();
    else element.removeAttribute('open');
  };

  const closeListener = (): void => {
    restoreFocus();
    onClose?.();
  };

  const cancelListener = (event: Event): void => {
    if (!dismissible) event.preventDefault();
  };

  const backdropListener = (event: MouseEvent): void => {
    if (dismissible && event.target === element) close();
  };

  closeButton.addEventListener('click', close);
  element.addEventListener('close', closeListener);
  element.addEventListener('cancel', cancelListener);
  element.addEventListener('click', backdropListener);

  return {
    element,
    body,
    footer,
    open(): void {
      if (element.open) return;
      previouslyFocused =
        document.activeElement instanceof HTMLElement
          ? document.activeElement
          : null;

      if (!element.isConnected) document.body.append(element);
      if (typeof element.showModal === 'function') element.showModal();
      else element.setAttribute('open', '');

      queueMicrotask(() => {
        const focusTarget = element.querySelector<HTMLElement>(
          'button, input, select, textarea, [tabindex]:not([tabindex="-1"])',
        );
        focusTarget?.focus();
      });
    },
    close,
    destroy(): void {
      closeButton.removeEventListener('click', close);
      element.removeEventListener('close', closeListener);
      element.removeEventListener('cancel', cancelListener);
      element.removeEventListener('click', backdropListener);
      element.remove();
      restoreFocus();
    },
  };
}
