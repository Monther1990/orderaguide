// Re-created Special room screens — Saffron Table UAT demo, day mode, rebuilt from the live app
// (research/special-room/NOTES.md: header and printer panel measured live at 1366 px; the request
// cards from the app's own code and CSS, because the live queue was empty). Desktop only.
// Everything is a pure function of the props, so seeking / Back / Replay always match.
import { C, F, caps, display } from '../../../ui/kit.jsx';
import { useStage } from '../../../ui/stage.jsx';
import { L, fill } from './labels.js';

const PROSE = "'Instrument Serif', 'Cormorant Garamond', Georgia, serif";

/** Demo requests, oldest first. Guest names and notes are invented. */
export const REQUESTS = [
  {
    id: 'r5', table: '5', min: 12, status: 'preparing', source: 'qr', guest: { en: 'Salim', ar: 'سالم' },
    lines: [{ q: 2, label: 'Premium Charcoal Service' }],
  },
  {
    id: 'r9', table: '9', min: 6, status: 'new', source: 'waiter',
    lines: [{ q: 1, label: 'Premium Charcoal Service' }, { q: 2, label: 'Water Refill' }],
    note: { en: 'Mint flavour, please', ar: 'بنكهة النعناع من فضلك' },
  },
  { id: 'r12', table: '12', min: 3, status: 'new', source: 'order_item', lines: [{ q: 1, label: 'Water Refill' }] },
  { id: 'r3', table: '3', min: 1, status: 'new', source: 'pos', lines: [{ q: 1, label: 'Premium Charcoal Service' }] },
];
/** A request that arrives during a walkthrough. */
export const NEW_REQUEST = {
  id: 'r7', table: '7', min: 0, status: 'new', source: 'qr', guest: { en: 'Huda', ar: 'هدى' },
  lines: [{ q: 1, label: 'Premium Charcoal Service' }],
};

const SOURCE = { qr: L.sourceQr, pos: L.sourcePos, waiter: L.sourceWaiter, order_item: L.sourceOrderItem };

/** Caption text: 11px caps (EN) / Readex 13px (AR), like the app's `.caption`. */
export const cap = (ar) => caps(ar, ar ? 12 : 11);
/** Button text of `.btn-primary` / `.btn-ghost`. */
const btnText = (ar) => (ar ? { fontFamily: F.ar, fontSize: 15, fontWeight: 500 } : { ...caps(false), letterSpacing: '0.12em' });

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

// ======================================================================================
// Header
// ======================================================================================
function Square({ children, style }) {
  return (
    <span style={{ width: 40, height: 40, flex: 'none', display: 'inline-grid', placeItems: 'center', border: `1px solid ${C.strong}`, borderRadius: 2, color: C.ink2, ...style }}>
      {children}
    </span>
  );
}

/**
 * Header (h60). st: { count, mode: 'screen'|'both'|'print', panel (bool), muted, live,
 * glow: { count, mode, printers, sound, dot }, pressed: { mode, printers, sound } }
 */
