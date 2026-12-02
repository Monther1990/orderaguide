// Re-created Kitchen Display (KDS) screens — Saffron Table UAT demo, day mode, measured from the
// live app (research/kds/NOTES.md). Desktop only (the KDS always plays in the desktop frame).
// Everything is a pure function of the props, so seeking / Back / Replay always match.
import { C, F, caps, display } from '../../../ui/kit.jsx';
import { useStage } from '../../../ui/stage.jsx';
import { L, fill } from './labels.js';

export const ZONE_RED = '#c0392b';
export const WARN_MIN = 7;
export const CRIT_MIN = 15;

/** Demo tickets, oldest first (as the board sorts them). `secs` = waiting time at frame 0. */
export const TICKETS = [
  {
    id: 't4', table: 'T-4', kot: 'KOT-TA-0042', no: '261202-4C1A9E', secs: 16 * 60 + 12, status: 'preparing',
    time: { en: '2 Dec, 07:41 pm', ar: '2 ديسمبر، 07:41 م' },
    items: [
      { q: 2, name: 'Slow-Cooked Lamb Shuwa', zone: true },
      { q: 1, name: 'Saffron Karak', mods: ['Less sugar'] },
      { q: 1, name: 'Saffron Milk Cake' },
    ],
  },
  {
    id: 't105', table: 'T-105', kot: 'KOT-ON-0047', no: '261202-8E30D2', secs: 8 * 60 + 34, status: 'preparing', type: 'takeaway', paid: true,
    time: { en: '2 Dec, 07:49 pm', ar: '2 ديسمبر، 07:49 م' },
    items: [
      { q: 1, name: 'Saffron Chicken Machboos', zone: true },
      { q: 1, name: 'Spanish Latte' },
    ],
  },
  {
    id: 't7', table: 'T-7', kot: 'KOT-TA-0048', no: '261202-B71F05', secs: 2 * 60 + 5, status: 'new',
    time: { en: '2 Dec, 07:55 pm', ar: '2 ديسمبر، 07:55 م' },
    items: [
      { q: 1, name: 'Chargrilled Mishkak Platter', zone: true },
      { q: 1, name: 'Roasted Garlic Hummus', mods: ['Extra olive oil'] },
      { q: 2, name: 'Saffron Karak' },
    ],
  },
  {
    id: 't2', table: 'T-2', kot: 'KOT-TA-0049', no: '261202-2D94AC', secs: 40, status: 'new',
    time: { en: '2 Dec, 07:57 pm', ar: '2 ديسمبر، 07:57 م' },
    items: [
      { q: 1, name: 'Grilled Tiger Prawns' },
      { q: 1, name: 'Strawberry Mint Cooler' },
    ],
  },
];

const caption = (ar, size = 11) => ({ ...caps(ar, size), color: C.muted });

/** Soft highlight ring (0→1). */
export function ring(g, radius = 4) {
  return g > 0 ? { boxShadow: `0 0 0 3px rgba(139,26,26,${0.38 * g})`, borderRadius: radius } : {};
}

/** Highlight pulse 0→1→0 starting at (step, f). */
export function pulse(s, step, f, dur = 40) {
  const p = s.prog(step, f, dur);
  return p > 0 && p < 1 ? Math.sin(p * Math.PI) : 0;
}

/** Glow that rises at (step, f) and stays while the step lasts. */
export function hold(s, step, f = 10) {
  return s.step === step ? s.prog(step, f, 10) : 0;
}

/** Timer text + colour + word, like the live ticket (counts up from the order time). */
export function waitInfo(secs) {
  const m = Math.floor(secs / 60);
  const sec = Math.floor(secs % 60);
  const text = `${String(m).padStart(2, '0')}:${String(sec).padStart(2, '0')}`;
  if (secs >= CRIT_MIN * 60) return { text, color: C.accent, label: L.waitUrgent };
  if (secs >= WARN_MIN * 60) return { text, color: C.warning, label: L.waitDelayed };
  return { text, color: C.success, label: L.waitWaiting };
}

// ======================================================================================
// Header
// ======================================================================================
function Chip({ label, color, active, tid, glow }) {
  const s = useStage();
  return (
    <span
      ref={tid ? s.target(tid) : undefined}
      style={{
        display: 'inline-flex', alignItems: 'center', gap: 6, height: 32, padding: '0 12px', borderRadius: 8, whiteSpace: 'nowrap',
        border: `1px solid ${active ? C.accentBorder : C.strong}`, background: active ? C.tint : 'transparent',
        color: active ? C.accentSoft : C.ink2, ...caps(s.ar), ...ring(glow, 8),
      }}
    >
      {color && <span style={{ width: 7, height: 7, borderRadius: '50%', background: color }} />}
      {label}
    </span>
  );
}

