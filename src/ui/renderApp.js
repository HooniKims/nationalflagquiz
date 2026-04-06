import { homeView } from './views/homeView.js';

export function renderApp(root, state) {
  if (!root) {
    return;
  }

  if (state.view === 'home') {
    root.innerHTML = homeView();
  }
}
