// The ORDERA Waiter app frame (phone, 390×844), re-created from the live app (research/waiter).
// The top 44 px sit under the device notch, so the app header starts at y = 44.
// Everything is a pure function of the props passed in (no React state).
import { C, F, Money } from '../../../ui/kit.jsx';
import { useStage } from '../../../ui/stage.jsx';
import { W } from './labels.js';

export const NOTCH = 44;
export const HEAD = 52;
export const NAV = 64;
export const SAFE = 18; // home-indicator space at the bottom of the phone
export const INFO = '#2a5d8f';
export const GREEN_T = 'rgba(45,106,79,0.14)';
export const AMBER_T = 'rgba(181,112,26,0.14)';
export const GOLD = '#9c7a2f';

/** Uppercase label text (EN 11 px / 500 / tracked). Arabic: Readex 13 px, no caps (live RTL rule). */
export function lab(ar, size = 11, track = '0.06em') {
  return ar
    ? { fontFamily: F.ar, fontSize: size + 2, fontWeight: 500, letterSpacing: 0, textTransform: 'none' }
    : { fontFamily: F.ui, fontSize: size, fontWeight: 500, letterSpacing: track, textTransform: 'uppercase' };
}
/** Cormorant display text; Arabic in Readex. */
export function disp(ar, size = 24, weight = 300) {
  return ar
    ? { fontFamily: F.ar, fontSize: Math.round(size * 0.8), fontWeight: 500, lineHeight: 1.3 }
    : { fontFamily: F.display, fontSize: size, fontWeight: weight, lineHeight: 1.1, letterSpacing: '-0.01em' };
}
/** Italic Cormorant prose line (empty states, hints). */
export function prose(ar, size = 20) {
  return ar
    ? { fontFamily: F.ar, fontSize: Math.round(size * 0.72), fontWeight: 400, fontStyle: 'normal', color: C.muted }
    : { fontFamily: F.display, fontSize: size, fontWeight: 400, fontStyle: 'italic', color: C.muted };
}
export const ui = (ar, size = 13, weight = 400) => ({ fontFamily: ar ? F.ar : F.ui, fontSize: size, fontWeight: weight });

/** Status badge (pending = red, preparing / on the way = amber, ready / resolved = green). */
export function Badge({ tone = 'new', children, style }) {
  const s = useStage();
  const tones = {
    new: { color: C.accent, background: C.tint },
    preparing: { color: C.warning, background: AMBER_T },
    ready: { color: C.success, background: GREEN_T },
  };
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', padding: '3px 8px', borderRadius: 2, whiteSpace: 'nowrap', ...lab(s.ar, 10, '0.14em'), fontWeight: 600, ...(s.ar ? { fontSize: 12 } : {}), ...tones[tone], ...style }}>
      {children}
    </span>
  );
}

/** btn-primary / btn-ghost of the live app (48 px tall by default). */
export function WBtn({ kind = 'ghost', tid, children, style, h = 48, disabled, pressed, flex }) {
  const s = useStage();
  const base = {
    display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 6, minHeight: h, padding: '0 12px',
    borderRadius: 2, textAlign: 'center', lineHeight: 1.35, boxSizing: 'border-box', flex,
    ...lab(s.ar, 11, '0.14em'), ...(s.ar ? { fontSize: 14 } : {}),
    transform: pressed ? 'scale(0.97)' : undefined, transition: 'none',
  };
  const kinds = {
    primary: { background: disabled ? C.muted : C.ink, color: C.base, border: `1px solid ${disabled ? C.muted : C.ink}` },
    ghost: { background: 'transparent', color: C.ink, border: `1px solid ${C.strong}` },
    danger: { background: 'transparent', color: C.accent, border: `1px solid ${C.accent}` },
    gold: { background: 'transparent', color: GOLD, border: `1px solid ${GOLD}` },
  };
  return (
    <span ref={tid ? s.target(tid) : undefined} style={{ ...base, ...kinds[kind], ...style }}>
      {children}
    </span>
  );
}

