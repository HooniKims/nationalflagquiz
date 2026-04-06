import { shuffleWithIndices } from './shuffle.js';
import { toProgressPercent } from './progress.js';

function syncProgress(session, completedCount = session.completedCount, currentIndex = session.currentIndex) {
  return {
    ...session,
    completedCount,
    currentIndex,
    progressPercent: toProgressPercent(completedCount, session.queue.length),
  };
}

export function createSession(countries, category = '전체', shuffle = shuffleWithIndices) {
  const filteredCountries = category === '전체'
    ? countries
    : countries.filter((country) => country.category === category);

  const shuffledCountries = shuffle(filteredCountries);

  return {
    category,
    queue: shuffledCountries.map((country) => country.id),
    currentIndex: 0,
    completedCount: 0,
    answerRevealed: false,
    error: null,
    progressPercent: toProgressPercent(0, shuffledCountries.length),
  };
}

export function revealCurrentAnswer(session) {
  return {
    ...session,
    answerRevealed: true,
  };
}

export function advanceSession(session) {
  const completedCount = Math.min(session.completedCount + 1, session.queue.length);
  const currentIndex = Math.min(session.currentIndex + 1, session.queue.length);

  return syncProgress(
    {
      ...session,
      answerRevealed: false,
      error: null,
    },
    completedCount,
    currentIndex
  );
}

export function markRetryableError(session, resourceType) {
  return {
    ...session,
    error: {
      type: resourceType,
    },
  };
}

export function clearRetryableError(session) {
  return {
    ...session,
    error: null,
  };
}
