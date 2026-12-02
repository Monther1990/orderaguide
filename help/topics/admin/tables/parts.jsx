// Small ORDERA pieces used by the Tables, Curbside, Zones, Launch and Setup-guide areas that
// ui/kit.jsx does not have: on/off switch, Grid|Map style segmented switch, dialogs, a fake QR.
import { C, F, caps, display } from '../../../ui/kit.jsx';
import { useStage } from '../../../ui/stage.jsx';

/** ORDERA on/off switch (44×26). Off = white with a dark knob; on = crimson with a white knob. */
export function Switch({ on, tid, style }) {
  const s = useStage();
  return (
    <span
      ref={tid ? s.target(tid) : undefined}
      style={{
        position: 'relative', display: 'inline-block', flex: 'none', width: 44, height: 26, borderRadius: 13,
        background: on ? C.accent : C.elevated, border: `1px solid ${on ? C.accent : C.strong}`, boxSizing: 'border-box', ...style,
      }}
    >
      <span
        style={{
          position: 'absolute', top: 3, width: 18, height: 18, borderRadius: '50%',
          background: on ? '#fff' : C.ink2, insetInlineStart: on ? 21 : 3,
        }}
      />
    </span>
  );
}

/** Two-way (or more) segmented switch like “Grid | Map”. Labels are not uppercase. */
export function Segmented({ items, active, tidPrefix, full, height = 38, style }) {
  const s = useStage();
  return (
    <span style={{ display: 'flex', width: full ? '100%' : undefined, height, border: `1px solid ${C.strong}`, borderRadius: 2, padding: 1, boxSizing: 'border-box', background: C.elevated, ...style }}>
      {items.map((it) => {
        const on = it.id === active;
        return (
          <span
            key={it.id}
            ref={tidPrefix ? s.target(`${tidPrefix}-${it.id}`) : undefined}
            style={{
              flex: full ? 1 : 'none', display: 'grid', placeItems: 'center', padding: '0 12px', minWidth: 50,
              fontFamily: s.ar ? F.ar : F.ui, fontSize: s.ar ? 12 : 11, fontWeight: 500, whiteSpace: 'nowrap',
              color: on ? C.accentSoft : C.ink2, background: on ? C.tint : 'transparent',
            }}
          >
            {s.tx(it.label)}
          </span>
        );
      })}
    </span>
  );
}

/**
 * Dialog over a dimmed page. kind 'bottom' rises from the bottom edge (Tables), 'center' fades in
 * the middle (Curbside, confirmations). `open` is 0→1.
 */
export function Modal({ open, kind = 'center', width = 460, children, pad = 24, style }) {
  const s = useStage();
  if (open <= 0) return null;
  const phone = s.phone;
  const bottom = kind === 'bottom';
  const w = phone ? (bottom ? '100%' : 'calc(100% - 32px)') : width;
  const panel = bottom
    ? { bottom: 0, left: '50%', transform: `translate(-50%, ${(1 - open) * 100}%)`, borderRadius: '6px 6px 0 0' }
    : { top: '50%', left: '50%', transform: `translate(-50%, -50%) scale(${0.96 + open * 0.04})`, opacity: open, borderRadius: 6 };
  return (
    <div style={{ position: 'absolute', inset: 0, zIndex: 35 }}>
      <div style={{ position: 'absolute', inset: 0, background: C.overlay, opacity: open * 0.5 }} />
      <div style={{ position: 'absolute', width: w, boxSizing: 'border-box', background: C.elevated, padding: pad, boxShadow: '0 10px 40px -12px rgba(10,8,5,.35)', ...panel, ...style }}>
        {children}
      </div>
    </div>
  );
}

/** Centered “Remove …?” confirmation: title, one line, Cancel / confirm. */
export function ConfirmDialog({ open, title, body, cancel, confirm, confirmTid, cancelTid, pressed }) {
  const s = useStage();
  return (
    <Modal open={open} kind="center" width={440} pad={22}>
      <div style={{ textAlign: 'center' }}>
        <div style={{ ...display(s.ar, 24, 400) }}>{title}</div>
        <div ref={s.target('cf-body')} style={{ fontSize: 13, color: C.ink2, margin: '10px 0 20px', lineHeight: 1.5 }}>{body}</div>
      </div>
      <div style={{ display: 'flex', gap: 8 }}>
        <DlgBtn tid={cancelTid}>{cancel}</DlgBtn>
        <DlgBtn primary tid={confirmTid} pressed={pressed}>{confirm}</DlgBtn>
      </div>
    </Modal>
  );
}