/** ops-card: surface, hairline border, 3 px coloured inline-start edge. */
export function Card({ edge = C.border, children, style, tid, glow = 0, ring }) {
  const s = useStage();
  return (
    <div
      ref={tid ? s.target(tid) : undefined}
      style={{
        position: 'relative', background: C.surface, border: `1px solid ${C.border}`, borderInlineStart: `3px solid ${edge}`,
        borderRadius: 4, boxSizing: 'border-box',
        boxShadow: ring ? `0 0 0 ${ring}px rgba(45,106,79,${0.5 - ring * 0.08})` : glow > 0 ? `0 0 0 ${2 + glow * 2}px rgba(181,38,38,${0.25 * glow})` : 'none',
        ...style,
      }}
    >
      {children}
    </div>
  );
}

function Crest({ size = 28 }) {
  return (
    <span style={{ width: size, height: size, borderRadius: 2, display: 'grid', placeItems: 'center', background: '#f3efe8', flex: 'none' }}>
      <svg width={size * 0.7} height={size * 0.7} viewBox="0 0 24 24" fill="none" stroke="#2b3550" strokeWidth="1.3">
        <path d="M12 3c-2 3-2 6 0 8 2-2 2-5 0-8zM7 7c0 4 2 6 5 6M17 7c0 4-2 6-5 6M5 12c1 3 4 5 7 5s6-2 7-5M8 20h8" />
      </svg>
    </span>
  );
}

const TABS = [
  ['tables', W.tabTables], ['map', W.tabMap], ['curbside', W.tabCurbside],
  ['calls', W.tabCalls], ['orders', W.tabOrders], ['menu', W.tabMenu],
];

/**
 * The waiter frame: notch space, header, scrolling content, bottom tabs.
 * tab: active tab id · badge: number on Orders (0 hides it) · navGlow: tab id to pulse.
 */