export function RoomHeader({ st = {} }) {
  const s = useStage();
  const g = st.glow || {};
  const p = st.pressed || {};
  const modeLabel = st.mode === 'print' ? L.modePrint : st.mode === 'screen' ? L.modeScreen : L.modeBoth;
  const live = st.live !== false;
  const box = (on) => ({
    display: 'inline-flex', alignItems: 'center', height: 36, padding: '0 12px', borderRadius: 2, whiteSpace: 'nowrap', flex: 'none',
    border: `1px solid ${on ? C.accent : C.strong}`, color: on ? C.accentSoft : C.ink2, ...cap(s.ar),
  });
  return (
    <div style={{ height: 60, flex: 'none', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12, padding: '0 24px', borderBottom: `1px solid ${C.border}` }}>
      <div style={{ display: 'flex', alignItems: 'baseline', gap: 12, minWidth: 0 }}>
        <span style={{ ...cap(s.ar), color: C.accentSoft, whiteSpace: 'nowrap' }}>{s.tx(L.appNameShort)}</span>
        <span ref={s.target('count')} style={{ ...cap(s.ar), color: C.muted, whiteSpace: 'nowrap', padding: '2px 4px', ...ring(g.count, 2) }}>
          {fill(s.tx(L.waitingCount), { n: st.count ?? 0 })}
        </span>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <span ref={s.target('mode')} title={s.tx(L.modeHint)} style={{ ...box(false), transform: p.mode ? 'scale(0.95)' : undefined, ...ring(g.mode, 2) }}>
          {s.tx(modeLabel)}
        </span>
        <span ref={s.target('printers')} style={{ ...box(st.panel), transform: p.printers ? 'scale(0.95)' : undefined, ...ring(g.printers, 2) }}>
          {s.tx(L.printers)}
        </span>
        <span
          ref={s.target('sound')}
          style={{ ...cap(s.ar), color: C.ink2, minHeight: 36, display: 'inline-flex', alignItems: 'center', padding: '0 4px', whiteSpace: 'nowrap', transform: p.sound ? 'scale(0.95)' : undefined, ...ring(g.sound, 2) }}
        >
          {s.tx(st.muted ? L.muted : L.sound)}
        </span>
        <Square style={{ fontFamily: F.ar, fontSize: s.ar ? 12 : 19, fontWeight: 600 }}>{s.tx(L.langSwitch)}</Square>
        <Square>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
            <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
          </svg>
        </Square>
        <span
          ref={s.target('live-dot')}
          title={s.tx(live ? L.live : L.reconnecting)}
          style={{ width: 9, height: 9, borderRadius: '50%', flex: 'none', background: live ? C.success : C.accent, boxShadow: g.dot ? `0 0 0 ${5 * g.dot}px rgba(139,26,26,${0.25 * g.dot})` : undefined }}
        />
        <span style={{ ...cap(s.ar), color: C.muted, whiteSpace: 'nowrap' }}>
          {s.tx(L.staffName)} · {s.tx(L.signOutShort)}
        </span>
      </div>
    </div>
  );
}

// ======================================================================================
// "This device's printers" panel (in-flow under the header)
// ======================================================================================
export const PRINTERS = ['EPSON TM-T20III', 'Microsoft Print to PDF', 'XP-80C'];

function Ghost({ children, tid, disabled, pressed, glow }) {
  const s = useStage();
  return (
    <span
      ref={tid ? s.target(tid) : undefined}
      style={{
        display: 'inline-flex', alignItems: 'center', justifyContent: 'center', minHeight: 48, padding: '0 10px', borderRadius: 2, whiteSpace: 'nowrap',
        border: `1px solid ${C.strong}`, color: C.ink, opacity: disabled ? 0.6 : 1, ...btnText(s.ar),
        transform: pressed ? 'scale(0.96)' : undefined, ...ring(glow, 2),
      }}
    >
      {children}
    </span>
  );
}

/**
 * st: { open (0→1), status: 'checking'|'missing'|'ready', chosen (printer name|null), selectOpen (0→1),
 * hover (index), testing: 'en'|'ar'|null, sent (printer name|null), pressed: { refresh, test, testAr, useDefault },
 * glow: { select, useDefault } }
 */
