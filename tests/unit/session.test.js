import { describe, expect, it } from 'vitest';
import { toProgressPercent } from '../../src/lib/progress.js';
import {
  advanceSession,
  clearRetryableError,
  createSession,
  markRetryableError,
  revealCurrentAnswer,
} from '../../src/lib/session.js';

const sampleCountries = [
  { id: 'KOR', category: '아시아' },
  { id: 'JPN', category: '아시아' },
  { id: 'BRA', category: '남아메리카' },
];

const reverseShuffle = (items) => [...items].reverse();

describe('toProgressPercent', () => {
  it('returns a capped integer percent for completed progress', () => {
    expect(toProgressPercent(1, 3)).toBe(33);
    expect(toProgressPercent(2, 3)).toBe(67);
    expect(toProgressPercent(3, 3)).toBe(100);
    expect(toProgressPercent(5, 3)).toBe(100);
  });
});

describe('createSession', () => {
  it('creates a category session with a shuffled queue of ids', () => {
    const session = createSession(sampleCountries, '아시아', reverseShuffle);

    expect(session).toEqual({
      category: '아시아',
      queue: ['JPN', 'KOR'],
      currentIndex: 0,
      completedCount: 0,
      answerRevealed: false,
      error: null,
      progressPercent: 0,
    });
  });
});

describe('session flow', () => {
  it('reveals then advances without losing progress', () => {
    let session = createSession(sampleCountries, '전체', reverseShuffle);

    session = revealCurrentAnswer(session);
    expect(session.answerRevealed).toBe(true);
    expect(session.completedCount).toBe(0);
    expect(session.currentIndex).toBe(0);

    session = advanceSession(session);

    expect(session).toMatchObject({
      queue: ['BRA', 'JPN', 'KOR'],
      currentIndex: 1,
      completedCount: 1,
      answerRevealed: false,
      error: null,
      progressPercent: 33,
    });
  });

  it('preserves queue, index, and progress when clearing a retryable error', () => {
    let session = createSession(sampleCountries, '전체', reverseShuffle);

    session = revealCurrentAnswer(session);
    session = advanceSession(session);
    session = markRetryableError(session, 'image');

    const recovered = clearRetryableError(session);

    expect(recovered.queue).toEqual(session.queue);
    expect(recovered).toEqual({
      category: '전체',
      queue: ['BRA', 'JPN', 'KOR'],
      currentIndex: 1,
      completedCount: 1,
      answerRevealed: false,
      error: null,
      progressPercent: 33,
    });
  });

  it('records retryable error type without changing progress', () => {
    const session = markRetryableError(createSession(sampleCountries, '전체', reverseShuffle), 'countries');

    expect(session.error).toEqual({ type: 'countries' });
    expect(session.completedCount).toBe(0);
    expect(session.currentIndex).toBe(0);
  });
});
