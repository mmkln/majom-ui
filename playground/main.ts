import { createButton, nextThemeMode, resolveTheme } from '../src/index.js';
import type { ThemeMode } from '../src/index.js';
import './playground.css';

const app = document.querySelector<HTMLElement>('#app');

if (!app) {
  throw new Error('Playground root was not found.');
}

let mode: ThemeMode = 'system';
const systemTheme = window.matchMedia('(prefers-color-scheme: dark)');

const title = document.createElement('h1');
title.textContent = 'Majom UI';

const description = document.createElement('p');
description.textContent =
  'Framework-agnostic components shared by every Majom application.';

const themeButton = createButton({
  label: 'Theme: system',
  variant: 'secondary',
  onClick: () => {
    mode = nextThemeMode(mode);
    renderTheme();
  },
});

const primaryButton = createButton({
  label: 'Primary action',
});

function renderTheme(): void {
  const resolvedTheme = resolveTheme(mode, systemTheme.matches);
  document.documentElement.dataset.theme = resolvedTheme;
  document.documentElement.style.colorScheme = resolvedTheme;
  themeButton.textContent = `Theme: ${mode}`;
}

systemTheme.addEventListener('change', renderTheme);
app.append(title, description, primaryButton, themeButton);
renderTheme();
