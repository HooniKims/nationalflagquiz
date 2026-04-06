import { loadCountries } from './data/loadCountries.js';
import { advanceSession, createSession, revealCurrentAnswer } from './lib/session.js';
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
  };
}

export async function mountApp(root) {
  const countries = await loadCountries();

  let state = {
    view: 'home',
    countries,
    countriesById: buildCountryIndex(countries),
    session: null,
  };

  const update = (nextState) => {
    state = nextState;
    renderApp(root, toViewState(state));
  };

  root?.addEventListener('click', (event) => {
    const button = event.target.closest('button[data-action]');
    if (!button) {
      return;
    }

    const { action, category } = button.dataset;

    if (action === 'start-all') {
      update({
        ...state,
        view: 'quiz',
        session: createSession(state.countries, '전체'),
      });
      return;
    }

    if (action === 'open-categories') {
      update({
        ...state,
        view: 'category',
        session: null,
      });
      return;
    }

    if (action === 'go-home' || action === 'restart-quiz') {
      update({
        ...state,
        view: 'home',
        session: null,
      });
      return;
    }

    if (action === 'pick-category' && category) {
      update({
        ...state,
        view: 'quiz',
        session: createSession(state.countries, category),
      });
      return;
    }

    if (action === 'reveal-answer' && state.session) {
      update({
        ...state,
        session: revealCurrentAnswer(state.session),
      });
      return;
    }

    if (action === 'next-question' && state.session) {
      update({
        ...state,
        session: advanceSession(state.session),
      });
    }
  });

  update(state);
}
