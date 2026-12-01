import { applyAnatomy } from '../internal/anatomy.js';

export type SurfaceTone = 'default' | 'subtle' | 'accent';

export interface SurfaceOptions {
  title?: string;
  description?: string;
  content?: Node | string;
  tone?: SurfaceTone;
}

export function createSurface(options: SurfaceOptions = {}): HTMLElement {
  const { title, description, content, tone = 'default' } = options;
  const surface = document.createElement('section');
  surface.classList.add('majom-surface', `majom-surface--${tone}`);
  applyAnatomy(surface, 'surface');

  if (title || description) {
    const header = document.createElement('header');
    header.className = 'majom-surface__header';

    if (title) {
      const heading = document.createElement('h3');
      heading.className = 'majom-surface__title';
      applyAnatomy(heading, 'title');
      heading.textContent = title;
      header.append(heading);
    }

    if (description) {
      const copy = document.createElement('p');
      copy.className = 'majom-surface__description';
      applyAnatomy(copy, 'copy');
      copy.textContent = description;
      header.append(copy);
    }

    surface.append(header);
  }

  if (content) {
    const body = document.createElement('div');
    body.className = 'majom-surface__body';
    applyAnatomy(body, 'copy');
    if (typeof content === 'string') body.textContent = content;
    else body.append(content);
    surface.append(body);
  }

  return surface;
}
