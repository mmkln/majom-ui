import { applyAnatomy } from '../internal/anatomy.js';

export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger';
export type ButtonSize = 'small' | 'medium' | 'large';

export interface ButtonOptions {
  label: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  type?: HTMLButtonElement['type'];
  disabled?: boolean;
  ariaLabel?: string;
  className?: string;
  onClick?: (event: MouseEvent) => void;
}

export function createButton(options: ButtonOptions): HTMLButtonElement {
  const {
    label,
    variant = 'primary',
    size = 'medium',
    type = 'button',
    disabled = false,
    ariaLabel,
    className,
    onClick,
  } = options;

  const button = document.createElement('button');
  button.type = type;
  button.disabled = disabled;
  button.textContent = label;
  button.classList.add(
    'majom-button',
    `majom-button--${variant}`,
    `majom-button--${size}`,
  );
  applyAnatomy(button, 'control');

  if (ariaLabel) button.setAttribute('aria-label', ariaLabel);
  if (className)
    button.classList.add(...className.split(/\s+/).filter(Boolean));
  if (onClick) button.addEventListener('click', onClick);

  return button;
}
