import { describe, expect, it } from 'vitest';
import {
  applyResolvedTheme,
  nextThemeMode,
  normalizeThemeMode,
  resolveTheme,
} from '../src/theme/index.js';

describe('theme helpers', () => {
  it('normalizes unsupported values to system', () => {
    expect(normalizeThemeMode('unsupported')).toBe('system');
    expect(normalizeThemeMode(null)).toBe('system');
  });

  it('resolves system mode using the current system preference', () => {
    expect(resolveTheme('system', false)).toBe('light');
    expect(resolveTheme('system', true)).toBe('dark');
    expect(resolveTheme('light', true)).toBe('light');
  });

  it('cycles through all supported modes', () => {
    expect(nextThemeMode('system')).toBe('light');
    expect(nextThemeMode('light')).toBe('dark');
    expect(nextThemeMode('dark')).toBe('system');
  });

  it('applies the resolved theme to a document element', () => {
    applyResolvedTheme(document.documentElement, 'dark');

    expect(document.documentElement.dataset.theme).toBe('dark');
    expect(document.documentElement.style.colorScheme).toBe('dark');
  });
});
