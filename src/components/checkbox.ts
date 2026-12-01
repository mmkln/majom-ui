import { applyAnatomy } from '../internal/anatomy.js';

let checkboxId = 0;

export interface CheckboxOptions {
  label: string;
  description?: string;
  name?: string;
  checked?: boolean;
  disabled?: boolean;
  onChange?: (checked: boolean, event: Event) => void;
}

export interface CheckboxController {
  element: HTMLLabelElement;
  input: HTMLInputElement;
  setChecked(checked: boolean): void;
  setDisabled(disabled: boolean): void;
  destroy(): void;
}

export function createCheckbox(options: CheckboxOptions): CheckboxController {
  const {
    label,
    description,
    name,
    checked = false,
    disabled = false,
    onChange,
  } = options;

  const id = `majom-checkbox-${++checkboxId}`;
  const descriptionId = `${id}-description`;
  const element = document.createElement('label');
  const input = document.createElement('input');
  const control = document.createElement('span');
  const copy = document.createElement('span');
  const labelText = document.createElement('span');

  element.className = 'majom-checkbox';
  element.htmlFor = id;
  input.id = id;
  input.type = 'checkbox';
  input.checked = checked;
  input.disabled = disabled;
  input.className = 'majom-checkbox__input';
  control.className = 'majom-checkbox__control';
  copy.className = 'majom-checkbox__copy';
  labelText.className = 'majom-checkbox__label';
  applyAnatomy(labelText, 'label');
  labelText.textContent = label;

  if (name) input.name = name;
  copy.append(labelText);

  if (description) {
    const descriptionElement = document.createElement('span');
    descriptionElement.id = descriptionId;
    descriptionElement.className = 'majom-checkbox__description';
    applyAnatomy(descriptionElement, 'copy');
    descriptionElement.textContent = description;
    input.setAttribute('aria-describedby', descriptionId);
    copy.append(descriptionElement);
  }

  const changeListener = (event: Event): void => {
    onChange?.(input.checked, event);
  };

  if (onChange) input.addEventListener('change', changeListener);
  element.append(input, control, copy);

  return {
    element,
    input,
    setChecked(nextChecked): void {
      input.checked = nextChecked;
    },
    setDisabled(nextDisabled): void {
      input.disabled = nextDisabled;
    },
    destroy(): void {
      input.removeEventListener('change', changeListener);
      element.remove();
    },
  };
}