export function PrinterPanel({ st }) {
  const s = useStage();
  if (!st || (st.open ?? 0) <= 0) return null;
  const ready = st.status === 'ready';
  const p = st.pressed || {};
  const g = st.glow || {};
  const dot = ready ? C.success : st.status === 'missing' ? C.accent : C.muted;
  const statusText = ready ? L.prnRunning : st.status === 'missing' ? L.prnMissing : L.prnChecking;
  const plain = { ...cap(s.ar), textTransform: 'none', letterSpacing: 'normal', lineHeight: 1.5 };
  return (
    <div style={{ flex: 'none', overflow: 'visible', position: 'relative', zIndex: 5, opacity: st.open, background: C.elevated, borderBottom: `1px solid ${C.border}`, padding: '16px 24px' }}>
      <div style={{ maxWidth: 520 }}>
        <div style={{ ...cap(s.ar), color: C.ink, marginBottom: 4 }}>{s.tx(L.printers)}</div>
        <div style={{ ...cap(s.ar), color: C.muted, marginBottom: 8 }}>{s.tx(L.prnIntro)}</div>
        <div ref={s.target('prn-status')} style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
          <span style={{ width: 8, height: 8, borderRadius: '50%', flex: 'none', background: dot }} />
          <span style={{ fontSize: 13 }}>{s.tx(statusText)}</span>
          <span style={{ marginInlineStart: 'auto' }}>
            <Ghost tid="prn-refresh" pressed={p.refresh}>{s.tx(L.prnRefresh)}</Ghost>
          </span>
        </div>
        {ready && (
          <>
            <div style={{ ...plain, color: C.muted, margin: '-4px 0 8px' }}>
              {s.tx(L.prnFound)} {PRINTERS.length} · {s.tx(L.prnCheckedAt)} <span dir="ltr">19:58:04</span>
            </div>
            <div style={{ ...plain, color: C.success, marginBottom: 8 }}>{s.tx(L.prnSigned)}</div>
            <div style={{ ...plain, color: C.muted, marginBottom: 8 }}>{s.tx(L.prnMissingPrinter)}</div>
          </>
        )}
        {st.status === 'missing' && <div style={{ ...cap(s.ar), color: C.accent, marginBottom: 8, lineHeight: 1.6 }}>{s.tx(L.prnMissingHelp)}</div>}
        <div style={{ borderTop: `1px solid ${C.border}`, paddingTop: 8, marginTop: 8 }}>
          <div style={{ ...cap(s.ar), color: C.ink, marginBottom: 4 }}>{s.tx(L.roomTickets)}</div>
          <div style={{ position: 'relative', marginBottom: 6 }}>
            <div
              ref={s.target('prn-select')}
              dir="ltr"
              style={{
                display: 'flex', alignItems: 'center', height: 46, borderBottom: `1px solid ${(st.selectOpen ?? 0) > 0.5 ? C.accentSoft : C.strong}`,
                fontFamily: F.ui, fontSize: 15, color: ready ? C.ink : C.muted, ...ring(g.select, 2),
              }}
            >
              <span style={{ flex: 1, fontFamily: st.chosen ? F.ui : s.ar ? F.ar : F.ui }}>{st.chosen || s.tx(L.prnNone)}</span>
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke={C.ink} strokeWidth="1.5"><path d="M2.5 4.5L6 8l3.5-3.5" /></svg>
            </div>
            {(st.selectOpen ?? 0) > 0 && (
              <div
                dir="ltr"
                style={{
                  position: 'absolute', left: 0, right: 0, top: 46, zIndex: 20, background: C.elevated, border: `1px solid ${C.strong}`,
                  boxShadow: '0 10px 24px -12px rgba(10,8,5,.35)', opacity: st.selectOpen, transform: `translateY(${(1 - st.selectOpen) * -6}px)`,
                }}
              >
                {[s.tx(L.prnNone), ...PRINTERS].map((name, i) => (
                  <div
                    key={name}
                    ref={i > 0 ? s.target(`prn-opt-${i - 1}`) : undefined}
                    style={{ padding: '7px 10px', fontSize: 15, fontFamily: i === 0 && s.ar ? F.ar : F.ui, background: st.hover === i - 1 ? C.tint : 'transparent', color: st.hover === i - 1 ? C.accentSoft : C.ink }}
                  >
                    {name}
                  </div>
                ))}
              </div>
            )}
          </div>
          <div style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}>
            <Ghost tid="prn-default" disabled={!ready} pressed={p.useDefault} glow={g.useDefault}>{s.tx(L.prnUseDefault)}</Ghost>
            <span
              ref={s.target('prn-test')}
              style={{
                display: 'inline-flex', alignItems: 'center', minHeight: 48, padding: '0 12px', borderRadius: 2, whiteSpace: 'nowrap',
                background: ready && st.chosen && st.testing !== 'en' ? C.ink : C.muted, color: C.base, ...btnText(s.ar),
                transform: p.test ? 'scale(0.96)' : undefined,
              }}
            >
              {s.tx(st.testing === 'en' ? L.prnTesting : L.prnTest)}
            </span>
            <Ghost tid="prn-test-ar" disabled={!ready || !st.chosen} pressed={p.testAr}>{s.tx(st.testing === 'ar' ? L.prnTesting : L.prnTestAr)}</Ghost>
          </div>
        </div>
        {st.sent && (
          <div ref={s.target('prn-sent')} style={{ ...cap(s.ar), color: C.success, marginTop: 8 }}>
            {s.tx(L.prnSent)} <span dir="ltr">{st.sent}</span>
          </div>
        )}
      </div>
    </div>
  );
}

