import { createIcon } from '../components/icon.js';
import { applyAnatomy } from '../internal/anatomy.js';

export interface ActionsConnectionStatusOptions {
  title?: string;
  message?: string;
  retryLabel?: string;
  visible?: boolean;
  onRetry?: () => void;
  onDismiss?: () => void;
}

export interface ActionsConnectionStatusController {
  element: HTMLElement;
  show: () => void;
  hide: () => void;
  setMessage: (message: string) => void;
  destroy: () => void;
}

export function createActionsConnectionStatus(
  options: ActionsConnectionStatusOptions = {},
): ActionsConnectionStatusController {
  const element = document.createElement('aside');
  const icon = document.createElement('span');
  const title = document.createElement('strong');
  const message = document.createElement('span');
  const retry = document.createElement('button');
  const dismiss = document.createElement('button');

  element.className = 'majom-actions-connection-status';
  applyAnatomy(element, 'surface');
  element.setAttribute('role', 'status');
  element.setAttribute('aria-live', 'polite');
  element.hidden = !(options.visible ?? false);
  icon.className = 'majom-actions-connection-status__icon';
  icon.append(createIcon('warning'));
  title.className = 'majom-actions-connection-status__title';
  applyAnatomy(title, 'title');
  title.textContent = options.title ?? 'Can’t connect to Actions';
  message.className = 'majom-actions-connection-status__copy';
  applyAnatomy(message, 'copy');
  message.textContent = options.message ?? 'Check your connection.';
  retry.className = 'majom-actions-connection-status__retry';
  applyAnatomy(retry, 'control');
  retry.type = 'button';
  retry.textContent = options.retryLabel ?? 'Try again';
  dismiss.className = 'majom-actions-connection-status__close';
  applyAnatomy(dismiss, 'control', 'iconControl');
  dismiss.type = 'button';
  dismiss.setAttribute('aria-label', 'Dismiss connection message');
  dismiss.append(createIcon('close'));

  function handleRetry(): void {
    options.onRetry?.();
  }

  function handleDismiss(): void {
    element.hidden = true;
    options.onDismiss?.();
  }

  retry.addEventListener('click', handleRetry);
  dismiss.addEventListener('click', handleDismiss);
  element.append(icon, title, message, retry, dismiss);

  return Object.freeze({
    element,
    show: () => {
      element.hidden = false;
    },
    hide: () => {
      element.hidden = true;
    },
    setMessage: (nextMessage: string) => {
      message.textContent = nextMessage;
    },
    destroy: () => {
      retry.removeEventListener('click', handleRetry);
      dismiss.removeEventListener('click', handleDismiss);
      element.remove();
    },
  });
}
