export type ActionsIconName =
  | 'action'
  | 'achievement'
  | 'check'
  | 'checkmark'
  | 'chevron-right'
  | 'close'
  | 'gap'
  | 'link'
  | 'plus'
  | 'requirement'
  | 'target'
  | 'thought'
  | 'vector'
  | 'warning';

const iconPaths: Record<ActionsIconName, readonly string[]> = {
  action: ['M7 17 17 7', 'M10 7h7v7'],
  achievement: [
    'M12 3.5a8.5 8.5 0 1 1 0 17 8.5 8.5 0 0 1 0-17Z',
    'm8 12 2.6 2.6L16.5 9',
  ],
  check: [
    'M8.5 12.2 10.85 14.55 15.75 9.45',
    'M8 4h8a4 4 0 0 1 4 4v8a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4V8a4 4 0 0 1 4-4Z',
  ],
  checkmark: ['m5 12.5 4.5 4.5L19 7.5'],
  'chevron-right': ['m9 18 6-6-6-6'],
  close: ['m7 7 10 10', 'M17 7 7 17'],
  gap: ['M4 12h6', 'M14 12h6', 'm7 9 3 3-3 3', 'm17 9-3 3 3 3'],
  link: [
    'M8.5 15.5 6 18a3.54 3.54 0 0 1-5-5l3-3a3.54 3.54 0 0 1 5 0',
    'm15.5 8.5 2.5-2.5a3.54 3.54 0 0 1 5 5l-3 3a3.54 3.54 0 0 1-5 0',
    'm8 16 8-8',
  ],
  plus: ['M12 5v14', 'M5 12h14'],
  requirement: [
    'M12 3.5a8.5 8.5 0 1 1 0 17 8.5 8.5 0 0 1 0-17Z',
    'M12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10Z',
    'M12 10.4a1.6 1.6 0 1 1 0 3.2 1.6 1.6 0 0 1 0-3.2Z',
  ],
  target: [
    'M12 4.75a7.25 7.25 0 1 1 0 14.5 7.25 7.25 0 0 1 0-14.5Z',
    'M12 9.25a2.75 2.75 0 1 1 0 5.5 2.75 2.75 0 0 1 0-5.5Z',
    'm14.2 9.8 5.05-5.05',
    'M16.25 4.75h3v3',
  ],
  thought: [
    'M7.2 17.9C4.9 16.7 3.5 14.6 3.5 12.2 3.5 8.1 7.2 5 12 5s8.5 3.1 8.5 7.2-3.7 7.3-8.5 7.3c-.9 0-1.7-.1-2.5-.4L6.1 21l1.1-3.1Z',
  ],
  vector: [
    'M12 3.5a8.5 8.5 0 1 1 0 17 8.5 8.5 0 0 1 0-17Z',
    'm15.5 8.5-2.1 4.9-4.9 2.1 2.1-4.9 4.9-2.1Z',
  ],
  warning: ['M12 3 2.8 20h18.4L12 3Z', 'M12 9v4', 'M12 17h.01'],
};

export function createActionsIcon(
  name: ActionsIconName,
  size = 20,
): SVGSVGElement {
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.classList.add('majom-actions-icon');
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

  for (const pathData of iconPaths[name]) {
    const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    path.setAttribute('d', pathData);
    svg.append(path);
  }

  return svg;
}
