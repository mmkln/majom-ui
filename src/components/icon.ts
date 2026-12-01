export type IconName =
  | 'action'
  | 'achievement'
  | 'check'
  | 'checkmark'
  | 'chevron-right'
  | 'close'
  | 'gap'
  | 'info'
  | 'link'
  | 'moon'
  | 'plus'
  | 'requirement'
  | 'sparkles'
  | 'sun'
  | 'system'
  | 'target'
  | 'task'
  | 'thought'
  | 'vector'
  | 'warning';

const iconPaths: Record<IconName, readonly string[]> = {
  action: ['M7 17 17 7', 'M10 7h7v7'],
  achievement: [
    'M12 3.5a8.5 8.5 0 1 1 0 17 8.5 8.5 0 0 1 0-17Z',
    'm8 12 2.6 2.6L16.5 9',
  ],
  check: ['M5 12.5 9.2 17 19 7'],
  checkmark: ['m5 12.5 4.5 4.5L19 7.5'],
  'chevron-right': ['m9 18 6-6-6-6'],
  close: ['M6 6 18 18', 'M18 6 6 18'],
  gap: ['M4 12h6', 'M14 12h6', 'm7 9 3 3-3 3', 'm17 9-3 3 3 3'],
  info: ['M12 11v6', 'M12 7.25h.01', 'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z'],
  link: [
    'M8.5 15.5 6 18a3.54 3.54 0 0 1-5-5l3-3a3.54 3.54 0 0 1 5 0',
    'm15.5 8.5 2.5-2.5a3.54 3.54 0 0 1 5 5l-3 3a3.54 3.54 0 0 1-5 0',
    'm8 16 8-8',
  ],
  moon: ['M20.2 15.1A8.5 8.5 0 0 1 8.9 3.8 8.5 8.5 0 1 0 20.2 15.1Z'],
  plus: ['M12 5v14', 'M5 12h14'],
  requirement: [
    'M12 3.5a8.5 8.5 0 1 1 0 17 8.5 8.5 0 0 1 0-17Z',
    'M12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10Z',
    'M12 10.4a1.6 1.6 0 1 1 0 3.2 1.6 1.6 0 0 1 0-3.2Z',
  ],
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
  target: [
    'M12 4.75a7.25 7.25 0 1 1 0 14.5 7.25 7.25 0 0 1 0-14.5Z',
    'M12 9.25a2.75 2.75 0 1 1 0 5.5 2.75 2.75 0 0 1 0-5.5Z',
    'm14.2 9.8 5.05-5.05',
    'M16.25 4.75h3v3',
  ],
  task: [
    'M8.5 12.2 10.85 14.55 15.75 9.45',
    'M8 4h8a4 4 0 0 1 4 4v8a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4V8a4 4 0 0 1 4-4Z',
  ],
  thought: [
    'M7.2 17.9C4.9 16.7 3.5 14.6 3.5 12.2 3.5 8.1 7.2 5 12 5s8.5 3.1 8.5 7.2-3.7 7.3-8.5 7.3c-.9 0-1.7-.1-2.5-.4L6.1 21l1.1-3.1Z',
  ],
  vector: [
    'M12 3.5a8.5 8.5 0 1 1 0 17 8.5 8.5 0 0 1 0-17Z',
    'm15.5 8.5-2.1 4.9-4.9 2.1 2.1-4.9 4.9-2.1Z',
  ],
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