function SquareBtn({ children, style }) {
  return (
    <span style={{ width: 36, height: 36, display: 'inline-grid', placeItems: 'center', border: `1px solid ${C.strong}`, borderRadius: 2, color: C.ink2, flex: 'none', ...style }}>
      {children}
    </span>
  );
}

function Logo() {
  return (
    <span style={{ width: 30, height: 30, display: 'inline-grid', placeItems: 'center', flex: 'none' }}>
      <svg width="26" height="26" viewBox="0 0 26 26" fill="none" stroke={C.ink} strokeWidth="1.2">
        <path d="M13 3c3 4 3 8 0 12-3-4-3-8 0-12z" />
        <path d="M5 9c4 1 7 4 8 8-4-1-7-4-8-8zM21 9c-4 1-7 4-8 8 4-1 7-4 8-8z" />
        <path d="M13 17v6M9 23h8" />
      </svg>
    </span>
  );
}

/**
 * KDS header (h60). st: { zone: null | 'hot', mode: 'screen' | 'both' | 'print', muted, live (bool),
 * clock: { en, ar }, glow: { all, hot, mode, sound, clock, dot } (0→1), pressed: { mode, sound } }
 */
export function KdsHeader({ st = {} }) {
  const s = useStage();
  const g = st.glow || {};
  const modeLabel = st.mode === 'both' ? L.modeBoth : st.mode === 'print' ? L.modePrint : L.modeScreen;
  const modeOn = st.mode && st.mode !== 'screen';
  const live = st.live !== false;
  return (
    <div style={{ height: 60, flex: 'none', display: 'flex', alignItems: 'center', gap: 12, padding: '0 16px', background: C.surface, borderBottom: `1px solid ${C.border}` }}>
      <Logo />
      <span style={{ ...display(s.ar, 24, 300), letterSpacing: s.ar ? 0 : '-0.01em', whiteSpace: 'nowrap' }}>{s.tx(L.brand)}</span>
      <span style={{ ...caption(s.ar) }}>{s.tx(L.kitchen)}</span>
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', gap: 8, minWidth: 0 }}>
        <Chip label={s.tx(L.allZones)} active={!st.zone} tid="chip-all" glow={g.all} />
        <Chip label={s.tx(L.hotKitchen)} color={ZONE_RED} active={st.zone === 'hot'} tid="chip-hot" glow={g.hot} />
      </div>
      <span
        ref={s.target('mode')}
        style={{
          display: 'inline-flex', alignItems: 'center', height: 32, padding: '0 12px', borderRadius: 8, whiteSpace: 'nowrap',
          border: `1px solid ${modeOn ? C.accentBorder : C.strong}`, background: modeOn ? C.tint : 'transparent',
          color: modeOn ? C.accentSoft : C.ink2, ...caps(s.ar), transform: st.pressed?.mode ? 'scale(0.95)' : undefined, ...ring(g.mode, 8),
        }}
      >
        {s.tx(modeLabel)}
      </span>
      <span ref={s.target('printer')} style={{ display: 'inline-flex', alignItems: 'center', height: 32, padding: '0 12px', borderRadius: 8, border: `1px solid ${C.strong}`, color: C.ink2, ...caps(s.ar) }}>
        {s.tx(L.printer)}
      </span>
      <SquareBtn style={{ fontFamily: F.ar, fontSize: s.ar ? 12 : 19, fontWeight: 600 }}>{s.tx(L.langSwitch)}</SquareBtn>
      <SquareBtn>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
        </svg>
      </SquareBtn>
      <span ref={s.target('sound')} style={{ ...caption(s.ar), padding: '6px 2px', whiteSpace: 'nowrap', transform: st.pressed?.sound ? 'scale(0.95)' : undefined, ...ring(g.sound) }}>
        {s.tx(st.muted ? L.muted : L.soundOn)}
      </span>
      <span ref={s.target('clock')} dir="ltr" style={{ fontFamily: F.ui, fontSize: 17, fontWeight: 600, whiteSpace: 'nowrap', ...ring(g.clock) }}>
        {s.tx(st.clock || { en: '19:58', ar: '07:58 م' })}
      </span>
      <span
        ref={s.target('live-dot')}
        title={s.tx(live ? L.live : L.reconnecting)}
        style={{ width: 9, height: 9, borderRadius: '50%', flex: 'none', background: live ? C.success : C.accent, boxShadow: g.dot ? `0 0 0 ${4 * g.dot}px rgba(139,26,26,${0.3 * g.dot})` : undefined }}
      />
      <span style={{ ...caption(s.ar), whiteSpace: 'nowrap' }}>
        {s.tx(L.staffName)} · {s.tx(L.signOutShort)}
      </span>
    </div>
  );
}

