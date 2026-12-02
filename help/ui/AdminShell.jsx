// The ORDERA admin frame: sidebar (desktop, 240px) or top bar with ☰ (phone).
import { Icon } from '../icons.jsx';
import { C, F, caps, display } from './kit.jsx';
import { useStage } from './stage.jsx';
import { NAV, S } from './strings.js';

function Crest({ size = 30 }) {
  // Neutral stand-in for the restaurant's own logo.
  return (
    <span style={{ width: size, height: size, borderRadius: 2, border: `1px solid ${C.border}`, display: 'grid', placeItems: 'center', background: C.elevated, flex: 'none' }}>
      <svg width={size * 0.6} height={size * 0.6} viewBox="0 0 24 24" fill="none" stroke={C.accent} strokeWidth="1.3">
        <path d="M4 17h16M6 17l-1-8 4 3 3-6 3 6 4-3-1 8" />
      </svg>
    </span>
  );
}

export function AdminShell({ active, title, children, menuOpen = 0, scroll = 0 }) {
  const s = useStage();
  if (s.phone) return <PhoneShell {...{ active, title, children, menuOpen, scroll }} />;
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
          {NAV.map((n) => {
            const on = n.id === active;
            return (
              <div
                key={n.id}
                ref={s.target(`nav-${n.id}`)}
                style={{
                  position: 'relative', display: 'flex', alignItems: 'center', gap: 12, height: 34, padding: '0 26px',
                  color: on ? C.accentSoft : C.ink2, ...caps(s.ar),
                }}
              >
                {on && <span style={{ position: 'absolute', insetInlineStart: 0, top: 6, bottom: 6, width: 2, background: C.accentSoft }} />}
                <Icon name={n.icon} size={18} />
                {s.tx(n.label)}
              </div>
            );
          })}
        </nav>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '14px 20px', borderTop: `1px solid ${C.border}` }}>
          <span style={{ width: 30, height: 30, borderRadius: '50%', display: 'grid', placeItems: 'center', background: C.tint, color: C.accent, fontSize: 11, fontWeight: 600 }}>MF</span>
          <div style={{ lineHeight: 1.3 }}>
            <div style={{ fontSize: 12, fontWeight: 600 }}>{s.tx(S.user)}</div>
            <div style={{ ...caps(s.ar, 9), color: C.muted }}>{s.tx(S.owner)}</div>
          </div>
        </div>
      </aside>
      <main style={{ flex: 1, minWidth: 0, position: 'relative', overflow: 'hidden' }}>
        <div style={{ padding: '36px 40px', transform: `translateY(${-scroll}px)` }}>
          {title && <h1 style={{ margin: '0 0 16px', ...display(s.ar, 32) }}>{title}</h1>}
          {children}
        </div>
      </main>
    </div>
  );
}

function PhoneShell({ active, title, children, menuOpen, scroll }) {
  const s = useStage();
  return (
    <div style={{ position: 'absolute', inset: 0, background: C.base }}>
      {/* status bar space (device notch) */}
      <div style={{ height: 44, background: C.surface }} />
      <header style={{ position: 'relative', height: 56, display: 'flex', alignItems: 'center', justifyContent: 'center', background: C.surface, borderBottom: `1px solid ${C.border}` }}>
        <span ref={s.target('menu-burger')} style={{ position: 'absolute', insetInlineStart: 14, top: 12, width: 32, height: 32, display: 'grid', placeItems: 'center' }}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={C.ink} strokeWidth="1.6"><path d="M4 7h16M4 12h16M4 17h16" /></svg>
        </span>
        <span style={{ fontFamily: F.display, fontSize: 22, fontWeight: 400, letterSpacing: '0.04em' }}>ORDERA</span>
      </header>
      <div style={{ position: 'absolute', top: 100, bottom: 0, left: 0, right: 0, overflow: 'hidden' }}>
        <div style={{ padding: '20px 16px 40px', transform: `translateY(${-scroll}px)` }}>
          {title && <h1 style={{ margin: '0 0 14px', ...display(s.ar, 30) }}>{title}</h1>}
          {children}
        </div>
      </div>
      {menuOpen > 0 && (
        <div style={{ position: 'absolute', inset: 0, zIndex: 40 }}>
          <div style={{ position: 'absolute', inset: 0, background: C.overlay, opacity: menuOpen * 0.6 }} />
          <aside
            style={{
              position: 'absolute', top: 0, bottom: 0, insetInlineStart: 0, width: 280, background: C.surface, paddingTop: 52,
              transform: `translateX(${(1 - menuOpen) * (s.ar ? 100 : -100)}%)`,
            }}
          >
            <div style={{ display: 'flex', gap: 10, alignItems: 'center', padding: '6px 20px 18px' }}>
              <Crest size={28} />
              <div style={{ ...display(s.ar, 19, 400) }}>{s.tx(S.brand)}</div>
            </div>
            {NAV.map((n) => {
              const on = n.id === active;
              return (
                <div key={n.id} ref={s.target(`nav-${n.id}`)} style={{ display: 'flex', alignItems: 'center', gap: 12, height: 34, padding: '0 22px', color: on ? C.accentSoft : C.ink2, ...caps(s.ar) }}>
                  <Icon name={n.icon} size={18} />
                  {s.tx(n.label)}
                </div>
              );
            })}
          </aside>
        </div>
      )}
    </div>
  );
}
