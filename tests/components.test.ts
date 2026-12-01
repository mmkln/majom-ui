import { afterEach, describe, expect, it, vi } from 'vitest';
import {
  createCheckbox,
  createIconButton,
  createModal,
  createSelectField,
  createTextField,
  createToastRegion,
} from '../src/components/index.js';

afterEach(() => {
  document.body.replaceChildren();
});

describe('interactive components', () => {
  it('creates an accessible icon button and runs its action', () => {
    const onClick = vi.fn();
    const button = createIconButton({
      label: 'Add item',
      icon: 'plus',
      onClick,
    });

    expect(button.getAttribute('aria-label')).toBe('Add item');
    expect(button.classList).toContain('majom-anatomy-control');
    expect(button.classList).toContain('majom-anatomy-icon-control');
    expect(button.querySelector('svg')?.getAttribute('aria-hidden')).toBe(
      'true',
    );

    button.click();
    expect(onClick).toHaveBeenCalledOnce();
  });

  it('updates text field value, validation, and input callbacks', () => {
    const onInput = vi.fn();
    const field = createTextField({
      label: 'Workspace name',
      helperText: 'Used in the header.',
      onInput,
    });
    document.body.append(field.element);

    field.setValue('Majom');
    field.input.dispatchEvent(new Event('input'));
    field.setError('Name is already used.');

    expect(onInput).toHaveBeenCalledWith('Majom', expect.any(Event));
    expect(field.input.getAttribute('aria-invalid')).toBe('true');
    expect(field.input.classList).toContain('majom-anatomy-control');
    expect(field.element.textContent).toContain('Name is already used.');

    field.setError(null);
    expect(field.input.getAttribute('aria-invalid')).toBe('false');
    expect(field.element.textContent).toContain('Used in the header.');
  });

  it('keeps checkbox state and callbacks aligned', () => {
    const onChange = vi.fn();
    const checkbox = createCheckbox({
      label: 'Share theme',
      onChange,
    });

    checkbox.setChecked(true);
    checkbox.input.dispatchEvent(new Event('change'));

    expect(checkbox.input.checked).toBe(true);
    expect(onChange).toHaveBeenCalledWith(true, expect.any(Event));
  });

  it('sets and reports select field values', () => {
    const onChange = vi.fn();
    const field = createSelectField({
      label: 'Product',
      options: [
        { label: 'Canvas', value: 'canvas' },
        { label: 'Actions', value: 'actions' },
      ],
      onChange,
    });

    field.setValue('actions');
    field.select.dispatchEvent(new Event('change'));

    expect(field.select.value).toBe('actions');
    expect(onChange).toHaveBeenCalledWith('actions', expect.any(Event));
  });

  it('opens and closes a modal without duplicating it', () => {
    const modal = createModal({ title: 'Create component' });

    modal.open();
    modal.open();

    expect(modal.element.isConnected).toBe(true);
    expect(modal.element.open).toBe(true);
    expect(document.querySelectorAll('.majom-modal')).toHaveLength(1);

    modal.close();
    expect(modal.element.open).toBe(false);
  });

  it('shows and dismisses notifications from one live region', () => {
    const region = createToastRegion();
    document.body.append(region.element);

    const toast = region.show({
      title: 'Saved',
      message: 'Your changes are ready.',
      tone: 'success',
      durationMs: 0,
    });

    expect(region.element.getAttribute('aria-live')).toBe('polite');
    expect(toast.element.getAttribute('role')).toBe('status');
    expect(region.element.textContent).toContain('Your changes are ready.');

    toast.dismiss();
    expect(region.element.children).toHaveLength(0);
  });
});
