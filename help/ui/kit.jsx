// Tiny re-creations of ORDERA UI pieces (day mode), measured from the live admin at 1366 px.
// Inline styles only: nothing here can leak into the host app.
import { Icon } from '../icons.jsx';
import { useStage } from './stage.jsx';
import { S } from './strings.js';

export const C = {
  base: '#f7f4ef', surface: '#fdfbf8', elevated: '#ffffff', overlay: 'rgba(10,8,5,0.55)',
  ink: '#0a0805', ink2: '#4a4540', muted: '#837a71',
  accent: '#8b1a1a', accentSoft: '#b52626', tint: 'rgba(139,26,26,0.08)', accentBorder: 'rgba(139,26,26,0.25)',
  border: 'rgba(10,8,5,0.12)', strong: 'rgba(10,8,5,0.24)',
  success: '#2d6a4f', successTint: 'rgba(45,106,79,0.1)', warning: '#b5701a', warningTint: 'rgba(181,112,26,0.14)',
};
export const F = {
  display: "'Cormorant Garamond', 'Times New Roman', serif",
  ui: "'Instrument Sans', system-ui, sans-serif",
  ar: "'Readex Pro', Tahoma, sans-serif",
};

/** Small caps-style uppercase label text (11px / 500 / +0.05em). In Arabic: Readex, no caps. */
export function caps(ar, size = 11) {
  return ar
    ? { fontFamily: F.ar, fontSize: size + 1, fontWeight: 500, letterSpacing: 0 }
    : { fontFamily: F.ui, fontSize: size, fontWeight: 500, letterSpacing: '0.05em', textTransform: 'uppercase' };
}
export function display(ar, size = 32, weight = 300) {
  return ar
    ? { fontFamily: F.ar, fontSize: Math.round(size * 0.78), fontWeight: 500, letterSpacing: 0, lineHeight: 1.3 }
    : { fontFamily: F.display, fontSize: size, fontWeight: weight, letterSpacing: '-0.03em', lineHeight: 1.15 };
}

/** Omani rial glyph (re-drawn from the live app's mask image). Sits AFTER the number. */
export function Rial({ size = 13, color = 'currentColor' }) {
  return (
    <svg width={size * 1.44} height={size * 0.72} viewBox="0 0 60 30" fill={color} aria-label="OMR" role="img" style={{ display: 'inline-block', verticalAlign: 'baseline', marginInlineStart: 4 }}>
      <path d="M21 18C20 13 20 8 22.5 5 25 2 28 1 30.5 1 35 1 39 4 39 8c0 3-1 5-2 7-1-3-4-5-8-5-3 0-5 1-5 3 0 2 1 4 1.5 5z" />
      <path d="M7 18h51l-1 4H6zM3 25h53l-2 4H1zM22 22h10l4 3H26z" />
    </svg>
  );
}

/** Money: Latin digits, 3 decimals, rial glyph after. */
export function Money({ v, size = 13, weight = 600, color }) {
  const n = typeof v === 'number' ? v.toFixed(3) : v;
  return (
    <span dir="ltr" style={{ fontFamily: F.ui, fontSize: size, fontWeight: weight, color, whiteSpace: 'nowrap', unicodeBidi: 'isolate' }}>
      {n}
      <Rial size={size} />
    </span>
  );
}

export function Btn({ kind = 'outline', active, children, tid, style, pressed, size = 'md', full }) {
  const s = useStage();
  const h = size === 'lg' ? 48 : size === 'sm' ? 28 : 36;
  const base = {
    display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 6,
    height: h, padding: `0 ${size === 'sm' ? 10 : 14}px`, borderRadius: 2, whiteSpace: 'nowrap',
    borderWidth: 1, borderStyle: 'solid', borderColor: C.strong, background: 'transparent', color: C.ink2, ...caps(s.ar),
    width: full ? '100%' : undefined, transform: pressed ? 'scale(0.97)' : undefined,
  };
  const kinds = {
    outline: {},
    tab: active ? { color: C.accentSoft, background: C.tint, borderColor: C.accentBorder } : {},
    pill: { borderRadius: 8, ...(active ? { color: C.accentSoft, background: C.tint, borderColor: C.accentBorder } : {}) },
    primary: { background: C.ink, borderColor: C.ink, color: C.base, letterSpacing: s.ar ? 0 : '0.12em' },
    disabled: { background: C.muted, borderColor: C.muted, color: C.base },
    accent: { color: C.accentSoft, borderColor: C.strong },
    danger: { color: C.accent, borderColor: C.accent },
    ghost: { borderColor: 'transparent', color: C.muted },
    link: { borderColor: 'transparent', color: C.accentSoft, padding: 0, height: 'auto' },
  };
  return (
    <span ref={tid ? s.target(tid) : undefined} style={{ ...base, ...kinds[kind], ...style }}>
      {children}
    </span>
  );
}

