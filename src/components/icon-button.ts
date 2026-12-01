import { createIcon, type IconName } from './icon.js';
import { applyAnatomy } from '../internal/anatomy.js';

export type IconButtonVariant = 'secondary' | 'ghost';
export type IconButtonSize = 'small' | 'medium' | 'large';

export interface IconButtonOptions {
  label: string;
  icon: IconName;
  variant?: IconButtonVariant;
  size?: IconButtonSize;
  disabled?: boolean;
  onClick?: (event: MouseEvent) => void;
}

export function createIconButton(
  options: IconButtonOptions,
): HTMLButtonElement {
  const {
    label,
    icon,
    variant = 'secondary',
    size = 'medium',
    disabled = false,
    onClick,
  } = options;

  const button = document.createElement('button');
  button.type = 'button';
  button.disabled = disabled;
  button.setAttribute('aria-label', label);
  button.title = label;
  button.classList.add(
    'majom-icon-button',
    `majom-icon-button--${variant}`,
    `majom-icon-button--${size}`,
  );
  applyAnatomy(button, 'control', 'iconControl');
  button.append(createIcon(icon));

  if (onClick) button.addEventListener('click', onClick);

  return button;
}