/** The whole KDS page: header, optional "enable sound" bar, then the board (children). */
export function KdsShell({ st = {}, children, overlay }) {
  const s = useStage();
  const bar = st.soundBar ?? 0;
  return (
    <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', background: C.base }}>
      <KdsHeader st={st} />
      {bar > 0 && (
        <div style={{ height: 40 * bar, overflow: 'hidden', flex: 'none' }}>
          <div
            ref={s.target('sound-bar')}
            style={{
              height: 40, display: 'grid', placeItems: 'center', background: C.tint, color: C.accentSoft,
              borderBottom: `1px solid ${C.accentBorder}`, ...caps(s.ar), opacity: bar, ...ring(st.glow?.bar, 0),
            }}
          >
            {s.tx(L.enableSound)}
          </div>
        </div>
      )}
      <div style={{ flex: 1, padding: 16, overflow: 'hidden', position: 'relative' }}>{children}</div>
      {overlay}
    </div>
  );
}

// ======================================================================================
// Board + ticket
// ======================================================================================
/** Grid of tickets: repeat(auto-fill, minmax(248px, 1fr)) → 4 columns in the 1280 frame. */
export function Board({ children }) {
  return <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, minmax(0, 1fr))', gap: 12, alignItems: 'start' }}>{children}</div>;
}

const BORDER = { new: C.accent, preparing: C.warning, ready: C.success };
const BADGE = {
  new: { color: C.accent, background: 'rgba(139,26,26,0.08)', label: L.statusNew },
  preparing: { color: C.warning, background: 'rgba(181,112,26,0.14)', label: L.statusPreparing },
  ready: { color: C.success, background: 'rgba(45,106,79,0.14)', label: L.statusReady },
};

/**
 * One ticket card.
 * o: { status, enter (0→1), exit (0→1), dimOthers (bool: zone filter on), pressed (bool),
 *      hl: { table, kot, timer, items, mods, paid, dot, badge, button } (0→1),
 *      holdItem (index of the dish being held), removing: { index, p } }
 */