// ======================================================================================
// Page shell
// ======================================================================================
/** The whole page: header, optional printers panel, optional "enable sound" bar, then the queue. */
export function RoomShell({ st = {}, panel, children, overlay }) {
  const s = useStage();
  const bar = st.soundBar ?? 0;
  return (
    <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', background: C.base }}>
      <RoomHeader st={st} />
      <PrinterPanel st={panel} />
      {bar > 0 && (
        <div style={{ height: 41 * bar, overflow: 'hidden', flex: 'none' }}>
          <div
            ref={s.target('sound-bar')}
            style={{
              height: 41, display: 'grid', placeItems: 'center', padding: '0 24px', background: C.tint, color: C.accentSoft,
              fontFamily: s.ar ? F.ar : F.ui, fontSize: s.ar ? 14 : 13, opacity: bar, ...ring(st.glow?.bar, 0),
            }}
          >
            {s.tx(L.enableSound)}
          </div>
        </div>
      )}
      <div style={{ flex: 1, padding: 24, overflow: 'hidden', position: 'relative' }}>{children}</div>
      {overlay}
    </div>
  );
}

/** Cards grid: repeat(auto-fill, minmax(260px, 1fr)), gap 12 → 4 columns in the 1280 frame. */
export function Queue({ children }) {
  return <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, minmax(0, 1fr))', gap: 12 }}>{children}</div>;
}

/** "Nothing waiting. The room is clear." show: 0→1 */
export function Empty({ show = 1 }) {
  const s = useStage();
  return (
    <div
      ref={s.target('empty')}
      style={{
        fontFamily: s.ar ? F.ar : F.display, fontStyle: s.ar ? 'normal' : 'italic', color: C.muted, textAlign: 'center',
        marginTop: 64, fontSize: s.ar ? 17 : 20, opacity: show,
      }}
    >
      {s.tx(L.queueEmpty)}
    </div>
  );
}

// ======================================================================================
// Request card
// ======================================================================================
const BORDER = { new: C.accent, preparing: C.warning };
const BADGE = {
  new: { color: C.accent, background: 'rgba(139,26,26,0.08)', label: L.statusWaiting },
  preparing: { color: C.warning, background: 'rgba(181,112,26,0.14)', label: L.statusPreparing },
};

/**
 * One request card.
 * o: { status, enter (0→1), exit (0→1), canPrint (bool), pressed: { start, done, reprint },
 *      hl: { table, timer, badge, source, lines, note } (0→1), chime (0→1 ring) }
 */
