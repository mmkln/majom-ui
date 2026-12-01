export const ThemeMode = Object.freeze({
  SYSTEM: 'system',
  LIGHT: 'light',
  DARK: 'dark',
} as const);

export type ThemeMode = (typeof ThemeMode)[keyof typeof ThemeMode];
export type ResolvedTheme = Exclude<ThemeMode, 'system'>;

const themeOrder: readonly ThemeMode[] = [
  ThemeMode.SYSTEM,
  ThemeMode.LIGHT,
  ThemeMode.DARK,
];

export function normalizeThemeMode(value: unknown): ThemeMode {
  return themeOrder.includes(value as ThemeMode)
    ? (value as ThemeMode)
    : ThemeMode.SYSTEM;
}

export function resolveTheme(
  mode: ThemeMode,
  systemUsesDark: boolean,
): ResolvedTheme {
  const normalized = normalizeThemeMode(mode);

  if (normalized === ThemeMode.LIGHT) return ThemeMode.LIGHT;
  if (normalized === ThemeMode.DARK) return ThemeMode.DARK;

  return systemUsesDark ? ThemeMode.DARK : ThemeMode.LIGHT;
}

export function nextThemeMode(mode: ThemeMode): ThemeMode {
  const currentIndex = themeOrder.indexOf(normalizeThemeMode(mode));
  return themeOrder[(currentIndex + 1) % themeOrder.length] ?? ThemeMode.SYSTEM;
}

export function applyResolvedTheme(
  target: HTMLElement,
  theme: ResolvedTheme,
): void {
  target.dataset.theme = theme;
  target.style.colorScheme = theme;
}