export function Tag({ tone = 'muted', children }) {
  const s = useStage();
  const tones = {
    amber: { color: C.warning, background: C.warningTint },
    green: { color: C.success, background: C.successTint },
    red: { color: C.accent, background: C.tint },
    muted: { color: C.muted, background: 'rgba(10,8,5,0.06)' },
  };
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', height: 22, padding: '0 8px', borderRadius: 2, ...caps(s.ar, 10), fontWeight: 600, letterSpacing: s.ar ? 0 : '0.12em', ...tones[tone] }}>
      {children}
    </span>
  );
}

export function Label({ children, style }) {
  const s = useStage();
  return <div style={{ ...caps(s.ar), color: C.muted, marginBottom: 6, ...style }}>{children}</div>;
}

/** Underlined text input (ORDERA style). `focus` draws the crimson focus line and caret. */
export function Field({ label, value, placeholder, help, tid, focus, icon, style, dirLtr }) {
  const s = useStage();
  const blink = focus && Math.floor(s.frame / 15) % 2 === 0;
  return (
    <div style={{ marginBottom: 16, ...style }}>
      {label && <Label>{label}</Label>}
      <div
        ref={tid ? s.target(tid) : undefined}
        style={{
          display: 'flex', alignItems: 'center', height: 40, padding: '0 6px',
          borderBottom: `1px solid ${focus ? C.accentSoft : C.strong}`, boxShadow: focus ? `0 1px 0 ${C.accentSoft}` : 'none',
          fontSize: 15, color: value ? C.ink : C.muted,
        }}
      >
        <span dir={dirLtr ? 'ltr' : undefined} style={{ flex: 1, whiteSpace: 'nowrap', overflow: 'hidden' }}>
          {value || placeholder}
          {focus && <span style={{ display: 'inline-block', width: 1.5, height: 18, marginInlineStart: 1, verticalAlign: 'middle', background: blink ? C.ink : 'transparent' }} />}
        </span>
        {icon && <Icon name={icon} size={16} style={{ color: C.muted }} />}
      </div>
      {help && <div style={{ fontFamily: s.ar ? F.ar : F.ui, fontSize: 11, fontWeight: 500, color: C.muted, marginTop: 6, lineHeight: 1.5 }}>{help}</div>}
    </div>
  );
}