export function RequestCard({ r, o = {} }) {
  const s = useStage();
  const status = o.status || r.status;
  const hl = o.hl || {};
  const p = o.pressed || {};
  const enter = o.enter ?? 1;
  const exit = o.exit ?? 0;
  const badge = BADGE[status];
  const late = r.min >= 10;
  const id = r.id;
  const btn = (kind) => ({
    flex: 1, minHeight: 44, display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: 2, ...btnText(s.ar),
    ...(kind === 'primary' ? { background: C.ink, color: C.base } : { border: `1px solid ${C.strong}`, color: C.ink }),
  });
  const source = SOURCE[r.source] ? s.tx(SOURCE[r.source]) : r.source;
  return (
    <div
      ref={s.target(`${id}-card`)}
      style={{
        background: C.surface, border: `1px solid ${C.border}`, borderInlineStart: `3px solid ${BORDER[status]}`, borderRadius: 4,
        padding: 16, display: 'flex', flexDirection: 'column', gap: 8,
        opacity: enter * (1 - exit), transform: `translateY(${(1 - enter) * 12}px) scale(${1 - 0.03 * exit})`,
        boxShadow: o.chime ? `0 0 0 ${6 * o.chime}px rgba(139,26,26,${0.18 * (1 - o.chime)})` : undefined,
      }}
    >
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 8 }}>
        <span ref={s.target(`${id}-table`)} style={{ ...display(s.ar, 32, 300), fontWeight: 300, lineHeight: 1, padding: '0 2px', ...ring(hl.table, 2) }}>
          {r.table}
        </span>
        <span ref={s.target(`${id}-timer`)} style={{ ...cap(s.ar), color: late ? C.accent : C.muted, whiteSpace: 'nowrap', padding: '0 2px', ...ring(hl.timer, 2) }}>
          ⏱ {fill(s.tx(L.minutes), { n: r.min })}
        </span>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <span
          ref={s.target(`${id}-badge`)}
          style={{
            display: 'inline-flex', alignItems: 'center', padding: '3px 8px', borderRadius: 2, color: badge.color, background: badge.background,
            fontFamily: s.ar ? F.ar : F.ui, fontSize: s.ar ? 12 : 10, fontWeight: 600, letterSpacing: s.ar ? 0 : '0.12em', textTransform: s.ar ? 'none' : 'uppercase',
            ...ring(hl.badge, 2),
          }}
        >
          {s.tx(badge.label)}
        </span>
        <span ref={s.target(`${id}-source`)} dir="auto" style={{ ...cap(s.ar), color: C.muted, padding: '0 2px', ...ring(hl.source, 2) }}>
          {source}
          {r.guest ? ` · ${s.tx(r.guest)}` : ''}
        </span>
      </div>
      <div ref={s.target(`${id}-lines`)} style={{ ...ring(hl.lines, 2) }}>
        {r.lines.map((ln, i) => (
          <div key={i} dir="auto" style={{ margin: '2px 0', fontFamily: F.ui, fontSize: 17 }}>
            <span style={{ fontWeight: 600, color: C.accentSoft, fontVariantNumeric: 'tabular-nums' }}>{ln.q}×</span> {ln.label}
          </div>
        ))}
        {r.note && (
          <div
            ref={s.target(`${id}-note`)}
            dir="auto"
            style={{ margin: '6px 0 0', fontFamily: s.ar ? F.ar : PROSE, fontStyle: s.ar ? 'normal' : 'italic', color: C.ink2, fontSize: s.ar ? 14 : 13, width: 'fit-content', ...ring(hl.note, 2) }}
          >
            {s.ar ? '◂' : '▸'} {s.tx(r.note)}
          </div>
        )}
      </div>
      <div style={{ display: 'flex', gap: 8, marginTop: 'auto' }}>
        {status !== 'preparing' && (
          <span ref={s.target(`${id}-start`)} style={{ ...btn('ghost'), transform: p.start ? 'scale(0.97)' : undefined }}>
            {s.tx(L.start)}
          </span>
        )}
        <span ref={s.target(`${id}-done`)} style={{ ...btn('primary'), transform: p.done ? 'scale(0.97)' : undefined }}>
          {s.tx(L.done)}
        </span>
        {o.canPrint && (
          <span
            ref={s.target(`${id}-reprint`)}
            title={s.tx(L.printAgainHint)}
            style={{
              display: 'inline-flex', alignItems: 'center', padding: '0 10px', border: `1px solid ${C.strong}`, borderRadius: 2, color: C.ink2,
              fontSize: 15, opacity: o.canPrint, transform: p.reprint ? 'scale(0.94)' : undefined, ...ring(hl.reprint, 2),
            }}
          >
            {s.tx(L.reprintIcon)}
          </span>
        )}
      </div>
    </div>
  );
}

// ======================================================================================
// "Print only" list
// ======================================================================================
/**
 * rows: [{ r, printed (bool), enter, exit }]; o: { pressed: { again: id, done: id }, glow: { printed: id } }
 */
