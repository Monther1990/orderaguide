import { StrictMode, useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { HelpButton } from '../help/index.js';
import './demo.css';

const APPS = [
  { app: 'admin', name: 'Admin', route: '/inventory' },
  { app: 'pos', name: 'POS', route: '/pos/' },
  { app: 'waiter', name: 'Waiter', route: '/waiter/' },
  { app: 'kds', name: 'Kitchen display', route: '/kds/' },
  { app: 'qr', name: 'Guest QR menu', route: '/menu/demo' },
  { app: 'special-room', name: 'Special room', route: '/special-room/' },
];

function Demo() {
  const [lang, setLang] = useState('en');
  const [route, setRoute] = useState('/inventory');
  const [topics, setTopics] = useState([]);
  // Loaded lazily, like a host app would: the registry is part of the panel chunk, not the page.
  useEffect(() => { import('../help/topics/index.js').then((m) => setTopics(m.topics)); }, []);
  const adminRoutes = [...new Set(topics.filter((t) => t.app === 'admin').map((t) => t.route))];
  return (
    <div className="demo" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
      <header className="demo-top">
        <span className="demo-brand">ORDERA</span>
        <span className="demo-sub">help package demo</span>
        <span className="demo-spacer" />
        <button type="button" className="demo-btn" onClick={() => setLang(lang === 'ar' ? 'en' : 'ar')}>{lang === 'ar' ? 'EN' : 'ع'}</button>
      </header>
      <main className="demo-main">
        <p>Each bar below is an ORDERA app's top bar. Tap “?” to open its guide. The app language switch (top right) changes the screens inside the device; the help language is picked inside the panel.</p>
        <label className="demo-route">Admin page (route):{' '}
          <select value={route} onChange={(e) => setRoute(e.target.value)}>
            {adminRoutes.map((r) => <option key={r} value={r}>{r}</option>)}
          </select>
        </label>
        {APPS.map((a) => (
          <div key={a.app} className="demo-bar">
            <span className="demo-bar-name">{a.name}</span>
            <span className="demo-spacer" />
            <span className="demo-count">{topics.filter((t) => t.app === a.app).length} topics</span>
            <HelpButton app={a.app} lang={lang} route={a.app === 'admin' ? route : a.route} audioBase="/" />
          </div>
        ))}
      </main>
    </div>
  );
}

createRoot(document.getElementById('root')).render(<StrictMode><Demo /></StrictMode>);