/** Boxed select (ORDERA style). With `open`, shows the option list underneath. */
export function Select({ label, value, tid, open = 0, options = [], chosen, optionTid, style, width }) {
  const s = useStage();
  return (
    <div style={{ marginBottom: 16, position: 'relative', width, ...style }}>
      {label && <Label>{label}</Label>}
      <div
        ref={tid ? s.target(tid) : undefined}
        style={{
          display: 'flex', alignItems: 'center', height: 34, padding: '0 12px', gap: 8, background: C.elevated,
          border: `1px solid ${open > 0.5 ? C.accentSoft : C.strong}`, borderRadius: 2, ...caps(s.ar), color: C.ink,
        }}
      >
        <span style={{ flex: 1, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{value}</span>
        <Icon name="chevron" size={12} style={{ color: C.muted }} />
      </div>
      {open > 0 && (
        <div
          style={{
            position: 'absolute', zIndex: 20, insetInline: 0, top: '100%', marginTop: 2, background: C.elevated,
            border: `1px solid ${C.strong}`, borderRadius: 2, boxShadow: '0 10px 24px -12px rgba(10,8,5,.35)',
            opacity: open, transform: `translateY(${(1 - open) * -6}px)`,
          }}
        >
          {options.map((o, i) => (
            <div
              key={i}
              ref={optionTid ? s.target(`${optionTid}-${i}`) : undefined}
              style={{ padding: '10px 12px', ...caps(s.ar), color: i === chosen ? C.accentSoft : C.ink, background: i === chosen ? C.tint : 'transparent' }}
            >
              {o}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export function Checkbox({ checked, label, tid, boxed }) {
  const s = useStage();
  const inner = (
    <span ref={tid ? s.target(tid) : undefined} style={{ display: 'inline-flex', alignItems: 'center', gap: 10, fontSize: 13 }}>
      <span style={{ width: 16, height: 16, borderRadius: 3, border: `1.5px solid ${checked ? C.ink : C.strong}`, background: checked ? C.ink : C.elevated, display: 'grid', placeItems: 'center' }}>
        {checked && (
          <svg width="10" height="10" viewBox="0 0 10 10" fill="none" stroke="#fff" strokeWidth="1.8"><path d="M1.5 5.2l2.2 2.2L8.5 2.6" /></svg>
        )}
      </span>
      {label}
    </span>
  );
  if (!boxed) return inner;
  return <div style={{ padding: '16px 16px', border: `1px solid ${C.border}`, borderRadius: 2, marginBottom: 16 }}>{inner}</div>;
}

/** Simple ORDERA table: hairline box, 11px uppercase muted headers. cols: [{h, w, align}] */
export function Table({ cols, rows, rowH = 52, highlight = -1, style }) {
  const s = useStage();
  return (
    <div style={{ background: C.surface, border: `1px solid ${C.border}`, borderRadius: 4, overflow: 'hidden', ...style }}>
      <div style={{ display: 'flex', height: 38, alignItems: 'center', padding: '0 12px', borderBottom: `1px solid ${C.border}` }}>
        {cols.map((c, i) => (
          <div key={i} style={{ flex: c.w ? `0 0 ${c.w}px` : 1, ...caps(s.ar), color: C.muted, textAlign: c.align || 'start', padding: '0 6px' }}>{c.h}</div>
        ))}
      </div>
      {rows.map((r, ri) => (
        <div
          key={ri}
          ref={r.tid ? s.target(r.tid) : undefined}
          style={{ display: 'flex', minHeight: rowH, alignItems: 'center', padding: '0 12px', borderBottom: ri < rows.length - 1 ? `1px solid ${C.border}` : 'none', background: ri === highlight ? C.tint : 'transparent', opacity: r.opacity ?? 1 }}
        >
          {r.cells.map((cell, ci) => (
            <div key={ci} style={{ flex: cols[ci].w ? `0 0 ${cols[ci].w}px` : 1, fontSize: 13, textAlign: cols[ci].align || 'start', padding: '0 6px', minWidth: 0 }}>{cell}</div>
          ))}
        </div>
      ))}
    </div>
  );
}

/**
 * Side drawer (desktop: 520px from the inline end) / full sheet (phone: slides up).
 * `open` is a 0→1 progress value.
 */
export function Drawer({ open, title, sub, children, footer, closeTid }) {
  const s = useStage();
  if (open <= 0) return null;
  const phone = s.phone;
  const shift = (1 - open) * 100;
  const dir = s.ar ? -1 : 1;
  return (
    <div style={{ position: 'absolute', inset: 0, zIndex: 30 }}>
      <div style={{ position: 'absolute', inset: 0, background: C.overlay, opacity: open * 0.6 }} />
      <div
        style={{
          position: 'absolute', top: phone ? 40 : 0, bottom: 0, insetInlineEnd: 0, width: phone ? '100%' : 520,
          background: C.elevated, display: 'flex', flexDirection: 'column',
          borderRadius: phone ? '14px 14px 0 0' : 0,
          transform: phone ? `translateY(${shift}%)` : `translateX(${shift * dir}%)`,
          boxShadow: '0 0 40px -10px rgba(10,8,5,.35)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'flex-start', padding: '22px 24px 14px', borderBottom: `1px solid ${C.border}` }}>
          <div style={{ flex: 1 }}>
            <div style={{ ...display(s.ar, 24) }}>{title}</div>
            {sub && <div style={{ ...caps(s.ar), color: C.muted, marginTop: 4 }}>{sub}</div>}
          </div>
          <span ref={closeTid ? s.target(closeTid) : undefined} style={{ ...caps(s.ar), color: C.muted, paddingTop: 14 }}>{s.tx(S.close)}</span>
        </div>
        <div style={{ flex: 1, overflow: 'hidden', padding: '20px 24px' }}>{children}</div>
        {footer && <div style={{ padding: '18px 24px 22px', borderTop: `1px solid ${C.border}` }}>{footer}</div>}
      </div>
    </div>
  );
}

/** Small confirmation toast at the bottom. `show` is 0→1. */
export function Toast({ show, children, tone = 'success' }) {
  const s = useStage();
  if (show <= 0) return null;
  return (
    <div style={{ position: 'absolute', zIndex: 60, left: 0, right: 0, bottom: s.phone ? 28 : 28, display: 'flex', justifyContent: 'center', pointerEvents: 'none' }}>
      <div
        style={{
          display: 'flex', alignItems: 'center', gap: 10, padding: '12px 18px', borderRadius: 4, background: C.ink, color: C.base,
          fontSize: 13, opacity: show, transform: `translateY(${(1 - show) * 16}px)`, maxWidth: '86%',
        }}
      >
        <span style={{ width: 8, height: 8, borderRadius: '50%', background: tone === 'success' ? '#5fae8a' : C.accentSoft }} />
        {children}
      </div>
    </div>
  );
}

/** Row of page tabs (pill buttons that wrap). */
export function PageTabs({ tabs, active, prefix = 'tab' }) {
  const s = useStage();
  return (
    <div style={{ display: 'flex', flexWrap: s.phone ? 'nowrap' : 'wrap', gap: 7, overflow: 'hidden', marginBottom: 20 }}>
      {tabs.map((t) => (
        <Btn key={t.id} kind="tab" active={t.id === active} tid={`${prefix}-${t.id}`}>
          {s.tx(t.label)}
        </Btn>
      ))}
    </div>
  );
}

export function Hairline({ style }) {
  return <div style={{ height: 1, background: C.border, ...style }} />;
}
