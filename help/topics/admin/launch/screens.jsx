// Re-created "Open an app" (/launch) screen, plus an admin frame whose menu is scrolled to the
// bottom so the “Open app” entry (below Settings) can be shown.
import { AdminShell } from '../../../ui/AdminShell.jsx';
import { C, F, caps, display } from '../../../ui/kit.jsx';
import { useStage } from '../../../ui/stage.jsx';
import { NAV, S } from '../../../ui/strings.js';
import { Icon } from '../../../icons.jsx';
import { L } from './labels.js';

export const APPS = [
  { id: 'pos', name: L.pos, desc: L.posDesc },
  { id: 'kds', name: L.kds, desc: L.kdsDesc },
  { id: 'waiter', name: L.waiter, desc: L.waiterDesc },
  { id: 'special', name: L.special, desc: L.specialDesc },
];

/** Page body: title, caption, four app cards. st = { pressed, focus, captionFocus } */
export function LaunchBody({ st = {} }) {
  const s = useStage();
  return (
    <>
      <h1 style={{ margin: 0, ...display(s.ar, s.phone ? 30 : 32) }}>{s.tx(L.title)}</h1>
      <div ref={s.target('caption')} style={{ display: 'inline-block', ...caps(s.ar), color: C.muted, marginTop: 6, padding: '3px 6px', marginInline: -6, borderRadius: 2, background: st.captionFocus ? C.tint : 'transparent' }}>
        {s.tx(L.caption)}
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: s.phone ? '1fr' : 'repeat(3, 229px)', gap: 16, marginTop: 22 }}>
        {APPS.map((a) => {
          const on = st.pressed === a.id;
          const hl = st.focus === a.id;
          return (
            <div
              key={a.id}
              ref={s.target(`card-${a.id}`)}
              style={{
                height: s.phone ? 105 : 129, boxSizing: 'border-box', padding: s.phone ? '22px 24px' : 25, background: C.elevated, borderRadius: 4,
                border: `1px solid ${hl || on ? C.accentBorder : C.border}`, boxShadow: hl || on ? `0 0 0 3px ${C.tint}` : 'none',
                transform: on ? 'scale(0.98)' : undefined,
              }}
            >
              <div style={{ ...display(s.ar, 24, 400) }}>{s.tx(a.name)}</div>
              <div style={{ ...caps(s.ar, 10), color: C.muted, marginTop: 10, lineHeight: 1.6 }}>{s.tx(a.desc)}</div>
            </div>
          );
        })}
      </div>
    </>
  );
}

export function LaunchPage({ st }) {
  return (
    <AdminShell active="launch">
      <LaunchBody st={st} />
    </AdminShell>
  );
}

