import { afterEach, describe, expect, it, vi } from 'vitest';
import {
  ActionsConnectionState,
  createActionsCard,
  createActionsConnectionButton,
  createActionsConnectionStatus,
  createActionsDecompositionCard,
  createActionsGuestPreview,
  createActionsUpstreamBoard,
  getActionsConnectionState,
} from '../src/actions/index.js';
import type { ActionsCardType } from '../src/actions/index.js';

afterEach(() => {
  document.body.replaceChildren();
});

describe('Majom Actions product components', () => {
  it('renders every card type as safe, semantic content', () => {
    const types: ActionsCardType[] = [
      'action',
      'vector',
      'thought',
      'goal',
      'task',
      'achievement',
      'requirement',
      'gap',
    ];

    for (const type of types) {
      const card = createActionsCard({
        type,
        title: '<img src=x onerror=alert(1)>',
      });
      expect(card.dataset.cardType).toBe(type);
      expect(card.classList).toContain('majom-anatomy-surface');
      expect(card.textContent).toContain('<img src=x onerror=alert(1)>');
      expect(card.querySelector('img')).toBeNull();
      expect(card.getAttribute('aria-busy')).toBe('false');
    }
  });

  it('runs action and decomposition open callbacks', () => {
    const onActionOpen = vi.fn();
    const onStepOpen = vi.fn();
    const action = createActionsCard({
      type: 'action',
      title: 'Open me',
      canOpen: true,
      onOpen: onActionOpen,
    });
    const step = createActionsDecompositionCard({
      title: 'Open step',
      onOpen: onStepOpen,
    });

    action.querySelector<HTMLButtonElement>('button')?.click();
    step.querySelector<HTMLButtonElement>('button')?.click();

    expect(onActionOpen).toHaveBeenCalledOnce();
    expect(onStepOpen).toHaveBeenCalledOnce();
  });

  it('marks loading cards as busy and disables their action', () => {
    const card = createActionsCard({
      type: 'action',
      title: 'Loading',
      loading: true,
      canOpen: true,
    });

    expect(card.getAttribute('aria-busy')).toBe('true');
    expect(card.querySelector<HTMLButtonElement>('button')?.disabled).toBe(
      true,
    );
    expect(card.querySelector('.majom-actions-card-skeleton')).not.toBeNull();
  });

  it('resolves and updates connection action states', () => {
    expect(getActionsConnectionState()).toBe(ActionsConnectionState.IDLE);
    expect(getActionsConnectionState({ editing: true })).toBe(
      ActionsConnectionState.AVAILABLE,
    );
    expect(
      getActionsConnectionState({
        editing: true,
        source: true,
        selected: true,
      }),
    ).toBe(ActionsConnectionState.SOURCE);

    const button = createActionsConnectionButton({
      state: ActionsConnectionState.IDLE,
      count: 2,
    });
    button.update({
      state: ActionsConnectionState.SELECTED,
      title: 'Selected',
    });

    expect(button.element.dataset.state).toBe('selected');
    expect(button.element.classList).toContain('majom-anatomy-control');
    expect(button.element.getAttribute('aria-pressed')).toBe('true');
    expect(button.element.getAttribute('aria-label')).toBe('Selected');
    expect(
      button.element.querySelector<HTMLElement>(
        '.majom-actions-connection-action__count',
      )?.hidden,
    ).toBe(true);
  });

  it('supports retry, messaging, dismissal, and cleanup for status', () => {
    const onRetry = vi.fn();
    const onDismiss = vi.fn();
    const status = createActionsConnectionStatus({
      visible: true,
      onRetry,
      onDismiss,
    });
    document.body.append(status.element);

    status.setMessage('Back online.');
    status.element
      .querySelector<HTMLButtonElement>(
        '.majom-actions-connection-status__retry',
      )
      ?.click();
    status.element
      .querySelector<HTMLButtonElement>(
        '.majom-actions-connection-status__close',
      )
      ?.click();

    expect(onRetry).toHaveBeenCalledOnce();
    expect(onDismiss).toHaveBeenCalledOnce();
    expect(status.element.textContent).toContain('Back online.');
    expect(status.element.hidden).toBe(true);

    status.destroy();
    expect(status.element.isConnected).toBe(false);
  });

  it('renders an upstream board and exposes keyboard move controls', () => {
    const onMove = vi.fn();
    const board = createActionsUpstreamBoard({
      items: [
        { id: 'one', title: 'First action', stage: 'inbox', rank: 0 },
        { id: 'two', title: 'Second action', stage: 'ready', rank: 0 },
      ],
      onMove,
    });
    document.body.append(board.element);

    expect(board.element.querySelectorAll('[data-stage]')).toHaveLength(4);
    expect(board.element.textContent).toContain('First action');
    board.element
      .querySelector<HTMLButtonElement>(
        '[data-action-id="one"] button[aria-label^="Move right"]',
      )
      ?.click();

    expect(onMove).toHaveBeenCalledWith({
      actionId: 'one',
      stage: 'explore',
      position: 0,
    });

    board.destroy();
    expect(board.element.isConnected).toBe(false);
  });

  it('creates the three-card guest preview as decorative content', () => {
    const preview = createActionsGuestPreview();

    expect(preview.getAttribute('aria-hidden')).toBe('true');
    expect(
      preview.querySelectorAll('.majom-actions-guest-preview__card'),
    ).toHaveLength(3);
  });
});
