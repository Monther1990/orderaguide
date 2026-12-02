import { Suspense, lazy, useCallback, useRef, useState } from 'react';
import './tokens.css';
import { t } from './i18n.js';

const HelpPanel = lazy(() => import('./HelpPanel.jsx'));

/**
 * The "?" button for the app's top bar.
 *   <HelpButton app="admin" lang={lang} route={location.pathname} />
 * Optional: role (hide topics this role can't use), audioBase (where /help-audio/ is served),
 * initialTopic (open straight on one topic), className.
 */
export default function HelpButton({ app, lang = 'en', route, role, audioBase, initialTopic, className = '' }) {
  const [open, setOpen] = useState(false);
  const btn = useRef(null);
  const close = useCallback(() => {
    setOpen(false);
    requestAnimationFrame(() => btn.current?.focus());
  }, []);
  const label = t(lang === 'ar' ? 'ar' : 'en', 'triggerLabel');
  return (
    <>
      <button
        ref={btn}
        type="button"
        className={`ordera-help-trigger ${className}`.trim()}
        aria-label={label}
        title={label}
        aria-haspopup="dialog"
        aria-expanded={open}
        onClick={() => setOpen(true)}
      >
        ?
      </button>
      {open && (
        <Suspense fallback={null}>
          <HelpPanel app={app} lang={lang} route={route} role={role} audioBase={audioBase} initialTopic={initialTopic} onClose={close} />
        </Suspense>
      )}
    </>
  );
}
