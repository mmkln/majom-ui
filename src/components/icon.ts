export type IconName =
  | 'check'
  | 'close'
  | 'info'
  | 'moon'
  | 'plus'
  | 'sparkles'
  | 'sun'
  | 'system'
  | 'warning';

const iconPaths: Record<IconName, readonly string[]> = {
  check: ['M5 12.5 9.2 17 19 7'],
  close: ['M6 6 18 18', 'M18 6 6 18'],
  info: ['M12 11v6', 'M12 7.25h.01', 'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z'],
  moon: ['M20.2 15.1A8.5 8.5 0 0 1 8.9 3.8 8.5 8.5 0 1 0 20.2 15.1Z'],
  plus: ['M12 5v14', 'M5 12h14'],
  sparkles: [
    'm12 3 1.15 3.1L16 7.25l-2.85 1.15L12 11.5 10.85 8.4 8 7.25l2.85-1.15L12 3Z',
    'm18.5 13 .7 1.8 1.8.7-1.8.7-.7 1.8-.7-1.8-1.8-.7 1.8-.7.7-1.8Z',
    'm6 13 1 2.5 2.5 1-2.5 1L6 20l-1-2.5-2.5-1 2.5-1L6 13Z',
  ],
  sun: [
    'M12 8a4 4 0 1 1 0 8 4 4 0 0 1 0-8Z',
    'M12 2v2',
    'M12 20v2',
    'm4.93 4.93 1.41 1.41',
    'm17.66 17.66 1.41 1.41',
    'M2 12h2',
    'M20 12h2',
    'm4.93 19.07 1.41-1.41',
    'm17.66 6.34 1.41-1.41',
  ],
  system: ['M4 5.5h16v11H4z', 'M9 20h6', 'M12 16.5V20'],
  warning: [
    'M10.3 4.2 2.8 17.3A1.8 1.8 0 0 0 4.35 20h15.3a1.8 1.8 0 0 0 1.55-2.7L13.7 4.2a1.96 1.96 0 0 0-3.4 0Z',
    'M12 9v4',
    'M12 16.5h.01',
  ],
};

export function createIcon(name: IconName, size = 20): SVGSVGElement {
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('viewBox', '0 0 24 24');
  svg.setAttribute('width', String(size));
  svg.setAttribute('height', String(size));
  svg.setAttribute('fill', 'none');
  svg.setAttribute('stroke', 'currentColor');
  svg.setAttribute('stroke-width', '1.8');
  svg.setAttribute('stroke-linecap', 'round');
  svg.setAttribute('stroke-linejoin', 'round');
  svg.setAttribute('aria-hidden', 'true');
  svg.setAttribute('focusable', 'false');
  svg.classList.add('majom-icon');

  for (const pathData of iconPaths[name]) {
    const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    path.setAttribute('d', pathData);
    svg.append(path);
  }

  return svg;
}
