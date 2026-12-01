import { describe, expect, it, vi } from 'vitest';
import { createButton } from '../src/components/button.js';

describe('createButton', () => {
  it('creates an accessible semantic button', () => {
    const button = createButton({
      label: 'Save',
      ariaLabel: 'Save changes',
      variant: 'secondary',
      size: 'large',
    });

    expect(button.tagName).toBe('BUTTON');
    expect(button.type).toBe('button');
    expect(button.textContent).toBe('Save');
    expect(button.getAttribute('aria-label')).toBe('Save changes');
    expect(button.classList.contains('majom-button--secondary')).toBe(true);
    expect(button.classList.contains('majom-button--large')).toBe(true);
    expect(button.classList.contains('majom-anatomy-control')).toBe(true);
  });

  it('runs the provided click handler', () => {
    const onClick = vi.fn();
    const button = createButton({ label: 'Continue', onClick });

    button.click();

    expect(onClick).toHaveBeenCalledOnce();
  });
});