export function PrintList({ rows, o = {} }) {
  const s = useStage();
  const p = o.pressed || {};
  const sep = s.tx(L.listSeparator);
  if (!rows.length) return <Empty />;
  return (
    <div style={{ maxWidth: 560, margin: '0 auto' }}>
      <div style={{ ...cap(s.ar), color: C.muted, marginBottom: 16 }}>{s.tx(L.printerStation)}</div>
      {rows.map(({ r, printed, enter = 1, exit = 0 }) => {
        if (exit >= 1) return null;
        return (
          <div
            key={r.id}
            ref={s.target(`row-${r.id}`)}
            style={{
              display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12, padding: '10px 0', borderBottom: `1px solid ${C.border}`,
              opacity: enter * (1 - exit), transform: `translateY(${(1 - enter) * 10}px)`,
            }}
          >
            <span style={{ fontSize: 13, minWidth: 0 }}>
              <span style={{ unicodeBidi: 'isolate' }}>{fill(s.tx(L.table), { n: r.table })}</span>
              <span dir="auto" style={{ ...cap(s.ar), color: C.muted, [s.ar ? 'marginRight' : 'marginLeft']: 8, unicodeBidi: 'isolate' }}>
                {r.lines.map((ln) => `${ln.q}× ${ln.label}`).join(sep)}
              </span>
            </span>
            <span style={{ display: 'flex', alignItems: 'center', gap: 8, flex: 'none' }}>
              {printed && (
                <span ref={s.target(`printed-${r.id}`)} style={{ ...cap(s.ar), color: C.success, padding: '0 2px', ...ring(o.glow?.printed === r.id ? 1 : 0, 2) }}>
                  {s.tx(L.printed)}
                </span>
              )}
              <span
                ref={s.target(`again-${r.id}`)}
                style={{ ...cap(s.ar), color: C.ink2, border: `1px solid ${C.strong}`, borderRadius: 2, padding: '3px 10px', transform: p.again === r.id ? 'scale(0.95)' : undefined }}
              >
                {s.tx(L.printAgain)}
              </span>
              <span ref={s.target(`rowdone-${r.id}`)} style={{ ...cap(s.ar), color: C.success, padding: '3px 6px', transform: p.done === r.id ? 'scale(0.95)' : undefined }}>
                {s.tx(L.done)}
              </span>
            </span>
          </div>
        );
      })}
    </div>
  );
}

// ======================================================================================
// Toast (top centre, like the live app's toaster)
// ======================================================================================
export function RoomToast({ show, icon, children, italic }) {
  const s = useStage();
  if (show <= 0) return null;
  const it = italic && !s.ar;
  return (
    <div style={{ position: 'absolute', top: 76, insetInline: 0, display: 'flex', justifyContent: 'center', zIndex: 45, pointerEvents: 'none' }}>
      <div
        ref={s.target('toast')}
        style={{
          display: 'flex', alignItems: 'center', gap: 10, padding: '10px 16px', borderRadius: 8, background: C.elevated, color: C.ink,
          boxShadow: '0 6px 24px -6px rgba(10,8,5,0.3)', fontFamily: it ? PROSE : s.ar ? F.ar : F.ui, fontStyle: it ? 'italic' : 'normal',
          fontSize: it ? 17 : 14, opacity: show, transform: `translateY(${(1 - show) * -14}px)`,
        }}
      >
        {icon && <span style={{ width: 20, height: 20, borderRadius: '50%', display: 'grid', placeItems: 'center', background: C.accent, color: '#fff', fontSize: 11, fontStyle: 'normal' }}>{icon}</span>}
        {children}
      </div>
    </div>
  );
}

/** Toast visibility for a toast shown at (step, f) for `dur` frames (in → hold → out). */
export function toastAt(s, step, f, dur = 40) {
  if (!s.after(step, f) || s.after(step, f + dur + 8)) return 0;
  return s.prog(step, f, 8) * (1 - s.prog(step, f + dur, 8));
}