/** A new browser tab sliding in with the app that was opened (sketch of “opens in a new tab”). */
export function NewTab({ open, app }) {
  const s = useStage();
  if (open <= 0) return null;
  const a = APPS.find((x) => x.id === app) || APPS[0];
  const tab = (label, active) => (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8, height: 30, padding: '0 14px', maxWidth: 170, borderRadius: '8px 8px 0 0', background: active ? C.base : 'transparent', fontSize: 12, color: active ? C.ink : C.muted, whiteSpace: 'nowrap', overflow: 'hidden' }}>
      <span style={{ width: 10, height: 10, borderRadius: 2, background: C.accent, flex: 'none' }} />
      {label}
    </span>
  );
  return (
    <div style={{ position: 'absolute', inset: 0, zIndex: 35, overflow: 'hidden' }}>
      <div
        style={{
          position: 'absolute', inset: s.phone ? '44px 0 0 0' : 0, background: C.base, display: 'flex', flexDirection: 'column',
          transform: `translateX(${(1 - open) * (s.ar ? -100 : 100)}%)`, boxShadow: '0 0 40px -10px rgba(10,8,5,.35)',
        }}
      >
        <div dir="ltr" style={{ display: 'flex', alignItems: 'flex-end', gap: 2, height: 40, padding: '0 10px', background: '#e8e3db' }}>
          {!s.phone && tab(`ORDERA · ${s.tx(S.admin)}`, false)}
          {tab(`ORDERA · ${s.tx(a.name)}`, true)}
        </div>
        <div style={{ flex: 1, display: 'grid', placeItems: 'center', textAlign: 'center' }}>
          <div>
            <div style={{ ...display(s.ar, 44, 300) }}>{s.tx(a.name)}</div>
            <div style={{ ...caps(s.ar), color: C.muted, marginTop: 10 }}>{s.tx(a.desc)}</div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ---------------- admin frame with the menu scrolled to “Open app” ----------------
const LAUNCH_NAV = { id: 'launch', icon: 'launch', label: L.navLaunch };

function Crest({ size = 30 }) {
  return (
    <span style={{ width: size, height: size, borderRadius: 2, border: `1px solid ${C.border}`, display: 'grid', placeItems: 'center', background: C.elevated, flex: 'none' }}>
      <svg width={size * 0.6} height={size * 0.6} viewBox="0 0 24 24" fill="none" stroke={C.accent} strokeWidth="1.3">
        <path d="M4 17h16M6 17l-1-8 4 3 3-6 3 6 4-3-1 8" />
      </svg>
    </span>
  );
}

function NavList({ active, navScroll, pad }) {
  const s = useStage();
  return (
    <div style={{ transform: `translateY(${-navScroll}px)` }}>
      {[...NAV, LAUNCH_NAV].map((n) => {
        const on = n.id === active;
        return (
          <div key={n.id} ref={s.target(`nav-${n.id}`)} style={{ position: 'relative', display: 'flex', alignItems: 'center', gap: 12, height: 34, padding: `0 ${pad}px`, color: on ? C.accentSoft : C.ink2, ...caps(s.ar) }}>
            {on && <span style={{ position: 'absolute', insetInlineStart: 0, top: 6, bottom: 6, width: 2, background: C.accentSoft }} />}
            <Icon name={n.icon} size={18} />
            {s.tx(n.label)}
          </div>
        );
      })}
    </div>
  );
}

/**
 * Same look as ui/AdminShell, but the menu can scroll (navScroll) and lists “Open app” at the end.
 * Phone: ☰ header; menuOpen 0→1 slides the menu in.
 */
export function ScrolledShell({ active, navScroll = 0, menuOpen = 0, children }) {
  const s = useStage();
  if (s.phone) {
    return (
      <div style={{ position: 'absolute', inset: 0, background: C.base }}>
        <div style={{ height: 44, background: C.surface }} />
        <header style={{ position: 'relative', height: 56, display: 'flex', alignItems: 'center', justifyContent: 'center', background: C.surface, borderBottom: `1px solid ${C.border}` }}>
          <span ref={s.target('menu-burger')} style={{ position: 'absolute', insetInlineStart: 14, top: 12, width: 32, height: 32, display: 'grid', placeItems: 'center' }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={C.ink} strokeWidth="1.6"><path d="M4 7h16M4 12h16M4 17h16" /></svg>
          </span>
          <span style={{ fontFamily: F.display, fontSize: 22, fontWeight: 400, letterSpacing: '0.04em' }}>ORDERA</span>
        </header>
        <div style={{ position: 'absolute', top: 100, bottom: 0, left: 0, right: 0, overflow: 'hidden' }}>
          <div style={{ padding: '20px 16px 40px' }}>{children}</div>
        </div>
        {menuOpen > 0 && (
          <div style={{ position: 'absolute', inset: 0, zIndex: 40 }}>
            <div style={{ position: 'absolute', inset: 0, background: C.overlay, opacity: menuOpen * 0.6 }} />
            <aside style={{ position: 'absolute', top: 0, bottom: 0, insetInlineStart: 0, width: 280, background: C.surface, paddingTop: 52, overflow: 'hidden', transform: `translateX(${(1 - menuOpen) * (s.ar ? 100 : -100)}%)` }}>
              <div style={{ transform: `translateY(${-navScroll}px)` }}>
                <div style={{ display: 'flex', gap: 10, alignItems: 'center', padding: '6px 20px 18px' }}>
                  <Crest size={28} />
                  <div style={{ ...display(s.ar, 19, 400) }}>{s.tx(S.brand)}</div>
                </div>
                <NavList active={active} navScroll={0} pad={22} />
              </div>
            </aside>
          </div>
        )}
      </div>
    );
  }
  return (
    <div style={{ position: 'absolute', inset: 0, display: 'flex', background: C.base }}>
      <aside style={{ width: 240, flex: 'none', background: C.surface, borderInlineEnd: `1px solid ${C.border}`, display: 'flex', flexDirection: 'column' }}>
        <div style={{ display: 'flex', gap: 12, alignItems: 'center', padding: '18px 20px 22px' }}>
          <Crest />
          <div>
            <div style={{ ...display(s.ar, 20, 400), lineHeight: 1.1 }}>{s.tx(S.brand)}</div>
            <div style={{ ...caps(s.ar, 10), color: C.muted, marginTop: 3 }}>{s.tx(S.admin)}</div>
          </div>
        </div>
        <nav style={{ flex: 1, overflow: 'hidden' }}>
          <NavList active={active} navScroll={navScroll} pad={26} />
        </nav>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '14px 20px', borderTop: `1px solid ${C.border}`, background: C.surface, position: 'relative' }}>
          <span style={{ width: 30, height: 30, borderRadius: '50%', display: 'grid', placeItems: 'center', background: C.tint, color: C.accent, fontSize: 11, fontWeight: 600 }}>MF</span>
          <div style={{ lineHeight: 1.3 }}>
            <div style={{ fontSize: 12, fontWeight: 600 }}>{s.tx(S.user)}</div>
            <div style={{ ...caps(s.ar, 9), color: C.muted }}>{s.tx(S.owner)}</div>
          </div>
        </div>
      </aside>
      <main style={{ flex: 1, minWidth: 0, position: 'relative', overflow: 'hidden' }}>
        <div style={{ padding: '36px 40px' }}>{children}</div>
      </main>
    </div>
  );
}
