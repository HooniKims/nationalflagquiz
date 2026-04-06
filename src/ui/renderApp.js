import { homeView } from './views/homeView.js';
import { categoryView } from './views/categoryView.js';
import { quizView } from './views/quizView.js';
import { completionView } from './views/completionView.js';
import { errorView } from './views/errorView.js';

export function renderApp(root, state) {
  if (!root) {
    return;
  }

  if (state.error) {
    root.innerHTML = errorView(state.error.message);
    return;
  }

  if (state.view === 'home') {
    root.innerHTML = homeView();
    return;
  }

  if (state.view === 'category') {
    root.innerHTML = categoryView();
    return;
  }

  if (state.view === 'quiz' && state.session && state.currentCountry) {
    root.innerHTML = quizView({
      session: state.session,
      country: state.currentCountry,
    });
    return;
  }

  if (state.view === 'completion') {
    root.innerHTML = completionView();
  }
}
