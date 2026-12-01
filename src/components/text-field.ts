import { applyAnatomy } from '../internal/anatomy.js';

let textFieldId = 0;

export type TextFieldType = 'email' | 'password' | 'search' | 'text' | 'url';

export interface TextFieldOptions {
  label: string;
  name?: string;
  type?: TextFieldType;
  value?: string;
  placeholder?: string;
  helperText?: string;
  error?: string;
  required?: boolean;
  disabled?: boolean;
  onInput?: (value: string, event: Event) => void;
}

export interface TextFieldController {
  element: HTMLDivElement;
  input: HTMLInputElement;
  setDisabled(disabled: boolean): void;
  setError(message: string | null): void;
  setValue(value: string): void;
  destroy(): void;
}

export function createTextField(
  options: TextFieldOptions,
): TextFieldController {
  const {
    label,
    name,
    type = 'text',
    value = '',
    placeholder,
    helperText,
    error,
    required = false,
    disabled = false,
    onInput,
  } = options;

  const id = `majom-field-${++textFieldId}`;
  const messageId = `${id}-message`;
  const element = document.createElement('div');
  const labelElement = document.createElement('label');
  const labelText = document.createElement('span');
  const input = document.createElement('input');
  const message = document.createElement('span');

  element.className = 'majom-field';
  labelElement.className = 'majom-field__label';
  labelElement.htmlFor = id;
  labelText.className = 'majom-field__label-text';
  applyAnatomy(labelText, 'label');
  labelText.textContent = label;
  input.className = 'majom-field__control';
  applyAnatomy(input, 'control');
  input.id = id;
  input.type = type;
  input.value = value;
  input.required = required;
  input.disabled = disabled;
  input.setAttribute('aria-describedby', messageId);
  message.className = 'majom-field__message';
  applyAnatomy(message, 'copy');
  message.id = messageId;

  if (name) input.name = name;
  if (placeholder) input.placeholder = placeholder;
  if (required) labelText.dataset.required = 'true';

  labelElement.append(labelText);
  element.append(labelElement, input, message);

  const inputListener = (event: Event): void => {
    onInput?.(input.value, event);
  };

  if (onInput) input.addEventListener('input', inputListener);

  const setError = (errorMessage: string | null): void => {
    const hasError = Boolean(errorMessage);
    element.toggleAttribute('data-invalid', hasError);
    input.setAttribute('aria-invalid', String(hasError));
    message.textContent = errorMessage || helperText || '';
    message.hidden = !message.textContent;
  };

  setError(error ?? null);

  return {
    element,
    input,
    setDisabled(nextDisabled): void {
      input.disabled = nextDisabled;
    },
    setError,
    setValue(nextValue): void {
      input.value = nextValue;
    },
    destroy(): void {
      input.removeEventListener('input', inputListener);
      element.remove();
    },
  };
}
