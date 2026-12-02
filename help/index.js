import { Suspense, createElement, lazy } from 'react';
import HelpButton from './HelpButton.jsx';

const LazyPanel = lazy(() => import('./HelpPanel.jsx'));

/** The panel on its own (list + player). props: app, lang, onClose, initialTopic?, route?, role?, audioBase? */
function HelpPanel(props) {
  return createElement(Suspense, { fallback: null }, createElement(LazyPanel, props));
}

export { HelpButton, HelpPanel };
export { topics, loadTopic, AREAS as areas } from './topics/index.js';
export { LANGS } from './i18n.js';
