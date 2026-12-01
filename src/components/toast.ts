import { createIcon } from './icon.js';
import { createIconButton } from './icon-button.js';
import { applyAnatomy } from '../internal/anatomy.js';

export type ToastTone = 'info' | 'success' | 'warning' | 'danger';

export interface ToastOptions {
  title: string;
  message?: string;
  tone?: ToastTone;
  durationMs?: number;
}

export interface ToastHandle {
  element: HTMLDivElement;
  dismiss(): void;
}

export interface ToastRegionController {
  element: HTMLDivElement;
  show(options: ToastOptions): ToastHandle;
  dismissAll(): void;
  destroy(): void;
}

const toastIcons: Record<ToastTone, 'check' | 'info' | 'warning' | 'close'> = {
  info: 'info',
  success: 'check',
  warning: 'warning',
  danger: 'close',
};

export function createToastRegion(): ToastRegionController {
  const element = document.createElement('div');
  const timers = new Map<HTMLElement, ReturnType<typeof setTimeout>>();
  element.className = 'majom-toast-region';
  element.setAttribute('aria-label', 'Notifications');
  element.setAttribute('aria-live', 'polite');

  const dismissElement = (toast: HTMLDivElement): void => {
    const timer = timers.get(toast);
    if (timer) clearTimeout(timer);
    timers.delete(toast);
    toast.remove();
  };

  return {
    element,
    show(options): ToastHandle {
      const { title, message, tone = 'info', durationMs = 5000 } = options;
      const toast = document.createElement('div');
      const iconWrap = document.createElement('span');
      const copy = document.createElement('span');
      const heading = document.createElement('strong');
      const closeButton = createIconButton({
        label: 'Dismiss notification',
        icon: 'close',
        variant: 'ghost',
      });

      toast.classList.add('majom-toast', `majom-toast--${tone}`);
      applyAnatomy(toast, 'surface');
      toast.setAttribute('role', tone === 'danger' ? 'alert' : 'status');
      iconWrap.className = 'majom-toast__icon';
      copy.className = 'majom-toast__copy';
      heading.className = 'majom-toast__title';
      applyAnatomy(heading, 'title');
      heading.textContent = title;
      iconWrap.append(createIcon(toastIcons[tone], 18));
      copy.append(heading);

      if (message) {
        const messageElement = document.createElement('span');
        messageElement.className = 'majom-toast__message';
        applyAnatomy(messageElement, 'copy');
        messageElement.textContent = message;
        copy.append(messageElement);
      }

      const dismiss = (): void => dismissElement(toast);
      closeButton.addEventListener('click', dismiss, { once: true });
      toast.append(iconWrap, copy, closeButton);
      element.append(toast);

      if (durationMs > 0) {
        timers.set(toast, setTimeout(dismiss, durationMs));
      }

      return { element: toast, dismiss };
    },
    dismissAll(): void {
      for (const toast of Array.from(element.children)) {
        if (toast instanceof HTMLDivElement) dismissElement(toast);
      }
    },
    destroy(): void {
      for (const timer of timers.values()) clearTimeout(timer);
      timers.clear();
      element.remove();
    },
  };
}