export function Ticket({ t, o = {} }) {
  const s = useStage();
  const status = o.status || t.status;
  const hl = o.hl || {};
  const wait = status === 'ready' ? null : waitInfo(t.secs + s.frame / 30);
  const badge = BADGE[status];
  const enter = o.enter ?? 1;
  const exit = o.exit ?? 0;
  const pulseDot = 1 + 0.4 * Math.max(0, Math.sin((s.frame / 42) * Math.PI * 2));
  // While "Mark ready" is being sent the button is disabled (muted); the card then leaves the board.
  const btn = status === 'preparing' || status === 'ready'
    ? { label: L.markReady, style: { background: status === 'ready' ? C.muted : C.ink, color: C.base, border: `1px solid ${status === 'ready' ? C.muted : C.ink}` } }
    : { label: L.startPreparing, style: { background: 'transparent', color: C.ink, border: `1px solid ${C.strong}` } };
  const p = `${t.id}-`;
  return (
    <div
      ref={s.target(`${p}card`)}
      style={{
        background: C.surface, border: `1px solid ${C.border}`, borderInlineStart: `3px solid ${BORDER[status]}`, borderRadius: 4,
        display: 'flex', flexDirection: 'column', overflow: 'hidden',
        opacity: enter * (1 - exit), transform: `translateY(${(1 - enter) * -28}px) scale(${(0.98 + 0.02 * enter) * (1 - 0.04 * exit)})`,
      }}
    >
      {/* Head */}
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 12, padding: '8px 16px', borderBottom: `1px solid ${C.border}` }}>
        <div style={{ minWidth: 0 }}>
          <div ref={s.target(`${p}table`)} style={{ display: 'inline-block', fontFamily: s.ar ? F.ar : F.display, fontSize: s.ar ? 28 : 34, fontWeight: s.ar ? 500 : 400, lineHeight: 1, ...ring(hl.table) }}>
            {t.table}
          </div>
          <div ref={s.target(`${p}kot`)} style={{ margin: '6px 0 0', fontFamily: F.ui, fontSize: 17, fontWeight: 600, letterSpacing: '0.03em', color: C.accentSoft, width: 'fit-content', ...ring(hl.kot, 2) }}>
            {t.kot}
          </div>
          <div style={{ ...caption(s.ar), margin: '4px 0 0' }}>
            <span dir="ltr">#{t.no}</span>
            {t.type && <span style={{ marginInlineStart: 6, color: C.accentSoft }}>· {s.tx(t.type === 'takeaway' ? L.typeTakeaway : L.typeCurbside)}</span>}
          </div>
          <div style={{ ...caption(s.ar), margin: '2px 0 0' }}>{s.tx(t.time)}</div>
          {t.paid && (
            <span
              ref={s.target(`${p}paid`)}
              style={{
                display: 'inline-block', marginTop: 6, padding: '2px 8px', borderRadius: 2, background: C.success, color: '#fff',
                ...caps(s.ar), fontWeight: 600, letterSpacing: s.ar ? 0 : '0.04em', ...ring(hl.paid, 2),
              }}
            >
              {s.tx(L.paidFinishServe)}
            </span>
          )}
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 8, flex: 'none' }}>
          <span
            ref={s.target(`${p}badge`)}
            style={{
              display: 'inline-flex', alignItems: 'center', gap: 6, padding: '3px 8px', borderRadius: 2, color: badge.color, background: badge.background,
              fontFamily: s.ar ? F.ar : F.ui, fontSize: s.ar ? 12 : 10, fontWeight: 600, letterSpacing: s.ar ? 0 : '0.12em', textTransform: s.ar ? 'none' : 'uppercase',
              ...ring(hl.badge, 2),
            }}
          >
            {status === 'new' && <span style={{ width: 6, height: 6, borderRadius: '50%', background: C.accent, transform: `scale(${pulseDot})` }} />}
            {s.tx(badge.label)}
          </span>
          {wait && (
            <div ref={s.target(`${p}timer`)} style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 2, ...ring(hl.timer) }}>
              <span dir="ltr" style={{ fontFamily: F.ui, fontSize: 20, fontWeight: 600, color: wait.color }}>{wait.text}</span>
              <span style={{ ...caps(s.ar), color: wait.color, letterSpacing: s.ar ? 0 : '0.08em' }}>{s.tx(wait.label)}</span>
            </div>
          )}
        </div>
      </div>
      {/* Dishes */}
      <div ref={s.target(`${p}items`)} style={{ padding: '8px 16px', ...ring(hl.items, 0) }}>
        {t.items.map((it, i) => {
          const faded = o.dimOthers && !it.zone;
          const rm = o.removing?.index === i ? o.removing.p : 0;
          if (rm >= 1) return null;
          return (
            <div
              key={i}
              style={{
                padding: '5px 0', borderBottom: `1px solid ${C.border}`, opacity: (faded ? 0.3 : 1) * (1 - rm),
                transform: rm ? `translateX(${(s.ar ? -36 : 36) * rm}px)` : undefined, textDecoration: rm ? 'line-through' : undefined,
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <span style={{ minWidth: 28, height: 28, display: 'inline-grid', placeItems: 'center', background: C.elevated, border: `1px solid ${C.strong}`, borderRadius: 2, fontFamily: F.ui, fontSize: 13, fontWeight: 600 }}>
                  {it.q}
                </span>
                <span
                  ref={s.target(`${p}item-${i}`)}
                  style={{ flex: 1, fontFamily: F.ui, fontSize: 17, padding: '4px 2px', borderRadius: 2, background: o.holdItem === i ? C.tint : 'transparent' }}
                >
                  {it.name}
                </span>
                {it.zone && <span ref={s.target(`${p}dot-${i}`)} style={{ width: 8, height: 8, borderRadius: '50%', background: ZONE_RED, flex: 'none', boxShadow: hl.dot ? `0 0 0 ${5 * hl.dot}px rgba(192,57,43,${0.25 * hl.dot})` : undefined }} />}
              </div>
              {(it.mods || []).map((m, mi) => (
                <div
                  key={mi}
                  ref={mi === 0 ? s.target(`${p}mod-${i}`) : undefined}
                  dir="auto"
                  style={{
                    margin: `${mi === 0 ? 6 : 2}px 0 0`, marginInlineStart: 40, padding: '3px 10px', fontFamily: F.ui, fontSize: 13, fontWeight: 600,
                    background: C.tint, borderInlineStart: `2px solid ${C.accent}`, ...(hl.mods ? { boxShadow: `0 0 0 3px rgba(139,26,26,${0.38 * hl.mods})` } : {}),
                  }}
                >
                  + {m}
                </div>
              ))}
            </div>
          );
        })}
      </div>
      {/* Action */}
      <div style={{ padding: '0 16px 8px' }}>
        <span
          ref={s.target(`${p}btn`)}
          style={{
            display: 'flex', alignItems: 'center', justifyContent: 'center', height: 48, borderRadius: 2, ...caps(s.ar),
            letterSpacing: s.ar ? 0 : '0.12em', ...btn.style, transform: o.pressed ? 'scale(0.97)' : undefined, ...ring(hl.button, 2),
          }}
        >
          {s.tx(btn.label)}
        </span>
      </div>
    </div>
  );
}