export function WShell({ tab = 'tables', badge = 4, children, scroll = 0, navGlow, pad = 16 }) {
  const s = useStage();
  return (
    <div style={{ position: 'absolute', inset: 0, background: C.base, overflow: 'hidden' }}>
      <div style={{ height: NOTCH, background: C.surface }} />
      <header
        style={{
          position: 'relative', zIndex: 2, height: HEAD, display: 'flex', alignItems: 'center', gap: 8, padding: '0 12px 0 15px',
          background: C.surface, borderBottom: `1px solid ${C.border}`, boxSizing: 'border-box',
        }}
      >
        <Crest />
        <span style={{ minWidth: 0, flex: '1 1 auto', display: 'flex', alignItems: 'baseline', gap: 8, overflow: 'hidden' }}>
          <span dir="auto" style={{ fontFamily: F.display, fontSize: 20, fontWeight: 300, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', minWidth: 0 }}>
            {s.tx(W.brand)}
          </span>
          <span style={{ ...lab(s.ar), color: C.muted, whiteSpace: 'nowrap', flex: 'none' }}>{s.tx(W.appName)}</span>
        </span>
        <span style={{ width: 36, height: 36, flex: 'none', display: 'grid', placeItems: 'center', border: `1px solid ${C.strong}`, borderRadius: 2, color: C.ink2, fontFamily: s.ar ? F.ui : F.ar, fontSize: s.ar ? 12 : 19, fontWeight: 600 }}>
          {s.tx(W.langBtn)}
        </span>
        <span style={{ width: 36, height: 36, flex: 'none', display: 'grid', placeItems: 'center', border: `1px solid ${C.strong}`, borderRadius: 2, color: C.ink2 }}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5z" /></svg>
        </span>
        <span ref={s.target('live-dot')} style={{ width: 6, height: 9, borderRadius: '50%', background: C.success, flex: 'none' }} />
        <span style={{ ...lab(s.ar, 10), color: C.muted, lineHeight: 1.3, textAlign: 'center', flex: 'none', maxWidth: 74 }}>
          {s.tx(W.staff)} · {s.tx(W.signOutShort)}
        </span>
      </header>
      <div style={{ position: 'absolute', top: NOTCH + HEAD, bottom: NAV + SAFE, left: 0, right: 0, overflow: 'hidden' }}>
        <div style={{ padding: pad, transform: `translateY(${-scroll}px)` }}>{children}</div>
      </div>
      <nav
        style={{
          position: 'absolute', left: 0, right: 0, bottom: 0, height: NAV + SAFE, paddingBottom: SAFE, boxSizing: 'border-box', display: 'flex', background: C.surface,
          borderTop: `1px solid ${C.border}`, zIndex: 2,
        }}
      >
        {TABS.map(([id, l]) => {
          const on = id === tab;
          const glow = id === navGlow;
          return (
            <span
              key={id}
              ref={s.target(`wnav-${id}`)}
              style={{
                position: 'relative', flex: 1, display: 'grid', placeItems: 'center', ...lab(s.ar, 11, '0.04em'),
                ...(s.ar ? { fontSize: 12 } : {}), color: on || glow ? C.accentSoft : C.muted, background: glow ? C.tint : 'transparent',
              }}
            >
              {on && <span style={{ position: 'absolute', top: 0, left: '20%', right: '20%', height: 2, background: C.accent }} />}
              {s.tx(l)}
              {id === 'orders' && badge > 0 && (
                <span
                  style={{
                    position: 'absolute', top: 8, insetInlineStart: 'calc(50% + 2px)', minWidth: 16, height: 16, borderRadius: 8,
                    background: C.accent, color: C.ink, fontFamily: F.ui, fontSize: 10, fontWeight: 600, display: 'grid', placeItems: 'center',
                  }}
                >
                  {badge}
                </span>
              )}
            </span>
          );
        })}
      </nav>
    </div>
  );
}

/** Bottom sheet with dimmed backdrop. `open` is 0→1. `scroll` moves the content up. */
export function Sheet({ open, children, z = 30, scroll = 0, end = 0, maxTop = 101, pad = 24, bg = C.elevated, tid }) {
  const s = useStage();
  if (open <= 0) return null;
  return (
    <div style={{ position: 'absolute', inset: 0, zIndex: z }}>
      <div style={{ position: 'absolute', inset: 0, background: C.overlay, opacity: open * 0.75 }} />
      <div
        ref={tid ? s.target(tid) : undefined}
        style={{
          position: 'absolute', left: 0, right: 0, bottom: 0, maxHeight: 844 - maxTop, overflow: 'hidden', background: bg,
          borderRadius: '6px 6px 0 0', transform: `translateY(${(1 - open) * 105}%)`, boxShadow: '0 -16px 48px rgba(10,8,5,0.25)',
        }}
      >
        <div style={{ padding: pad, paddingBottom: pad + SAFE, transform: end > 0 ? `translateY(calc(${-scroll}px - ${end} * max(0px, 100% - ${844 - maxTop}px)))` : `translateY(${-scroll}px)` }}>{children}</div>
      </div>
    </div>
  );
}

/** Pinned sheet footer (stays at the bottom of a Sheet while its body scrolls). */
export function SheetFooter({ children, style }) {
  return (
    <div style={{ position: 'absolute', left: 0, right: 0, bottom: 0, display: 'flex', gap: 6, padding: `9px 16px ${9 + SAFE}px`, background: C.elevated, borderTop: `1px solid ${C.border}`, ...style }}>
      {children}
    </div>
  );
}

/** Square icon button (✕, view toggle) used in sheet headers. */
export function IconBtn({ tid, children, size = 44 }) {
  const s = useStage();
  return (
    <span ref={tid ? s.target(tid) : undefined} style={{ width: size, height: size, flex: 'none', display: 'grid', placeItems: 'center', border: `1px solid ${C.strong}`, borderRadius: 4, color: C.ink2, fontSize: 18 }}>
      {children}
    </span>
  );
}

/** Underlined input as in the live app. */
export function WInput({ label, value, placeholder, tid, focus, size = 16, style, ltr, labelTone }) {
  const s = useStage();
  const blink = focus && Math.floor(s.frame / 15) % 2 === 0;
  return (
    <div style={{ marginBottom: 12, ...style }}>
      {label && <div style={{ ...lab(s.ar), color: labelTone || C.ink, marginBottom: 4 }}>{label}</div>}
      <div
        ref={tid ? s.target(tid) : undefined}
        style={{
          display: 'flex', alignItems: 'center', minHeight: 46, borderBottom: `1px solid ${focus ? C.accentSoft : C.strong}`,
          ...ui(s.ar, size, value ? 600 : 400), color: value ? C.ink : C.muted,
        }}
      >
        <span dir={ltr ? 'ltr' : undefined} style={{ whiteSpace: 'nowrap', overflow: 'hidden' }}>
          {value || placeholder}
        </span>
        {focus && <span style={{ display: 'inline-block', width: 1.5, height: 20, marginInlineStart: 1, background: blink ? C.ink : 'transparent' }} />}
      </div>
    </div>
  );
}

/** Label + amount row used in bill totals. */
export function SumRow({ label, v, strong, muted = true, size }) {
  const s = useStage();
  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: strong ? '8px 0 2px' : '2px 0' }}>
      <span style={{ ...lab(s.ar), color: strong ? C.ink : C.muted }}>{label}</span>
      {strong ? <Money v={v} size={size || 20} weight={600} /> : <span style={{ fontFamily: F.ui, fontSize: 11, fontWeight: 600, color: muted ? C.muted : C.ink }}>{typeof v === 'number' ? v.toFixed(3) : v}</span>}
    </div>
  );
}

