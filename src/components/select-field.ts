import { applyAnatomy } from '../internal/anatomy.js';

let selectFieldId = 0;

export interface SelectOption {
  label: string;
  value: string;
  disabled?: boolean;
}

export interface SelectFieldOptions {
  label: string;
  options: readonly SelectOption[];
  name?: string;
  value?: string;
  placeholder?: string;
  helperText?: string;
  disabled?: boolean;
  onChange?: (value: string, event: Event) => void;
}

export interface SelectFieldController {
  element: HTMLDivElement;
  select: HTMLSelectElement;
  setDisabled(disabled: boolean): void;
  setValue(value: string): void;
  destroy(): void;
}

export function createSelectField(
  options: SelectFieldOptions,
): SelectFieldController {
  const {
    label,
    options: selectOptions,
    name,
    value,
    placeholder,
    helperText,
    disabled = false,
    onChange,
  } = options;

  const id = `majom-select-${++selectFieldId}`;
  const helperId = `${id}-helper`;
  const element = document.createElement('div');
  const labelElement = document.createElement('label');
  const select = document.createElement('select');
  const helper = document.createElement('span');

  element.className = 'majom-field';
  labelElement.className = 'majom-field__label majom-field__label-text';
  applyAnatomy(labelElement, 'label');
  labelElement.htmlFor = id;
  labelElement.textContent = label;
  select.className = 'majom-field__control majom-field__select';
  applyAnatomy(select, 'control');
  select.id = id;
  select.disabled = disabled;
  helper.className = 'majom-field__message';
  applyAnatomy(helper, 'copy');
  helper.id = helperId;
  helper.textContent = helperText ?? '';
  helper.hidden = !helperText;

  if (name) select.name = name;
  if (helperText) select.setAttribute('aria-describedby', helperId);

  if (placeholder) {
    const placeholderOption = document.createElement('option');
    placeholderOption.value = '';
    placeholderOption.textContent = placeholder;
    placeholderOption.disabled = true;
    select.append(placeholderOption);
  }

  for (const item of selectOptions) {
    const option = document.createElement('option');
    option.value = item.value;
    option.textContent = item.label;
    option.disabled = item.disabled ?? false;
    select.append(option);
  }

  select.value = value ?? (placeholder ? '' : (selectOptions[0]?.value ?? ''));

  const changeListener = (event: Event): void => {
    onChange?.(select.value, event);
  };

  if (onChange) select.addEventListener('change', changeListener);
  element.append(labelElement, select, helper);

  return {
    element,
    select,
    setDisabled(nextDisabled): void {
      select.disabled = nextDisabled;
    },
    setValue(nextValue): void {
      select.value = nextValue;
    },
    destroy(): void {
      select.removeEventListener('change', changeListener);
      element.remove();
    },
  };
}
