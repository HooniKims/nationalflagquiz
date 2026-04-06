import { loadCountries } from './data/loadCountries.js';
import {
  advanceSession,
  clearRetryableError,
  createSession,
  markRetryableError,
  revealCurrentAnswer,
} from './lib/session.js';
import { preloadFlag } from './lib/preloadFlag.js';
import { renderApp } from './ui/renderApp.js';

function buildCountryIndex(countries) {
  return Object.fromEntries(countries.map((country) => [country.id, country]));
}

function getCurrentCountry(state) {
  if (!state.session) {
    return null;
  }

  const currentId = state.session.queue[state.session.currentIndex];
  return currentId ? state.countriesById[currentId] ?? null : null;
}

function getNextCountry(state) {
  if (!state.session) {
    return null;
  }

  const nextId = state.session.queue[state.session.currentIndex + 1];
  return nextId ? state.countriesById[nextId] ?? null : null;
}

function toViewState(state) {
  const currentCountry = getCurrentCountry(state);

  if (state.view === 'quiz' && !currentCountry) {
    return {
      ...state,
      view: 'completion',
      currentCountry: null,
    };
  }

  return {
    ...state,
    currentCountry,
    nextCountry: getNextCountry(state),
  };
}

export async function mountApp(root) {
  let state = {
    view: 'home',
    countries: [],
    countriesById: {},
    session: null,
    error: null,
  };

  async function hydrateCountries(nextState = state) {
    try {
      const countries = await loadCountries();
      return {
        ...nextState,
        countries,
        countriesById: buildCountryIndex(countries),
        error: null,
      };
    } catch {
      return {
        ...nextState,
        error: {
          type: 'countries',
          message: '다시 시도해 주세요.',
        },
      };
    }
  }

  async function ensureQuizReady(nextState) {
    if (nextState.view !== 'quiz' || !nextState.session) {
      return nextState;
    }

    const viewState = toViewState(nextState);
    if (!viewState.currentCountry) {
      return {
        ...nextState,
        view: 'completion',
        error: null,
      };
    }

    try {
      await preloadFlag(viewState.currentCountry.flagUrl);
      if (viewState.nextCountry) {
        void preloadFlag(viewState.nextCountry.flagUrl).catch(() => undefined);
      }

      return {
        ...nextState,
        session: clearRetryableError(nextState.session),
        error: null,
      };
    } catch {
      return {
        ...nextState,
        session: markRetryableError(nextState.session, 'image'),
        error: {
          type: 'image',
          message: '다시 시도해 주세요.',
        },
      };
    }
  }

  const update = async (nextState) => {
    const readyState = await ensureQuizReady(nextState);
    state = readyState;
    renderApp(root, toViewState(state));
  };

  root?.addEventListener('click', (event) => {
    const button = event.target.closest('button[data-action]');
    if (!button) {
      return;
    }

    const { action, category } = button.dataset;

    if (action === 'start-all') {
      void update({
        ...state,
        view: 'quiz',
        session: createSession(state.countries, '전체'),
      });
      return;
    }

    if (action === 'open-categories') {
      void update({
        ...state,
        view: 'category',
        session: null,
        error: null,
      });
      return;
    }

    if (action === 'go-home' || action === 'restart-quiz') {
      void update({
        ...state,
        view: 'home',
        session: null,
        error: null,
      });
      return;
    }

    if (action === 'pick-category' && category) {
      void update({
        ...state,
        view: 'quiz',
        session: createSession(state.countries, category),
      });
      return;
    }

    if (action === 'reveal-answer' && state.session) {
      void update({
        ...state,
        session: revealCurrentAnswer(state.session),
      });
      return;
    }

    if (action === 'next-question' && state.session) {
      void update({
        ...state,
        session: advanceSession(state.session),
      });
      return;
    }

    if (action === 'retry') {
      if (state.error?.type === 'countries') {
        void hydrateCountries({
          ...state,
          error: null,
        }).then(update);
        return;
      }

      if (state.error?.type === 'image' && state.session) {
        void update({
          ...state,
          error: null,
          session: clearRetryableError(state.session),
        });
      }
    }
  });

  state = await hydrateCountries(state);
  await update(state);
}