/** Dark italic toast near the bottom. `show` is 0→1. */
export function WToast({ show, children, bottom = 100, top }) {
  const s = useStage();
  if (show <= 0) return null;
  return (
    <div style={{ position: 'absolute', zIndex: 80, left: 0, right: 0, ...(top != null ? { top } : { bottom }), display: 'flex', justifyContent: 'center', pointerEvents: 'none' }}>
      <div
        style={{
          padding: '12px 18px', borderRadius: 4, background: C.ink, color: C.base, maxWidth: '86%', opacity: show,
          transform: `translateY(${(1 - show) * 14}px)`, ...(s.ar ? { fontFamily: F.ar, fontSize: 13 } : { fontFamily: F.display, fontStyle: 'italic', fontSize: 17 }),
        }}
      >
        {children}
      </div>
    </div>
  );
}

/** Car icon (outline) from the live app. */
export function CarIcon({ size = 22 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 13l1.6-4.8A2 2 0 0 1 8.5 7h7a2 2 0 0 1 1.9 1.2L19 13" />
      <path d="M3 13h18v4a1 1 0 0 1-1 1h-1.2M6.2 18H4a1 1 0 0 1-1-1v-4" />
      <path d="M7 18a1.5 1.5 0 0 0 3 0M14 18a1.5 1.5 0 0 0 3 0" />
    </svg>
  );
}

/** Yellow number plate chip (car type small above, plate bold). */
export function Plate({ type, plate, large }) {
  return (
    <span
      dir="ltr"
      style={{
        display: 'inline-flex', flexDirection: 'column', alignItems: 'center', background: '#F4C430', color: '#000', fontFamily: F.ui,
        padding: large ? '3px 12px' : '2px 8px', borderRadius: 5, border: '2px solid #111', maxWidth: large ? 260 : 140,
      }}
    >
      {type && <span style={{ fontSize: large ? 12 : 10, fontWeight: 600, letterSpacing: '0.06em', textTransform: 'uppercase', lineHeight: 1.2, opacity: 0.75, whiteSpace: 'nowrap' }}>{type}</span>}
      <span style={{ fontSize: large ? 20 : 15, fontWeight: 800, letterSpacing: '0.06em', lineHeight: 1.15, whiteSpace: 'nowrap' }}>{plate || '—'}</span>
    </span>
  );
}

/** Guests icon (two heads) used on the table sheet. */
export function GuestsIcon({ size = 12 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <circle cx="9" cy="8" r="3.5" /><path d="M2.5 20c0-3.6 2.9-6 6.5-6s6.5 2.4 6.5 6M16 4.8a3.5 3.5 0 0 1 0 6.4M18 14.4c2 .8 3.5 2.8 3.5 5.6" />
    </svg>
  );
}

/** 0→1→0 bump used to draw the eye to something (e.g. a tag) between (step, f) and +dur. */
export function bump(s, step, f, dur = 30) {
  const a = s.prog(step, f, dur / 2);
  const b = s.prog(step, f + dur / 2, dur / 2);
  return a - b;
}
