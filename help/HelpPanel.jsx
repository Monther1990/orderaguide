import { Suspense, lazy, useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import './tokens.css';
import { Icon } from './icons.jsx';
import { LANGS, isRtl, t } from './i18n.js';
import { AREAS, topics as ALL_TOPICS } from './topics/index.js';
import { useViewerDevice } from './DeviceFrame.jsx';
import { areaText, ensureFont, loadLocale, prefs, topicText } from './runtime.js';

const TopicPlayer = lazy(() => import('./TopicPlayer.jsx'));

const SCRIPT_LANGS = new Set(['bn', 'ml', 'my']);

function matchesRoute(topicRoute, route) {
  if (!route || !topicRoute) return false;
  const clean = (r) => r.replace(/\/+$/, '') || '/';
  const a = clean(topicRoute);
  const b = clean(route);
  return a === '/' ? b === '/' : b === a || b.startsWith(`${a}/`);
}

/** Keep Tab focus inside the dialog. */
function trapFocus(e, root) {
  if (e.key !== 'Tab' || !root) return;
  const items = [...root.querySelectorAll('button:not([disabled]), select, [href], [tabindex]:not([tabindex="-1"])')].filter((el) => el.offsetParent !== null);
  if (!items.length) return;
  const first = items[0];
  const last = items[items.length - 1];
  if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
  else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
}

/**
 * The "How to use" dialog: topic list → player.
 * props: app, lang (app language 'en' | 'ar'), onClose, initialTopic?, route?, role?, audioBase?
 */
export default function HelpPanel({ app, lang = 'en', onClose, initialTopic, route, role, audioBase = '/help-audio/' }) {
  const screenLang = lang === 'ar' ? 'ar' : 'en';
  const [helpLang, setHelpLang] = useState(() => prefs.lang(screenLang));
  const [locale, setLocale] = useState(null);
  const [localeReady, setLocaleReady] = useState(helpLang === 'en' || helpLang === 'ar');
  const [current, setCurrent] = useState(initialTopic || null);
  const [autoPlay, setAutoPlay] = useState(false); // only after a real tap on a card
  const viewer = useViewerDevice();
  const dialogRef = useRef(null);
  const titleId = 'ordera-help-title';

  useEffect(() => {
    let live = true;
    setLocaleReady(helpLang === 'en' || helpLang === 'ar');
    ensureFont(helpLang);
    loadLocale(helpLang).then((l) => {
      if (!live) return;
      setLocale(l);
      setLocaleReady(true);
    });
    return () => { live = false; };
  }, [helpLang]);

  // Esc closes; focus moves into the dialog on open.
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') { e.stopPropagation(); onClose?.(); }
      else trapFocus(e, dialogRef.current);
    };
    document.addEventListener('keydown', onKey, true);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    dialogRef.current?.querySelector('[data-autofocus]')?.focus();
    return () => {
      document.removeEventListener('keydown', onKey, true);
      document.body.style.overflow = prevOverflow;
    };
  }, [onClose]);

  const list = useMemo(
    () => ALL_TOPICS.filter((tp) => tp.app === app && (!role || !tp.roles || tp.roles.includes(role))),
    [app, role],
  );
  const topic = list.find((tp) => tp.id === current) || null;
  // Sentences, labels and the about-text load only when a topic is opened.
  const [full, setFull] = useState(null);
  useEffect(() => {
    let live = true;
    setFull(null);
    if (topic) topic.details().then((d) => live && setFull({ ...topic, ...d }));
    return () => { live = false; };
  }, [topic]);
  const forPage = useMemo(() => list.filter((tp) => matchesRoute(tp.route, route)), [list, route]);
  const groups = useMemo(() => {
    const map = new Map();
    for (const tp of list) {
      if (!map.has(tp.area)) map.set(tp.area, []);
      map.get(tp.area).push(tp);
    }
    return [...map.entries()];
  }, [list]);

  const dir = isRtl(helpLang) ? 'rtl' : 'ltr';
  const txt = (tp, f) => topicText(tp, f, helpLang, locale, screenLang);
  const device = topic?.device || viewer;

  const open = (id) => {
    setAutoPlay(true);
    setCurrent(id);
  };

  const card = (tp) => (
    <button key={tp.id} type="button" className="oh-card" onClick={() => open(tp.id)}>
      <span className="oh-ico"><Icon name={tp.icon} size={20} /></span>
      <span className="oh-card-text">
        <span className="oh-card-title">{txt(tp, 'title')}</span>
        <span className="oh-card-sub">{txt(tp, 'subtitle')}</span>
      </span>
      <Icon name="play" size={16} fill className="oh-play oh-flip" />
    </button>
  );

  return createPortal(
    <div
      className={`ordera-help oh-overlay${SCRIPT_LANGS.has(helpLang) ? ' oh-script' : ''}`}
      dir={dir}
      lang={helpLang}
      data-help-lang={helpLang}
      onMouseDown={(e) => { if (e.target === e.currentTarget) onClose?.(); }}
    >
      <div ref={dialogRef} className="oh-dialog" role="dialog" aria-modal="true" aria-labelledby={titleId}>
        <div className="oh-head">
          {topic && (
            <button type="button" className="oh-iconbtn" onClick={() => setCurrent(null)} aria-label={t(helpLang, 'backToTopics')}>
              <Icon name="arrowBack" size={20} className="oh-flip" />
            </button>
          )}
          <h2 className="oh-title" id={titleId}>{topic ? txt(topic, 'title') : t(helpLang, 'howToUse')}</h2>
          <label className="oh-lang">
            <span className="oh-sr">{t(helpLang, 'language')}</span>
            <select
              value={helpLang}
              onChange={(e) => { setHelpLang(e.target.value); prefs.setLang(e.target.value); }}
              aria-label={t(helpLang, 'language')}
            >
              {LANGS.map((l) => (
                <option key={l.code} value={l.code} lang={l.code}>{l.name}</option>
              ))}
            </select>
            <Icon name="chevron" size={12} />
          </label>
          <button type="button" className="oh-iconbtn" onClick={onClose} aria-label={t(helpLang, 'close')} data-autofocus>
            <Icon name="close" size={20} />
          </button>
        </div>

        <div className="oh-body">
          {!localeReady ? (
            <div className="oh-loading">{t(helpLang, 'loading')}</div>
          ) : topic ? (
            <div className="oh-player">
              {!full ? (
                <div className="oh-loading">{t(helpLang, 'loading')}</div>
              ) : (
              <>
              {txt(full, 'about') && <p className="oh-intro">{txt(full, 'about')}</p>}
              <Suspense fallback={<div className="oh-loading">{t(helpLang, 'loading')}</div>}>
                <TopicPlayer
                  key={`${topic.id}-${helpLang}-${device}`}
                  topic={full}
                  helpLang={helpLang}
                  screenLang={screenLang}
                  locale={locale}
                  device={device}
                  audioBase={audioBase}
                  autoPlay={autoPlay}
                />
              </Suspense>
              </>
              )}
            </div>
          ) : (
            <div className="oh-list">
              {forPage.length > 0 && (
                <section className="oh-group">
                  <h3>{t(helpLang, 'helpForPage')}</h3>
                  <div className="oh-grid">{forPage.map(card)}</div>
                </section>
              )}
              {groups.length === 0 && <p className="oh-empty">{t(helpLang, 'noTopics')}</p>}
              {groups.length > 0 && forPage.length > 0 && (
                <h3 style={{ margin: '4px 0 -14px', font: '400 22px/1.2 var(--font-display)', color: 'var(--ink-primary)' }}>{t(helpLang, 'allTopics')}</h3>
              )}
              {groups.map(([areaId, items]) => {
                const area = AREAS[`${app}.${areaId}`];
                return (
                  <section key={areaId} className="oh-group">
                    <h3>{areaText(area, 'title', helpLang, locale, screenLang, `${app}.${areaId}`) || areaId}</h3>
                    {area?.description && <p className="oh-group-desc">{areaText(area, 'description', helpLang, locale, screenLang, `${app}.${areaId}`)}</p>}
                    <div className="oh-grid">{items.map(card)}</div>
                  </section>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>,
    document.body,
  );
}