/** Full-width dialog button (48px). */
export function DlgBtn({ primary, disabled, children, tid, pressed, style }) {
  const s = useStage();
  const bg = disabled ? C.muted : primary ? C.ink : C.elevated;
  return (
    <span
      ref={tid ? s.target(tid) : undefined}
      style={{
        flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', height: 48, minHeight: 48, padding: '0 10px', borderRadius: 2,
        border: `1px solid ${disabled ? C.muted : primary ? C.ink : C.strong}`, background: bg, color: primary || disabled ? C.base : C.ink,
        ...caps(s.ar), letterSpacing: s.ar ? 0 : '0.1em', whiteSpace: 'nowrap', transform: pressed ? 'scale(0.97)' : undefined, ...style,
      }}
    >
      {children}
    </span>
  );
}

/** Small round “1 / 2 / 3” chip used for counts (white circle). */
export function CountChip({ n }) {
  return (
    <span style={{ display: 'inline-grid', placeItems: 'center', width: 22, height: 22, borderRadius: '50%', background: C.elevated, border: `1px solid ${C.border}`, fontSize: 11, fontWeight: 600, fontFamily: F.ui }}>{n}</span>
  );
}

// ---- fake QR: deterministic squares that look like a QR code but encode nothing ----
function rng(seed) {
  let h = 2166136261;
  for (const ch of String(seed)) h = Math.imul(h ^ ch.charCodeAt(0), 16777619);
  return () => {
    h = Math.imul(h ^ (h >>> 15), 2246822507);
    h = Math.imul(h ^ (h >>> 13), 3266489909);
    h ^= h >>> 16;
    return (h >>> 0) / 4294967296;
  };
}
const QR_N = 25;
const qrCache = new Map();
function qrCells(seed) {
  if (qrCache.has(seed)) return qrCache.get(seed);
  const r = rng(seed);
  const finder = (x, y) => {
    for (const [fx, fy] of [[0, 0], [QR_N - 7, 0], [0, QR_N - 7]]) {
      const dx = x - fx;
      const dy = y - fy;
      if (dx >= -1 && dx <= 7 && dy >= -1 && dy <= 7) {
        if (dx < 0 || dy < 0 || dx > 6 || dy > 6) return 0; // quiet ring
        const edge = dx === 0 || dy === 0 || dx === 6 || dy === 6;
        const core = dx >= 2 && dx <= 4 && dy >= 2 && dy <= 4;
        return edge || core ? 1 : 0;
      }
    }
    return -1;
  };
  const rows = [];
  for (let y = 0; y < QR_N; y++) {
    const row = [];
    for (let x = 0; x < QR_N; x++) {
      const f = finder(x, y);
      row.push(f >= 0 ? f : r() < 0.48 ? 1 : 0);
    }
    rows.push(row);
  }
  qrCache.set(seed, rows);
  return rows;
}

/** A QR-looking square pattern (NOT scannable). */
export function FakeQr({ size = 120, seed = 'ordera', pad = 0, style }) {
  const rows = qrCells(seed);
  const rects = [];
  rows.forEach((row, y) => {
    let x = 0;
    while (x < QR_N) {
      if (!row[x]) { x++; continue; }
      let w = 1;
      while (x + w < QR_N && row[x + w]) w++;
      rects.push(<rect key={`${x}-${y}`} x={x} y={y} width={w} height={1.02} />);
      x += w;
    }
  });
  return (
    <span style={{ display: 'inline-block', padding: pad, background: '#fff', lineHeight: 0, ...style }}>
      <svg width={size} height={size} viewBox={`0 0 ${QR_N} ${QR_N}`} shapeRendering="crispEdges" aria-hidden="true">
        <g fill="#0a0805">{rects}</g>
      </svg>
    </span>
  );
}

/** Page header row: Cormorant title + actions at the end (wraps under on phone when `stackPhone`). */
export function PageHead({ title, children, stackPhone }) {
  const s = useStage();
  const stack = s.phone && stackPhone;
  return (
    <div style={{ display: 'flex', flexDirection: stack ? 'column' : 'row', alignItems: stack ? 'stretch' : 'center', gap: s.phone ? 12 : 16, marginBottom: s.phone ? 18 : 22 }}>
      <h1 style={{ margin: 0, flex: 1, ...display(s.ar, s.phone ? 30 : 32) }}>{title}</h1>
      {children}
    </div>
  );
}