// ======================================================================================
// Overlays
// ======================================================================================
/** "Mark … as sold out?" bottom sheet. open: 0→1. */
export function Sheet86({ open, item, pressed, glowBody }) {
  const s = useStage();
  if (open <= 0) return null;
  return (
    <div style={{ position: 'absolute', inset: 0, zIndex: 40 }}>
      <div style={{ position: 'absolute', inset: 0, background: C.overlay, opacity: open * 0.75 }} />
      <div
        style={{
          position: 'absolute', insetInline: 0, bottom: 0, margin: '0 auto', width: 480, background: C.elevated, borderRadius: '8px 8px 0 0',
          padding: 24, transform: `translateY(${(1 - open) * 100}%)`, boxShadow: '0 -10px 40px -12px rgba(10,8,5,.35)',
        }}
      >
        <div style={{ ...display(s.ar, 24, 300), marginBottom: 8 }}>{fill(s.tx(L.confirm86Title), { item })}</div>
        <div ref={s.target('sheet-body')} style={{ color: C.ink2, fontSize: 15, lineHeight: 1.5, ...ring(glowBody, 2) }}>{s.tx(L.confirm86Body)}</div>
        <div style={{ display: 'flex', gap: 12, marginTop: 24 }}>
          <span ref={s.target('sheet-cancel')} style={{ flex: 1, height: 48, display: 'grid', placeItems: 'center', border: `1px solid ${C.strong}`, borderRadius: 2, ...caps(s.ar), color: C.ink, letterSpacing: s.ar ? 0 : '0.12em' }}>
            {s.tx(L.cancel)}
          </span>
          <span
            ref={s.target('sheet-86')}
            style={{ flex: 1, height: 48, display: 'grid', placeItems: 'center', background: C.ink, color: C.base, borderRadius: 2, ...caps(s.ar), letterSpacing: s.ar ? 0 : '0.12em', transform: pressed ? 'scale(0.97)' : undefined }}
          >
            {s.tx(L.confirm86Action)}
          </span>
        </div>
      </div>
    </div>
  );
}

/** Small pop-up message at the top centre. show: 0→1. */
export function KdsToast({ show, icon, children, italic }) {
  const s = useStage();
  if (show <= 0) return null;
  return (
    <div style={{ position: 'absolute', top: 76, insetInline: 0, display: 'flex', justifyContent: 'center', zIndex: 45, pointerEvents: 'none' }}>
      <div
        ref={s.target('toast')}
        style={{
          display: 'flex', alignItems: 'center', gap: 10, padding: '10px 16px', borderRadius: 8, background: C.elevated, color: C.ink,
          boxShadow: '0 6px 24px -6px rgba(10,8,5,0.3)', fontFamily: italic && !s.ar ? F.display : s.ar ? F.ar : F.ui,
          fontStyle: italic && !s.ar ? 'italic' : 'normal', fontSize: italic && !s.ar ? 18 : 14,
          opacity: show, transform: `translateY(${(1 - show) * -14}px)`,
        }}
      >
        {icon && <span style={{ width: 20, height: 20, borderRadius: '50%', display: 'grid', placeItems: 'center', background: C.accent, color: '#fff', fontSize: 11, fontStyle: 'normal' }}>{icon}</span>}
        {children}
      </div>
    </div>
  );
}
