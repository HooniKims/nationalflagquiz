import { renderApp } from './ui/renderApp.js';

export function mountApp(root) {
  renderApp(root, {
    view: 'home',
  });
}
