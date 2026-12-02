// Re-created Settings screens (/settings, Saffron Table UAT demo data). Shared by the settings topics.
// Contact values, printer addresses and keys are FAKE on purpose (privacy).
import { AdminShell } from '../../../ui/AdminShell.jsx';
import { Btn, C, F, Field, Rial, Tag, caps, display } from '../../../ui/kit.jsx';
import { useStage } from '../../../ui/stage.jsx';
import { Icon } from '../../../icons.jsx';
import { S } from '../../../ui/strings.js';
import { L } from './labels.js';

// ---------------------------------------------------------------- icons (settings only)
const IC = {
  shop: 'M4 11v9h16v-9M3 7.5L4.5 4h15L21 7.5V9a2.5 2.5 0 0 1-4.5 1.5 2.5 2.5 0 0 1-4.5 0 2.5 2.5 0 0 1-4.5 0A2.5 2.5 0 0 1 3 9zM10 20v-5h4v5',
  receipt: 'M6 3h12v18l-3-2-3 2-3-2-3 2zM9 8h6M9 12h6',
  qr: 'M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h2v2h-2zM18 18h2v2h-2zM18 14h2M14 18h2',
  chef: 'M7 14a4 4 0 0 1-.6-7.9A5 5 0 0 1 12 3a5 5 0 0 1 5.6 3.1A4 4 0 0 1 17 14v6H7zM7 17h10',
  printer: 'M7 9V3h10v6M7 17H4v-8h16v8h-3M7 14h10v7H7z',
  box: 'M3 8l9-5 9 5-9 5zM3 8v8l9 5 9-5V8M12 13v8',
  lock: 'M6 11h12v10H6zM8.5 11V8a3.5 3.5 0 0 1 7 0v3',
  whatsapp: 'M4 20l1.3-3.9A8 8 0 1 1 8.2 18.8zM9.2 8.2c-.2 3.3 3.1 6.7 6.5 6.6l.8-1.6-2-1-1 .9c-1-.4-2.2-1.6-2.6-2.6l.9-1-1-2z',
  monitor: 'M3 4h18v12H3zM8 20h8M12 16v4',
  screenPrinter: 'M3 4h11v8H3zM6 15h5M13 12h8v5h-8zM15 12V9.5h4V12M15 17v3h4v-3',
  people: 'M9 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM3 20a6 6 0 0 1 12 0M16 5.5a3 3 0 0 1 0 5.5M18 20a6 6 0 0 0-3-5',
  doc: 'M6 3h9l4 4v14H6zM14 3v5h5M9 13h7M9 17h5',
};
export function SIcon({ name, size = 16, style }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ flex: 'none', ...style }}>
      <path d={IC[name]} />
    </svg>
  );
}

export const SET_TABS = [
  { id: 'restaurant', icon: 'shop', label: L.tabRestaurant, desc: L.descRestaurant },
  { id: 'billing', icon: 'receipt', label: L.tabBilling, desc: L.descBilling },
  { id: 'ordering', icon: 'qr', label: L.tabOrdering, desc: L.descOrdering },
  { id: 'kitchen', icon: 'chef', label: L.tabKitchen, desc: L.descKitchen },
  { id: 'printing', icon: 'printer', label: L.tabPrinting, desc: L.descPrinting },
  { id: 'inventory', icon: 'box', label: L.tabInventory, desc: L.descInventory },
  { id: 'security', icon: 'lock', label: L.tabSecurity, desc: L.descSecurity },
  { id: 'whatsapp', icon: 'whatsapp', label: L.tabWhatsapp, desc: L.descWhatsapp },
];

/** Small text helpers. */
export function useTxt() {
  const s = useStage();
  return {
    hint: { fontSize: s.ar ? 12 : 11, color: C.muted, lineHeight: 1.55 },
    body: { fontSize: s.ar ? 13 : 13, color: C.ink, lineHeight: 1.4 },
  };
}
const fill = (tpl, vars) => Object.entries(vars).reduce((t, [k, v]) => t.replace(`{${k}}`, v), tpl);

// ---------------------------------------------------------------- page frame
// Fixed heights for the title block so the sticky tab list / strip offsets are exact.
const D_TOP = 36 + 40 + 6 + 20 + 36; // desktop: where the tab list starts (inside main)
const P_TOP = 20 + 36 + 6 + 40 + 16; // phone: where the tab strip starts (inside the scroll area)

/** Estimated chip widths of the phone strip (for scrolling the strip to a tab). */
function chipW(label) {
  return 12 + 16 + 8 + label.length * 7.3 + 12 + 2;
}

/**
 * Settings page: title, tab list (desktop, sticky) / tab strip (phone, sticky), tab title + content.
 * tab: active tab id · scroll: page scroll px · dirty: tab id with the red "unsaved" dot ·
 * strip: tab id the phone strip is scrolled to (default: active) · stripShift: 0→1 progress to it.
 */
export function SettingsPage({ tab, scroll = 0, dirty, strip, stripShift = 1, children }) {
  const s = useStage();
  const t = SET_TABS.find((x) => x.id === tab);
  const head = (
    <>
      <h1 style={{ margin: 0, height: s.phone ? 36 : 40, ...display(s.ar, s.phone ? 30 : 32), whiteSpace: 'nowrap' }}>{s.tx(L.settings)}</h1>
      <div style={{ height: s.phone ? 40 : 20, marginTop: 6, fontSize: 13, color: C.ink2, lineHeight: 1.5, overflow: 'hidden' }}>{s.tx(L.pageSub)}</div>
    </>
  );
  const tabHead = (
    <div style={{ marginBottom: 20 }}>
      <h2 style={{ margin: 0, ...display(s.ar, s.phone ? 26 : 24, 400) }}>{s.tx(t.label)}</h2>
      <div style={{ fontSize: s.ar ? 12 : 11, color: C.muted, marginTop: 6, lineHeight: 1.5 }}>{s.tx(t.desc)}</div>
    </div>
  );
  if (s.phone) {
    // strip offset
    const target = SET_TABS.findIndex((x) => x.id === (strip || tab));
    const widths = SET_TABS.map((x) => chipW(s.tx(x.label)) + 4);
    const total = widths.reduce((a, b) => a + b, 0);
    const before = widths.slice(0, target).reduce((a, b) => a + b, 0);
    const max = Math.max(0, total - (390 - 32));
    const shift = Math.min(max, Math.max(0, before - 60)) * stripShift;
    const stick = Math.max(0, scroll - P_TOP);
    return (
      <AdminShell active="settings" scroll={scroll}>
        {head}
        <div style={{ position: 'relative', zIndex: 6, marginTop: 16, margin: '16px -16px 0', padding: '8px 16px 10px', background: C.base, borderBottom: `1px solid ${C.border}`, transform: `translateY(${stick}px)`, overflow: 'hidden' }}>
          <div style={{ display: 'flex', gap: 4, transform: `translateX(${(s.ar ? 1 : -1) * shift}px)` }}>
            {SET_TABS.map((x) => {
              const on = x.id === tab;
              return (
                <span
                  key={x.id}
                  ref={s.target(`tab-${x.id}`)}
                  style={{
                    flex: 'none', display: 'inline-flex', alignItems: 'center', gap: 8, height: 38, padding: '0 12px', borderRadius: 4, whiteSpace: 'nowrap',
                    fontSize: 14, color: on ? C.ink : C.ink2, background: on ? C.tint : 'transparent', border: `1px solid ${on ? C.accentBorder : 'transparent'}`,
                  }}
                >
                  <SIcon name={x.icon} size={16} style={{ color: on ? C.accentSoft : C.muted }} />
                  {s.tx(x.label)}
                  {dirty === x.id && <span style={{ width: 6, height: 6, borderRadius: '50%', background: C.accentSoft }} />}
                </span>
              );
            })}
          </div>
        </div>
        <div style={{ marginTop: 22 }}>
          {tabHead}
          {children}
        </div>
      </AdminShell>
    );
  }
  return (
    <AdminShell active="settings" scroll={scroll}>
      {head}
      <div style={{ display: 'flex', gap: 28, marginTop: 36, alignItems: 'flex-start' }}>
        <div style={{ width: 220, flex: 'none', display: 'flex', flexDirection: 'column', gap: 0, transform: `translateY(${Math.max(0, scroll - (D_TOP - 24))}px)` }}>
          {SET_TABS.map((x) => {
            const on = x.id === tab;
            return (
              <span
                key={x.id}
                ref={s.target(`tab-${x.id}`)}
                style={{
                  display: 'flex', alignItems: 'center', gap: 12, height: 43, padding: '0 14px', borderRadius: 4, fontSize: 13,
                  color: on ? C.ink : C.ink2, background: on ? C.tint : 'transparent', border: `1px solid ${on ? C.accentBorder : 'transparent'}`,
                }}
              >
                <SIcon name={x.icon} size={16} style={{ color: on ? C.accentSoft : C.muted }} />
                <span style={{ flex: 1 }}>{s.tx(x.label)}</span>
                {dirty === x.id && <span style={{ width: 6, height: 6, borderRadius: '50%', background: C.accentSoft }} />}
              </span>
            );
          })}
        </div>
        <div style={{ flex: 1, minWidth: 0 }}>
          {tabHead}
          {children}
        </div>
      </div>
    </AdminShell>
  );
}

/** Floating "Unsaved changes" bar (tabs 1–6). show: 0→1. */
export function SaveBar({ n, show = 0, saving, pressed }) {
  const s = useStage();
  if (show <= 0) return null;
  const ph = s.phone;
  return (
    <div style={{ position: 'absolute', zIndex: 40, bottom: ph ? 16 : 24, insetInlineStart: ph ? 10 : 240, insetInlineEnd: ph ? 10 : 0, display: 'flex', justifyContent: 'center', pointerEvents: 'none' }}>
      <div
        style={{
          width: '100%', maxWidth: 720, margin: ph ? 0 : '0 40px', display: 'flex', alignItems: 'center', gap: ph ? 8 : 12,
          padding: ph ? '10px 10px 10px 14px' : '12px 14px 12px 20px', background: C.elevated, borderRadius: 8, border: `1px solid ${C.border}`,
          boxShadow: '0 14px 34px -14px rgba(10,8,5,.4)', opacity: show, transform: `translateY(${(1 - show) * 40}px)`,
        }}
      >
        <span style={{ width: 8, height: 8, borderRadius: '50%', background: C.accentSoft, flex: 'none' }} />
        <span style={{ flex: 1, fontSize: ph ? 12 : 13, color: C.ink, whiteSpace: 'nowrap' }}>{fill(s.tx(L.unsaved), { n })}</span>
        <Btn kind="outline" size={ph ? 'md' : 'lg'} style={ph ? { padding: '0 10px' } : undefined}>{s.tx(L.discard)}</Btn>
        <Btn kind="primary" size={ph ? 'md' : 'lg'} tid="save-changes" pressed={pressed} style={ph ? { padding: '0 10px' } : { padding: '0 18px' }}>
          {s.tx(saving ? L.saving : L.saveChanges)}
        </Btn>
      </div>
    </div>
  );
}

/** Tap "Save changes" at (step, f): pressed → "Saving…" → bar slides away. */
export function saveFlow(s, step, f = 16) {
  return { pressed: s.after(step, f) && !s.after(step, f + 6), saving: s.after(step, f + 2), gone: s.prog(step, f + 24, 12) };
}

// ---------------------------------------------------------------- controls
/** ORDERA switch, 44×26. on: boolean or 0→1 progress. */
export function Switch({ on = 0, tid }) {
  const s = useStage();
  const p = typeof on === 'number' ? on : on ? 1 : 0;
  const lit = p > 0.5;
  return (
    <span
      ref={tid ? s.target(tid) : undefined}
      style={{ position: 'relative', display: 'inline-block', flex: 'none', width: 44, height: 26, borderRadius: 13, boxSizing: 'border-box', background: lit ? C.accent : C.elevated, border: `1px solid ${lit ? C.accent : C.strong}` }}
    >
      <span style={{ position: 'absolute', top: 3, insetInlineStart: 3 + p * 18, width: 18, height: 18, borderRadius: '50%', background: lit ? C.elevated : '#3a3633' }} />
    </span>
  );
}

/** Small square checkbox as the browser draws it (blue) or ORDERA crimson. */
export function NCheck({ checked, tid, tone = 'blue', label, labelStyle }) {
  const s = useStage();
  const col = tone === 'blue' ? '#2f6fde' : C.accent;
  return (
    <span ref={tid ? s.target(tid) : undefined} style={{ display: 'inline-flex', alignItems: 'center', gap: 8, flex: 'none' }}>
      <span style={{ width: 14, height: 14, borderRadius: 3, boxSizing: 'border-box', border: `1.5px solid ${checked ? col : 'rgba(10,8,5,.45)'}`, background: checked ? col : C.elevated, display: 'grid', placeItems: 'center' }}>
        {checked && <svg width="10" height="10" viewBox="0 0 10 10" fill="none" stroke="#fff" strokeWidth="1.8"><path d="M1.5 5.2l2.2 2.2L8.5 2.6" /></svg>}
      </span>
      {label && <span style={labelStyle}>{label}</span>}
    </span>
  );
}

function Radio({ on }) {
  return (
    <span style={{ width: 14, height: 14, borderRadius: '50%', boxSizing: 'border-box', border: `1.5px solid ${on ? C.accent : 'rgba(10,8,5,.35)'}`, display: 'grid', placeItems: 'center', flex: 'none' }}>
      {on && <span style={{ width: 6, height: 6, borderRadius: '50%', background: C.accent }} />}
    </span>
  );
}

/** Radio "choice card": icon, radio, bold title, grey caption. */
export function ChoiceCard({ icon, title, cap, sel, tid, minH = 102 }) {
  const s = useStage();
  return (
    <div
      ref={tid ? s.target(tid) : undefined}
      style={{ flex: 1, minWidth: 0, minHeight: s.phone ? 0 : minH, padding: s.phone ? '12px 14px' : '14px 14px', borderRadius: 6, boxSizing: 'border-box', border: `1px solid ${sel ? C.accent : C.strong}`, background: sel ? C.tint : 'transparent' }}
    >
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', color: sel ? C.accentSoft : C.ink2 }}>
        <SIcon name={icon} size={16} />
        <Radio on={sel} />
      </div>
      <div style={{ fontSize: 13, fontWeight: 600, marginTop: s.phone ? 8 : 16 }}>{title}</div>
      <div style={{ fontSize: s.ar ? 12 : 11, color: C.muted, marginTop: 4, lineHeight: 1.45 }}>{cap}</div>
    </div>
  );
}

/** Pill track with segments (selected = pink). value: index. */
export function Segmented({ options, value, tid, small }) {
  const s = useStage();
  return (
    <span style={{ display: 'inline-flex', flex: 'none', gap: 2, padding: 3, borderRadius: 999, background: 'rgba(10,8,5,0.05)', border: `1px solid ${C.border}` }}>
      {options.map((o, i) => (
        <span
          key={i}
          ref={tid ? s.target(`${tid}-${i}`) : undefined}
          style={{
            display: 'inline-flex', alignItems: 'center', height: small ? 26 : 30, padding: s.phone ? '0 9px' : '0 12px', borderRadius: 999, whiteSpace: 'nowrap',
            fontSize: s.phone ? 12 : 12.5, color: i === value ? C.ink : C.ink2, background: i === value ? 'rgba(139,26,26,0.12)' : 'transparent',
            border: `1px solid ${i === value ? C.accentBorder : 'transparent'}`,
          }}
        >
          {o}
        </span>
      ))}
    </span>
  );
}

/** Underlined number/text box used beside rows (rates, fees, minutes). */
export function NumBox({ value, on = true, focus, tid, width = 48, align = 'center', bold = true, placeholder }) {
  const s = useStage();
  const blink = focus && Math.floor(s.frame / 15) % 2 === 0;
  return (
    <span
      ref={tid ? s.target(tid) : undefined}
      dir="ltr"
      style={{
        display: 'inline-flex', alignItems: 'center', justifyContent: align === 'center' ? 'center' : 'flex-start', width, height: 36, flex: 'none',
        borderBottom: `1px solid ${focus ? C.accentSoft : C.strong}`, boxShadow: focus ? `0 1px 0 ${C.accentSoft}` : 'none',
        fontFamily: F.ui, fontSize: 14, fontWeight: on && bold && value ? 600 : 400, color: value ? (on ? C.ink : C.muted) : C.muted,
      }}
    >
      {value || placeholder}
      {focus && <span style={{ display: 'inline-block', width: 1.5, height: 16, marginInlineStart: 1, background: blink ? C.ink : 'transparent' }} />}
    </span>
  );
}

/** Select: underlined (default) or boxed; with `open` shows the option list. capsText → small caps + ✓. */
export function LineSelect({ label, value, tid, open = 0, options = [], chosen = -1, optionTid, boxed, capsText, width, style, labelEl }) {
  const s = useStage();
  const txt = capsText ? { ...caps(s.ar), color: C.ink } : { fontSize: 14, color: C.ink };
  return (
    <div style={{ position: 'relative', width, marginBottom: 16, ...style }}>
      {(label || labelEl) && <div style={{ ...caps(s.ar), color: C.ink, marginBottom: 6 }}>{labelEl || label}</div>}
      <div
        ref={tid ? s.target(tid) : undefined}
        style={{
          display: 'flex', alignItems: 'center', gap: 8, height: boxed ? 34 : 40, padding: boxed ? '0 10px' : '0 4px', ...txt,
          background: boxed ? C.elevated : 'transparent', borderRadius: boxed ? 2 : 0,
          ...(boxed
            ? { borderWidth: 1, borderStyle: 'solid', borderColor: open > 0.5 ? C.accentSoft : C.strong }
            : { borderBottomWidth: 1, borderBottomStyle: 'solid', borderBottomColor: open > 0.5 ? C.accentSoft : C.strong }),
        }}
      >
        <span style={{ flex: 1, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{value}</span>
        <Icon name="chevron" size={12} style={{ color: C.muted, transform: open > 0.5 ? 'rotate(180deg)' : undefined }} />
      </div>
      {open > 0 && (
        <div style={{ position: 'absolute', zIndex: 25, insetInline: 0, top: '100%', marginTop: 2, background: C.elevated, border: `1px solid ${C.strong}`, borderRadius: 2, boxShadow: '0 12px 28px -12px rgba(10,8,5,.4)', opacity: open, transform: `translateY(${(1 - open) * -6}px)` }}>
          {options.map((o, i) => (
            <div key={i} ref={optionTid ? s.target(`${optionTid}-${i}`) : undefined} style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '9px 10px', ...txt, color: i === chosen ? C.accentSoft : C.ink, background: i === chosen ? C.tint : 'transparent' }}>
              <span style={{ flex: 1, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{o}</span>
              {capsText && i === chosen && <span>✓</span>}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

/** Section card. */
export function Card({ title, help, children, tid, style, right }) {
  const s = useStage();
  const { hint } = useTxt();
  return (
    <div ref={tid ? s.target(tid) : undefined} data-tid={tid} style={{ background: C.surface, borderRadius: 4, padding: s.phone ? 18 : 24, marginBottom: s.phone ? 16 : 20, boxShadow: '0 0 0 1px rgba(10,8,5,0.07), 0 1px 3px rgba(10,8,5,0.04)', ...style }}>
      {(title || right) && (
        <div style={{ display: 'flex', alignItems: 'flex-start', gap: 12 }}>
          <div style={{ flex: 1, ...display(s.ar, 20, 400) }}>{title}</div>
          {right}
        </div>
      )}
      {help && <div style={{ ...hint, marginTop: 6 }}>{help}</div>}
      {children}
    </div>
  );
}

/** Row: label + help on the start side, control on the end side, hairline above. */
export function Row({ title, help, children, tid, stack, first, style }) {
  const s = useStage();
  const { hint } = useTxt();
  const col = stack && s.phone;
  return (
    <div ref={tid ? s.target(tid) : undefined} data-tid={tid} style={{ display: 'flex', flexDirection: col ? 'column' : 'row', alignItems: col ? 'flex-start' : 'center', gap: col ? 10 : 16, padding: '14px 0', borderTop: first === false ? 'none' : `1px solid ${C.border}`, ...style }}>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontSize: 13, color: C.ink }}>{title}</div>
        {help && <div style={{ ...hint, marginTop: 3 }}>{help}</div>}
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, flex: 'none' }}>{children}</div>
    </div>
  );
}

/** Pink note box with a red bar on the start side. */
export function Note({ children, tid, tone = 'red', style }) {
  const s = useStage();
  return (
    <div ref={tid ? s.target(tid) : undefined} data-tid={tid} style={{ marginTop: 14, padding: '10px 14px', borderInlineStart: `3px solid ${tone === 'amber' ? C.warning : C.accent}`, background: tone === 'amber' ? C.warningTint : C.tint, fontSize: s.ar ? 13 : 12.5, color: C.ink2, lineHeight: 1.6, borderRadius: 2, ...style }}>
      {children}
    </div>
  );
}

function TwoCol({ children, cols = 2, gap = 16, style }) {
  const s = useStage();
  return <div style={{ display: 'grid', gridTemplateColumns: s.phone ? '1fr' : `repeat(${cols}, minmax(0, 1fr))`, columnGap: gap, ...style }}>{children}</div>;
}

/** Field with the label in dark caps (as the settings forms show it). */
export function SField(props) {
  return <Field {...props} />;
}

// ---------------------------------------------------------------- Restaurant
function LogoMark({ variant }) {
  // Neutral stand-ins for a restaurant logo (never the real one).
  return variant ? (
    <svg width="40" height="40" viewBox="0 0 40 40" fill="none" stroke={C.accent} strokeWidth="1.4">
      <circle cx="20" cy="20" r="15" />
      <path d="M20 9c-5 5-5 17 0 22M20 9c5 5 5 17 0 22M9 20h22" />
    </svg>
  ) : (
    <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#24344f" strokeWidth="1.1">
      <path d="M12 4c-3 3-3 8 0 11 3-3 3-8 0-11zM12 15c-4-1-7-4-7-8 4 0 7 3 7 8zM12 15c4-1 7-4 7-8-4 0-7 3-7 8z" />
      <path d="M8 19h8" stroke={C.accent} />
    </svg>
  );
}

export function RestaurantTab({ st = {} }) {
  const s = useStage();
  const { hint } = useTxt();
  const logo = st.logo || 0;
  return (
    <>
      <Card title={s.tx(L.identity)} help={s.tx(L.identityHelp)}>
        <div style={{ display: 'flex', flexDirection: s.phone ? 'column' : 'row', gap: s.phone ? 14 : 12, alignItems: 'flex-start', marginTop: 18 }}>
          <div ref={s.target('logo-tile')} style={{ position: 'relative', width: 82, height: 82, flex: 'none', borderRadius: 6, border: `1px solid ${C.border}`, background: C.elevated, display: 'grid', placeItems: 'center' }}>
            <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 2, opacity: 1 - logo }}>
              <LogoMark />
              <span style={{ fontFamily: F.display, fontSize: 8, letterSpacing: '0.12em', color: C.ink2 }}>SAFFRON TABLE</span>
            </div>
            <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 2, opacity: logo, transform: `scale(${0.85 + 0.15 * logo})` }}>
              <LogoMark variant />
              <span style={{ fontFamily: F.display, fontSize: 8, letterSpacing: '0.12em', color: C.accent }}>SAFFRON TABLE</span>
            </div>
          </div>
          <div>
            <div style={{ fontSize: 13 }}>{s.tx(L.logo)}</div>
            <div style={{ ...hint, marginTop: 2 }}>{s.tx(L.logoHelp)}</div>
            <div style={{ display: 'flex', gap: 8, marginTop: 10 }}>
              <Btn size="lg" tid="change-logo" pressed={st.logoPressed} style={{ padding: '0 22px', color: C.ink }}>{s.tx(L.changeLogo)}</Btn>
              <Btn size="lg" style={{ padding: '0 22px', color: C.ink }}>{s.tx(L.remove)}</Btn>
            </div>
          </div>
        </div>
        <TwoCol style={{ marginTop: 20 }}>
          <Field label={s.tx(L.restName)} value="Saffron Table UAT" tid="rest-name" focus={st.focus === 'name'} style={{ marginBottom: s.phone ? 16 : 0 }} />
          <Field label={s.tx(L.nameAr)} value={<span dir="rtl" style={{ display: 'block', textAlign: 'right', fontFamily: F.ar }}>مائدة الزعفران التجريبية</span>} tid="rest-name-ar" focus={st.focus === 'nameAr'} style={{ marginBottom: 0 }} />
        </TwoCol>
      </Card>
      <Card title={s.tx(L.contact)} help={s.tx(L.contactHelp)} tid="card-contact">
        <TwoCol style={{ marginTop: 14 }}>
          <Field label={s.tx(L.email)} value={st.email ?? 'owner@example.com'} placeholder={s.tx(L.emailPh)} tid="f-email" focus={st.focus === 'email'} dirLtr />
          <Field label={s.tx(L.phone)} value={st.phone ?? '+968 9000 0000'} placeholder={s.tx(L.phonePh)} tid="f-phone" focus={st.focus === 'phone'} dirLtr />
        </TwoCol>
        <Field label={s.tx(L.location)} value={st.location ?? 'Al Mouj, Muscat, Oman'} placeholder={s.tx(L.locationPh)} tid="f-location" focus={st.focus === 'location'} style={{ marginBottom: 0 }} />
      </Card>
      <Card title={s.tx(L.registration)} help={s.tx(L.registrationHelp)} tid="card-registration">
        <TwoCol style={{ marginTop: 14 }}>
          <Field label={s.tx(L.cr)} value={st.cr} placeholder="1234567" tid="f-cr" focus={st.focus === 'cr'} dirLtr style={{ marginBottom: s.phone ? 16 : 0 }} />
          <Field label={s.tx(L.vat)} value={st.vat} placeholder="OM1100xxxxxx" tid="f-vat" focus={st.focus === 'vat'} dirLtr style={{ marginBottom: 0 }} />
        </TwoCol>
      </Card>
    </>
  );
}

// ---------------------------------------------------------------- Billing & tax
export const CHARGE_ROWS = [{ name: 'Service Charge', rate: '5%', calc: L.calcSubtotal, where: L.allBranches, active: false }];

/** Live bill preview numbers. */
function billMath(st) {
  const sub = 10;
  const svcRate = st.service > 0.5 ? parseFloat(st.serviceRate) || 0 : 0;
  const svc = (sub * svcRate) / 100;
  const taxRate = st.tax > 0.5 ? parseFloat(st.taxRate) || 0 : 0;
  const tax = ((sub + svc) * taxRate) / 100;
  return { sub, svcRate, svc, taxRate, tax, total: sub + svc + tax };
}

export function BillPreview({ st, tid }) {
  const s = useStage();
  const { hint } = useTxt();
  const m = billMath(st);
  const line = (label, v, bold) => (
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', padding: bold ? '10px 0 0' : '5px 0', fontSize: bold ? 14 : 12.5, fontWeight: bold ? 600 : 400, color: C.ink }}>
      <span>{label}</span>
      <span dir="ltr" style={{ fontFamily: F.ui, fontWeight: 600 }}>{v.toFixed(3)}</span>
    </div>
  );
  return (
    <div ref={tid ? s.target(tid) : undefined} data-tid={tid} style={{ width: s.phone ? 'auto' : 250, flex: 'none', alignSelf: 'flex-start', background: C.surface, borderTop: `2px solid ${C.accent}`, padding: '14px 18px 16px', boxShadow: st.hl ? `0 0 0 2px ${C.accentBorder}` : '0 0 0 1px rgba(10,8,5,0.07)', borderRadius: 2, marginBottom: s.phone ? 16 : 0 }}>
      <div style={{ ...caps(s.ar, 10), color: C.muted, display: 'flex', alignItems: 'center' }}>
        {s.tx(L.previewCap)}
        <Rial size={10} />
      </div>
      <div style={{ marginTop: 10 }}>
        {line(s.tx(L.subtotal), m.sub)}
        {m.svcRate > 0 && line(`${s.tx(L.service)} (${m.svcRate}%)`, m.svc)}
        {m.taxRate > 0 && line(`${s.tx(L.tax)} (${m.taxRate}%)`, m.tax)}
        <div style={{ height: 1, background: C.border, margin: '8px 0 0' }} />
        {line(s.tx(L.total), m.total, true)}
      </div>
      <div style={{ ...hint, marginTop: 12 }}>{s.tx(L.previewNote)}</div>
    </div>
  );
}

export function ChargeRow({ r, i }) {
  const s = useStage();
  return (
    <div ref={s.target(`charge-${i}`)} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '12px 0', borderBottom: `1px solid ${C.border}`, opacity: r.show ?? 1, transform: `translateY(${(1 - (r.show ?? 1)) * 8}px)` }}>
      <div style={{ flex: 1, minWidth: 0, opacity: r.active ? 1 : 0.5 }}>
        <div style={{ ...display(s.ar, 18, 400) }}>
          <span dir="auto">{r.name}</span> <span style={{ color: C.accentSoft }}>{r.rate}</span>
        </div>
        <div style={{ ...caps(s.ar, 10), color: C.muted, marginTop: 3 }}>{s.tx(r.calc)} · {s.tx(r.where)}</div>
      </div>
      <span style={{ display: 'inline-flex', alignItems: 'center', gap: s.phone ? 8 : 14, flex: 'none' }}>
        <NCheck checked={r.active} tid={`charge-active-${i}`} label={s.tx(L.active)} labelStyle={{ ...caps(s.ar, 10), color: C.muted }} />
        <span style={{ ...caps(s.ar, 10), color: C.muted }}>{s.tx(L.edit)}</span>
        <span style={{ ...caps(s.ar, 10), color: C.accentSoft }}>{s.tx(L.remove)}</span>
      </span>
    </div>
  );
}

/**
 * st = { tax, taxRate, taxFocus, service, serviceRate, serviceFocus, tips, fee, feeFocus, hl, labour: 'team'|'expense', charges: [...] }
 */
export function BillingTab({ st = {} }) {
  const s = useStage();
  const { hint } = useTxt();
  const b = { tax: 1, taxRate: '5', service: 0, serviceRate: '0', tips: 1, fee: '1.5', labour: 'team', ...st };
  const charges = b.charges || CHARGE_ROWS;
  return (
    <>
      <div style={{ display: 'flex', flexDirection: s.phone ? 'column' : 'row', gap: 16, alignItems: 'flex-start' }}>
        <Card title={s.tx(L.onEveryBill)} help={s.tx(L.onEveryBillHelp)} style={{ flex: 1, minWidth: 0, alignSelf: 'stretch' }}>
          <div style={{ marginTop: 14 }}>
            <Row title={s.tx(L.service)} help={s.tx(L.serviceHelp)} tid="row-service">
              <NumBox value={b.serviceRate} on={b.service > 0.5} focus={b.serviceFocus} tid="service-rate" />
              <span style={{ fontSize: 12, color: C.muted }}>%</span>
              <Switch on={b.service} tid="sw-service" />
            </Row>
            <Row title={s.tx(L.tax)} help={s.tx(L.taxHelp)} tid="row-tax">
              <NumBox value={b.taxRate} on={b.tax > 0.5} focus={b.taxFocus} tid="tax-rate" />
              <span style={{ fontSize: 12, color: C.muted }}>%</span>
              <Switch on={b.tax} tid="sw-tax" />
            </Row>
            <Row title={s.tx(L.tips)} help={s.tx(L.tipsHelp)}>
              <Switch on={b.tips} tid="sw-tips" />
            </Row>
            <Row title={s.tx(L.delivery)} help={s.tx(L.deliveryHelp)}>
              <NumBox value={b.fee} focus={b.feeFocus} tid="fee" width={64} align="start" />
              <Rial size={13} color={C.ink2} />
            </Row>
            <Row title={s.tx(L.currency)} help={s.tx(L.currencyHelp)} style={{ paddingBottom: 0 }}>
              <NumBox value="OMR" width={64} />
            </Row>
          </div>
        </Card>
        <BillPreview st={b} tid="preview" />
      </div>
      <Card title={s.tx(L.labourTitle)} help={s.tx(L.labourHelp)} tid="card-labour">
        <div style={{ display: 'flex', flexDirection: s.phone ? 'column' : 'row', gap: 10, marginTop: 14 }}>
          <ChoiceCard icon="people" title={s.tx(L.fromTeam)} cap={s.tx(L.fromTeamCap)} sel={b.labour === 'team'} tid="labour-team" minH={84} />
          <ChoiceCard icon="doc" title={s.tx(L.asExpense)} cap={s.tx(L.asExpenseCap)} sel={b.labour === 'expense'} tid="labour-expense" minH={84} />
        </div>
        <Note tid="labour-note">{s.tx(b.labour === 'expense' ? L.noteExpense : L.noteTeam)}</Note>
      </Card>
      <Card tid="card-charges">
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <span style={{ flex: 1, ...caps(s.ar), color: C.muted }} ref={s.target('charges-head')}>{s.tx(L.customCharges)}</span>
          <Btn size="lg" tid="add-charge" pressed={b.addPressed} style={{ color: C.ink }}>{s.tx(L.addCharge)}</Btn>
        </div>
        <div style={{ ...caps(s.ar, 10), color: C.muted, marginTop: 10, lineHeight: 1.6 }}>{s.tx(L.customHelp)}</div>
        <div style={{ marginTop: 6 }}>
          {charges.map((r, i) => <ChargeRow key={i} r={r} i={i} />)}
        </div>
      </Card>
      <Card>
        <div style={{ display: 'flex', flexDirection: s.phone ? 'column' : 'row', alignItems: s.phone ? 'flex-start' : 'center', gap: 14 }}>
          <div style={{ flex: 1 }}>
            <div style={{ ...display(s.ar, 20, 400) }}>{s.tx(L.packaging)}</div>
            <div style={{ ...hint, marginTop: 6 }}>{s.tx(L.packagingHelp)}</div>
          </div>
          <Btn size="lg" style={{ color: C.ink }}>{s.tx(L.openPackaging)}</Btn>
        </div>
      </Card>
    </>
  );
}

/** Centred dialog with a dark overlay. open: 0→1. */
export function Dialog({ open, title, children }) {
  const s = useStage();
  if (open <= 0) return null;
  return (
    <div style={{ position: 'absolute', inset: 0, zIndex: 45 }}>
      <div style={{ position: 'absolute', inset: 0, background: C.overlay, opacity: open * 0.75 }} />
      <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: s.phone ? 12 : 0 }}>
        <div style={{ width: s.phone ? '100%' : 460, boxSizing: 'border-box', background: C.elevated, padding: s.phone ? '20px 18px' : '22px 24px 24px', borderRadius: 4, boxShadow: '0 24px 60px -20px rgba(10,8,5,.5)', opacity: open, transform: `translateY(${(1 - open) * 40}px)` }}>
          <div style={{ ...display(s.ar, 24, 400), marginBottom: 18 }}>{title}</div>
          {children}
        </div>
      </div>
    </div>
  );
}

/** "New charge" dialog. st = { open, name, nameFocus, nameAr, nameArFocus, pct, pctFocus, calcOpen, calc, appliesOpen, applies, ready, pressed } */
export function ChargeDialog({ st }) {
  const s = useStage();
  const calcOpts = [s.tx(L.calcSubtotal), s.tx(L.calcSubSvc)];
  const brOpts = [s.tx(L.allBranches), 'Muscat Waterfront'];
  return (
    <Dialog open={st.open} title={s.tx(L.newCharge)}>
      <Field label={s.tx(L.name)} value={st.name} placeholder={s.tx(L.namePh)} focus={st.nameFocus} tid="ch-name" />
      <Field label={s.tx(L.chNameAr)} value={st.nameAr ? <span dir="rtl" style={{ fontFamily: F.ar }}>{st.nameAr}</span> : ''} focus={st.nameArFocus} tid="ch-name-ar" />
      <div style={{ display: 'flex', gap: 16, alignItems: 'flex-end' }}>
        <div style={{ flex: 1, position: 'relative' }}>
          <Field label={s.tx(L.percentage)} value={st.pct} focus={st.pctFocus} tid="ch-pct" dirLtr />
          <span style={{ position: 'absolute', insetInlineEnd: 6, bottom: 28, fontSize: 12, color: C.muted }}>%</span>
        </div>
        <LineSelect label={s.tx(L.calculatedOn)} value={calcOpts[st.calc || 0]} tid="ch-calc" open={st.calcOpen} options={calcOpts} chosen={st.calc || 0} optionTid="calc-opt" style={{ flex: 1 }} />
      </div>
      <LineSelect label={s.tx(L.appliesTo)} value={brOpts[st.applies || 0]} tid="ch-applies" open={st.appliesOpen} options={brOpts} chosen={st.applies || 0} optionTid="applies-opt" />
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', margin: '4px 0 16px', fontSize: 13 }}>
        <span>{s.tx(L.active)}</span>
        <NCheck checked tid="ch-active" />
      </div>
      <Btn kind={st.ready ? 'primary' : 'disabled'} size="lg" full tid="ch-add" pressed={st.pressed} style={{ boxSizing: 'border-box' }}>{s.tx(L.addCharge)}</Btn>
      <Btn size="lg" full style={{ marginTop: 6, color: C.ink, boxSizing: 'border-box' }}>{s.tx(S.close)}</Btn>
    </Dialog>
  );
}

// ---------------------------------------------------------------- Guest ordering
export const DAYS = [L.mon, L.tue, L.wed, L.thu, L.fri, L.sat, L.sun];

/**
 * st = { qr, payOnline, payFirst, prep, hours, byDay, from, to, fromFocus, toFocus, days: { i: { closed, to } } }
 */
export function OrderingTab({ st = {} }) {
  const s = useStage();
  const { hint } = useTxt();
  const o = { qr: 1, payOnline: 1, payFirst: 1, prep: 1, hours: 0, byDay: 0, from: '12:00', to: '23:00', ...st };
  const time = (v, tid, focus) => <NumBox value={v} focus={focus} tid={tid} width={62} />;
  const dayRow = (label, i, d = {}) => (
    <div key={i} ref={s.target(`day-${i}`)} data-tid={`day-${i}`} style={{ display: 'flex', alignItems: 'center', gap: s.phone ? 8 : 14, padding: '6px 0', borderTop: i > 0 ? `1px solid ${C.border}` : 'none' }}>
      <span style={{ width: s.phone ? 74 : 110, fontSize: 13 }}>{label}</span>
      <Switch on={d.closed ?? 1} tid={`day-open-${i}`} />
      <span style={{ fontSize: 12, color: C.muted, width: s.phone ? 44 : 56 }}>{s.tx(d.closed === 0 ? L.closed : L.open)}</span>
      {d.closed === 0 ? <span style={{ flex: 1 }} /> : (
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
          {time(d.from ?? o.from, `day-from-${i}`, d.fromFocus)}
          <span style={{ color: C.muted }}>–</span>
          {time(d.to ?? o.to, `day-to-${i}`, d.toFocus)}
        </span>
      )}
    </div>
  );
  const hoursOn = o.hours > 0.5;
  return (
    <>
      <Card title={s.tx(L.qrMenu)} tid="card-qr">
        <div style={{ marginTop: 14 }}>
          <Row title={s.tx(L.qrOrder)} help={s.tx(L.qrOrderHelp)} tid="row-qr"><Switch on={o.qr} tid="sw-qr" /></Row>
        </div>
        {o.qr < 0.5 && <Note tone="amber" tid="qr-warn" style={{ marginTop: 4 }}>{s.tx(L.viewOnlyWarn)}</Note>}
      </Card>
      <Card title={s.tx(L.payment)} tid="card-payment">
        <div style={{ marginTop: 14 }}>
          <Row title={s.tx(L.payOnline)} help={s.tx(L.payOnlineHelp)} tid="row-pay"><Switch on={o.payOnline} tid="sw-pay" /></Row>
          <Row title={s.tx(L.payFirst)} help={s.tx(L.payFirstHelp)} tid="row-payfirst" style={{ paddingBottom: 0 }}><Switch on={o.payFirst} tid="sw-payfirst" /></Row>
        </div>
      </Card>
      <Card title={s.tx(L.menuDisplay)}>
        <div style={{ marginTop: 14 }}>
          <Row title={s.tx(L.prepTime)} help={s.tx(L.prepTimeHelp)} tid="row-prep" style={{ paddingBottom: 0 }}><Switch on={o.prep} tid="sw-prep" /></Row>
        </div>
      </Card>
      <Card title={s.tx(L.orderingHours)} tid="card-hours">
        <Row title={s.tx(L.onlyHours)} help={s.tx(L.onlyHoursHelp)} first={false} tid="row-hours" style={{ paddingBottom: hoursOn ? 14 : 0 }}><Switch on={o.hours} tid="sw-hours" /></Row>
        {o.hours > 0 && (
          <div style={{ opacity: o.hours, borderTop: `1px solid ${C.border}`, paddingTop: 14 }}>
            <Segmented options={[s.tx(L.sameEveryDay), s.tx(L.differentByDay)]} value={o.byDay ? 1 : 0} tid="hours-mode" />
            <div style={{ marginTop: 12 }}>
              {o.byDay ? DAYS.map((d, i) => dayRow(s.tx(d), i, (o.days || {})[i])) : dayRow(s.tx(L.everyDay), 0, { fromFocus: o.fromFocus, toFocus: o.toFocus })}
            </div>
            <div ref={s.target('midnight-note')} data-tid="midnight-note" style={{ ...hint, marginTop: 10 }}>{s.tx(L.midnightNote)}</div>
          </div>
        )}
      </Card>
    </>
  );
}

// ---------------------------------------------------------------- Kitchen
/** st = { mode: 'screen'|'both'|'printer', warn, crit, warnFocus, critFocus, room: 'monitor'|'printer'|'both', hlNote } */
export function KitchenTab({ st = {} }) {
  const s = useStage();
  const { hint } = useTxt();
  const k = { mode: 'printer', warn: '7', crit: '15', room: 'both', ...st };
  const w = parseFloat(k.warn) || 0;
  const c = Math.max(parseFloat(k.crit) || 0, w + 1);
  const span = c * 1.4;
  const dir = s.phone ? 'column' : 'row';
  const mins = (label, dot, v, tid, focus) => (
    <div style={{ flex: 1 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, ...caps(s.ar), color: C.ink }}>
        <span style={{ width: 7, height: 7, borderRadius: '50%', background: dot }} />
        {label}
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginTop: 6 }}>
        <NumBox value={v} focus={focus} tid={tid} width={s.phone ? 90 : 110} align="start" />
        <span style={{ fontSize: 11, color: C.muted }}>{s.tx(L.minutes)}</span>
      </div>
    </div>
  );
  return (
    <>
      <Card title={s.tx(L.howKitchen)} help={s.tx(L.howKitchenHelp)} tid="card-kitchen">
        <div style={{ display: 'flex', flexDirection: dir, gap: 10, marginTop: 14 }}>
          <ChoiceCard icon="monitor" title={s.tx(L.kScreen)} cap={s.tx(L.kScreenCap)} sel={k.mode === 'screen'} tid="k-screen" minH={88} />
          <ChoiceCard icon="screenPrinter" title={s.tx(L.kBoth)} cap={s.tx(L.kBothCap)} sel={k.mode === 'both'} tid="k-both" minH={88} />
          <ChoiceCard icon="printer" title={s.tx(L.kPrinter)} cap={s.tx(L.kPrinterCap)} sel={k.mode === 'printer'} tid="k-printer" minH={88} />
        </div>
        {k.mode === 'printer' && (
          <Note tid="k-note" style={{ boxShadow: k.hlNote ? `0 0 0 2px ${C.accentBorder}` : 'none' }}>
            {s.tx(L.kPrinterNote)}
            <div style={{ color: C.muted, marginTop: 6 }}>{s.tx(L.kPrinterNote2)}</div>
          </Note>
        )}
      </Card>
      <Card title={s.tx(L.timer)} help={s.tx(L.timerHelp)} tid="card-timer">
        <div style={{ display: 'flex', gap: 24, marginTop: 14 }}>
          {mins(s.tx(L.warning), C.warning, k.warn, 'k-warn', k.warnFocus)}
          {mins(s.tx(L.critical), C.accent, k.crit, 'k-crit', k.critFocus)}
        </div>
        <div ref={s.target('k-bar')} dir="ltr" style={{ display: 'flex', height: 4, borderRadius: 2, overflow: 'hidden', marginTop: 16, transform: s.ar ? 'scaleX(-1)' : undefined }}>
          <span style={{ width: `${(w / span) * 100}%`, background: '#7fa98f' }} />
          <span style={{ width: `${((c - w) / span) * 100}%`, background: '#d2a160' }} />
          <span style={{ flex: 1, background: '#b56a6a' }} />
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 10, color: C.muted, marginTop: 6 }}>
          <span>0</span>
          <span>{fill(s.tx(L.atMin), { n: k.warn || '0' })}</span>
          <span>{fill(s.tx(L.atMin), { n: k.crit || '0' })}+</span>
        </div>
      </Card>
      <Card title={s.tx(L.room)} help={s.tx(L.roomHelp)} tid="card-room">
        <div style={{ ...caps(s.ar), color: C.ink, marginTop: 14 }}>{s.tx(L.roomHow)}</div>
        <div style={{ display: 'flex', flexDirection: dir, gap: 10, marginTop: 8 }}>
          <ChoiceCard icon="monitor" title={s.tx(L.rMonitor)} cap={s.tx(L.rMonitorCap)} sel={k.room === 'monitor'} tid="r-monitor" minH={78} />
          <ChoiceCard icon="printer" title={s.tx(L.rPrinter)} cap={s.tx(L.rPrinterCap)} sel={k.room === 'printer'} tid="r-printer" minH={78} />
          <ChoiceCard icon="screenPrinter" title={s.tx(L.rBoth)} cap={s.tx(L.rBothCap)} sel={k.room === 'both'} tid="r-both" minH={78} />
        </div>
        <div style={{ ...hint, marginTop: 8 }}>{s.tx(L.roomOverride)}</div>
        <Field label={s.tx(L.roomPrinter)} placeholder="192.168.1.50" help={s.tx(L.roomPrinterHelp)} dirLtr style={{ marginTop: 14, marginBottom: 0, maxWidth: 380 }} />
      </Card>
    </>
  );
}

// ---------------------------------------------------------------- Printing
const ROUTE_ROWS = [
  { id: 'till', title: L.fromTill, help: L.fromTillHelp },
  { id: 'qr', title: L.fromQr, help: L.fromQrHelp },
  { id: 'waiter', title: L.fromWaiter, help: L.fromWaiterHelp },
];
export const DEVICES = [
  { type: L.till, seen: '2026-11-18 20:11:03' },
  { type: L.till, seen: '2026-12-02 17:09:49' },
  { type: L.waiter, seen: '2026-11-08 03:35:24' },
  { type: L.till, seen: '2026-08-09 06:54:07', branch: true },
];
export const PRINTS_OPTS = [L.prReceipts, L.prKitchen, L.prBar, L.prRoom, L.prLabels];
export const CONN_OPTS = [L.wifi, L.ethernet, L.usb];

function PrinterRow({ p, i, testPressed }) {
  const s = useStage();
  return (
    <div ref={s.target(`printer-${i}`)} data-tid={`printer-${i}`} style={{ display: 'flex', flexDirection: s.phone ? 'column' : 'row', alignItems: s.phone ? 'flex-start' : 'center', gap: 10, padding: '12px 0', borderBottom: `1px solid ${C.border}`, opacity: p.show ?? 1, background: p.hl ? C.tint : 'transparent' }}>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 8, flexWrap: 'wrap' }}>
          <span style={{ fontSize: 14 }}>{p.name}</span>
          <span style={{ ...caps(s.ar, 10), color: C.muted }}>{s.tx(p.prints)}</span>
        </div>
        <div style={{ ...caps(s.ar, 10), color: C.muted, marginTop: 3 }} dir="auto">MUSCAT WATERFRONT · <span dir="ltr">{p.addr}</span> · 80MM</div>
      </div>
      <span style={{ display: 'inline-flex', gap: 6, flex: 'none' }}>
        <Btn size="sm" tid={`print-test-${i}`} pressed={testPressed} style={{ color: C.ink }}>{s.tx(L.testPrint)}</Btn>
        <Btn size="sm" style={{ color: C.ink }}>{s.tx(L.edit)}</Btn>
        <Btn size="sm" kind="danger" style={{ color: C.accentSoft, borderColor: C.accentBorder }}>{s.tx(L.remove)}</Btn>
      </span>
    </div>
  );
}

/** Inline "Add printer" form. f = { name, nameFocus, printsOpen, prints, connOpen, conn, ip, ipFocus, ready, pressed } */
function PrinterForm({ f }) {
  const s = useStage();
  const { hint } = useTxt();
  const printsOpts = PRINTS_OPTS.map((o) => s.tx(o));
  const connOpts = CONN_OPTS.map((o) => s.tx(o));
  return (
    <div ref={s.target('printer-form')} data-tid="printer-form" style={{ border: `1px solid ${C.strong}`, borderRadius: 2, padding: s.phone ? 14 : 16, marginTop: 12, opacity: f.show, background: C.surface }}>
      <Field label={s.tx(L.name)} value={f.name} placeholder={s.tx(L.pNamePh)} focus={f.nameFocus} tid="pf-name" />
      <TwoCol gap={12}>
        <LineSelect label={s.tx(L.pBranch)} value="Muscat Waterfront" boxed capsText />
        <LineSelect label={s.tx(L.pPrints)} value={printsOpts[f.prints || 0]} boxed capsText tid="pf-prints" open={f.printsOpen} options={printsOpts} chosen={f.prints || 0} optionTid="prints-opt" />
      </TwoCol>
      <div style={{ ...hint, marginTop: -8, marginBottom: 12 }}>{s.tx(L.pPrintsHelp)}</div>
      <TwoCol gap={12}>
        <LineSelect label={s.tx(L.connection)} value={connOpts[f.conn || 0]} boxed capsText tid="pf-conn" open={f.connOpen} options={connOpts} chosen={f.conn || 0} optionTid="conn-opt" />
        <LineSelect label={s.tx(L.paperWidth)} value="80MM" boxed capsText tid="pf-paper" />
      </TwoCol>
      <div style={{ display: 'flex', alignItems: 'flex-end', gap: 16 }}>
        <Field label={s.tx(L.copies)} value="1" tid="pf-copies" style={{ flex: 1, marginBottom: 8 }} />
        <NCheck checked tone="red" label={s.tx(L.printAuto)} labelStyle={{ fontSize: 12.5 }} />
        {!s.phone && <span style={{ flex: 1 }} />}
      </div>
      <div style={{ ...hint, marginBottom: 12 }}>{s.tx(L.copiesHelp)}</div>
      <div style={{ borderTop: `1px solid ${C.border}`, paddingTop: 12, marginBottom: 12 }}>
        <NCheck checked={false} tone="red" label={s.tx(L.fromServer)} labelStyle={{ fontSize: 12.5 }} />
      </div>
      <div style={{ display: 'flex', gap: 12 }}>
        <Field label={s.tx(L.ip)} value={f.ip} placeholder="192.168.1.50" focus={f.ipFocus} tid="pf-ip" dirLtr style={{ flex: 2, marginBottom: 10 }} />
        <Field label={s.tx(L.port)} value={<b style={{ fontWeight: 600 }}>9100</b>} tid="pf-port" dirLtr style={{ flex: 1, marginBottom: 10 }} />
      </div>
      <NCheck checked tone="red" label={s.tx(L.active)} labelStyle={{ fontSize: 12.5 }} />
      {!f.ready && <div style={{ ...caps(s.ar, 10), color: C.accentSoft, marginTop: 10 }}>{s.tx(L.fillIn)}</div>}
      <div style={{ display: 'flex', gap: 8, marginTop: 14 }}>
        <Btn size="lg" style={{ flex: 1, color: C.ink }}>{s.tx(L.cancel)}</Btn>
        <Btn kind={f.ready ? 'primary' : 'disabled'} size="lg" tid="pf-save" pressed={f.pressed} style={{ flex: 1 }}>{s.tx(L.save)}</Btn>
      </div>
    </div>
  );
}

/**
 * st = { routes: {till, qr, waiter} (0 kitchen · 1 till · 2 both · 3 none), receipt, splitOpen, split, sunmi, kot,
 *        form: 0→1, f: {...}, printers: [...], testPressed, hl: 'where'|'handhelds' }
 */
export function PrintingTab({ st = {} }) {
  const s = useStage();
  const { hint } = useTxt();
  const p = { routes: { till: 1, qr: 1, waiter: 1 }, receipt: 0, split: 0, sunmi: 0, kot: 0, form: 0, ...st };
  const seg = [s.tx(L.kitchenOnly), s.tx(L.tillOnly), s.tx(L.both), s.tx(L.noPrint)];
  const splitOpts = [L.split1, L.split2, L.split3, L.split4].map((o) => s.tx(o));
  const kitchenRoute = Object.values(p.routes).some((v) => v === 0 || v === 2);
  const printers = p.printers || [{ name: 'Pos', prints: L.prReceipts, addr: '192.168.1.20:9100' }];
  return (
    <>
      <Card title={s.tx(L.whereTitle)} help={s.tx(L.whereHelp)} tid="card-where">
        <div style={{ marginTop: 14 }}>
          {ROUTE_ROWS.map((r, i) => (
            <Row key={r.id} title={s.tx(r.title)} help={s.tx(r.help)} stack tid={`route-${r.id}`} style={i === 2 ? { paddingBottom: 0 } : undefined}>
              <Segmented options={seg} value={p.routes[r.id]} tid={`seg-${r.id}`} />
            </Row>
          ))}
        </div>
        {kitchenRoute && <Note tone="amber" tid="no-kds-warn">{s.tx(L.noKitchenWarn)}</Note>}
      </Card>
      <Card title={s.tx(L.receipts)} tid="card-receipts">
        <div style={{ marginTop: 14 }}>
          <Row title={s.tx(L.printReceipt)} help={s.tx(L.printReceiptHelp)}><Switch on={p.receipt} tid="sw-receipt" /></Row>
          <Row title={s.tx(L.whenSplit)} help={s.tx(L.whenSplitHelp)} stack style={{ paddingBottom: 0, alignItems: s.phone ? 'stretch' : 'flex-start' }}>
            <LineSelect value={splitOpts[p.split]} boxed capsText tid="split" open={p.splitOpen} options={splitOpts} chosen={p.split} optionTid="split-opt" width={s.phone ? 322 : 290} style={{ marginBottom: 0 }} />
          </Row>
        </div>
      </Card>
      <Card title={s.tx(L.handhelds)} tid="card-handhelds">
        <div style={{ marginTop: 14 }}>
          <Row title={s.tx(L.sunmi)} help={s.tx(L.sunmiHelp)} tid="row-sunmi"><Switch on={p.sunmi} tid="sw-sunmi" /></Row>
          <Row title={s.tx(L.kot)} help={s.tx(L.kotHelp)} tid="row-kot" style={{ paddingBottom: 0 }}><Switch on={p.kot} tid="sw-kot" /></Row>
        </div>
      </Card>
      <Card tid="card-printers">
        <div style={{ border: `1px solid ${C.strong}`, borderRadius: 2, padding: 14 }}>
          <div style={{ ...caps(s.ar, 10), color: C.muted }}>{s.tx(L.printAgent)}</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, marginTop: 8 }}>
            <span style={{ width: 7, height: 7, borderRadius: '50%', background: C.accent }} />
            {s.tx(L.agentOff)}
          </div>
          <div style={{ ...hint, marginTop: 8 }}>{s.tx(L.agentHelp)}</div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 10 }}>
            <Btn size="md" style={{ color: C.ink }}>{s.tx(L.dlWin)}</Btn>
            <Btn size="md" style={{ color: C.ink }}>{s.tx(L.dlMac)}</Btn>
          </div>
        </div>
        <div style={{ display: 'flex', alignItems: 'flex-start', gap: 12, marginTop: 20 }}>
          <div style={{ flex: 1 }} ref={s.target('printers-head')} data-tid="printers-head">
            <div style={{ ...caps(s.ar, 10), color: C.muted }}>{s.tx(L.printers)}</div>
            <div style={{ ...hint, marginTop: 4 }}>{s.tx(L.printersHelp)}</div>
          </div>
          <Btn size="md" tid="add-printer" pressed={p.addPressed} style={{ color: C.ink }}>{s.tx(L.addPrinter)}</Btn>
        </div>
        <div style={{ marginTop: 6 }}>
          {printers.map((pr, i) => <PrinterRow key={i} p={pr} i={i} testPressed={p.testPressed === i} />)}
        </div>
        {p.form > 0 && <PrinterForm f={{ ...(p.f || {}), show: p.form }} />}
        <div style={{ marginTop: 18 }}>
          <div style={{ ...caps(s.ar, 10), color: C.muted }}>{s.tx(L.devices)}</div>
          <div style={{ ...hint, marginTop: 4 }}>{s.tx(L.devicesHelp)}</div>
          {DEVICES.map((d, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '10px 0', borderBottom: `1px solid ${C.border}` }}>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13 }}>
                  <span style={{ width: 6, height: 6, borderRadius: '50%', background: C.muted }} />
                  {s.tx(L.till)} <span style={{ ...caps(s.ar, 10), color: C.muted }}>{s.tx(d.type)}</span>
                </div>
                <div style={{ fontSize: 11, color: C.muted, marginTop: 2 }}>{d.branch ? 'Muscat Waterfront · ' : ''}{s.tx(L.noPrinterDevice)}</div>
              </div>
              {!s.phone && <span style={{ ...caps(s.ar, 10), color: C.muted }}>{fill(s.tx(L.lastSeen), { when: d.seen })}</span>}
              <Btn size="sm" kind="danger" style={{ color: C.accentSoft, borderColor: C.accentBorder }}>{s.tx(L.remove)}</Btn>
            </div>
          ))}
        </div>
        <div style={{ marginTop: 18, height: 38, display: 'flex', alignItems: 'center', padding: '0 12px', border: `1px solid ${C.strong}`, borderRadius: 2, ...caps(s.ar), color: C.ink }}>{s.tx(L.configureDevice)}</div>
      </Card>
    </>
  );
}

// ---------------------------------------------------------------- Inventory & daily email
/** st = { limit, daily, lang: 0 ar · 1 en, testPressed, hlLimit } */
export function InventoryTab({ st = {} }) {
  const s = useStage();
  const v = { limit: 0, daily: 0, lang: 0, ...st };
  return (
    <>
      <Card title={s.tx(L.sellingStock)} tid="card-stock">
        <div style={{ marginTop: 14 }}>
          <Row title={s.tx(L.limitSales)} help={s.tx(L.limitSalesHelp)} tid="row-limit" style={{ paddingBottom: 0 }}><Switch on={v.limit} tid="sw-limit" /></Row>
        </div>
      </Card>
      <Card title={s.tx(L.dailyEmail)} tid="card-daily">
        <div style={{ marginTop: 14 }}>
          <Row title={s.tx(L.dailySwitch)} help={s.tx(L.dailyHelp)} tid="row-daily"><Switch on={v.daily} tid="sw-daily" /></Row>
          {v.daily > 0 && (
            <div style={{ opacity: v.daily }}>
              <Row title={s.tx(L.emailLang)} tid="row-lang" style={{ paddingInlineStart: 16 }}>
                <Segmented options={[s.tx(L.langAr), s.tx(L.langEn)]} value={v.lang} tid="lang" small />
              </Row>
            </div>
          )}
          <Row title={s.tx(L.sendTestNow)} help={s.tx(L.sendTestHelp)} style={{ paddingBottom: 0 }}>
            <Btn size="lg" tid="send-test" pressed={v.testPressed} style={{ color: C.ink, padding: '0 22px' }}>{s.tx(L.sendTest)}</Btn>
          </Row>
        </div>
      </Card>
    </>
  );
}

// ---------------------------------------------------------------- Security
/** st = { pin, pinFocus, updPressed, email, wa, savePressed } */
export function SecurityTab({ st = {} }) {
  const s = useStage();
  const { hint } = useTxt();
  const v = { pin: '', email: 1, wa: 0, ...st };
  const ready = v.pin.length >= 4;
  const capHint = { ...caps(s.ar, 10), color: C.muted, lineHeight: 1.6 };
  return (
    <>
      <Card title={s.tx(L.voidPasscode)} help={s.tx(L.voidHelp)} tid="card-void" right={<Tag tone="green">{s.tx(L.set)}</Tag>}>
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 8, marginTop: 16 }}>
          <span ref={s.target('pin')} dir="ltr" style={{ width: s.phone ? '100%' : 140, height: 44, display: 'flex', alignItems: 'center', padding: '0 4px', borderBottom: `1px solid ${v.pinFocus ? C.accentSoft : C.strong}`, boxShadow: v.pinFocus ? `0 1px 0 ${C.accentSoft}` : 'none', fontFamily: F.ui, fontSize: 15, letterSpacing: '0.3em', color: v.pin ? C.ink : C.muted }}>
            {v.pin ? '•'.repeat(v.pin.length) : s.tx(L.digitsPh)}
          </span>
          <Btn kind={ready ? 'primary' : 'disabled'} size="lg" tid="update-pin" pressed={v.updPressed} style={{ padding: '0 18px' }}>{s.tx(L.updatePasscode)}</Btn>
          <Btn size="lg" style={{ color: C.ink, padding: '0 18px' }}>{s.tx(L.remove)}</Btn>
        </div>
        <div style={{ ...hint, marginTop: 10 }}>{s.tx(L.passcodeSet)}</div>
      </Card>
      <Card tid="card-signin">
        <div style={{ ...caps(s.ar, 10), color: C.muted }} ref={s.target('signin-head')}>{s.tx(L.signInCodes)}</div>
        <div style={{ ...capHint, marginTop: 10 }}>{s.tx(L.signInHelp)}</div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginTop: 14 }}>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 13 }}>{s.tx(L.byEmail)}</div>
            <div style={capHint}>{s.tx(L.byEmailHelp)}</div>
          </div>
          <NCheck checked={!!v.email} tid="chk-email" />
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginTop: 12 }}>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 13 }}>{s.tx(L.byWa)}</div>
            <div style={capHint}>{s.tx(L.byWaHelp)}</div>
          </div>
          <NCheck checked={!!v.wa} tid="chk-wa" />
        </div>
        <Btn kind="primary" size="lg" tid="sec-save" pressed={v.savePressed} style={{ marginTop: 16, padding: '0 22px' }}>{s.tx(L.save)}</Btn>
        <div style={{ height: 1, background: C.border, margin: '22px 0 16px' }} />
        <div style={{ ...caps(s.ar, 10), color: C.muted }}>{s.tx(L.myMobile)}</div>
        <div ref={s.target('my-mobile')} style={{ ...caps(s.ar, 10), color: C.success, marginTop: 8 }}>
          {fill(s.tx(L.verified), { phone: '⁦+968 9000 0000⁩' })}
        </div>
      </Card>
    </>
  );
}

// ---------------------------------------------------------------- WhatsApp
/** st = { selOpen, session, sessionFocus, key, keyFocus, tested, testPressed, msg, msgFocus, savePressed, testTo, testToFocus, sendPressed } */
export function WhatsAppTab({ st = {} }) {
  const s = useStage();
  const { hint } = useTxt();
  const v = { session: '', key: '', msg: '', testTo: '', tested: 0, ...st };
  const gw = [L.gwOpenwa, L.gwAtyaf, L.gwMeta].map((o) => s.tx(o));
  const lab = (t, tag, tone) => (
    <span>
      {t} {tag && <span style={{ color: tone === 'green' ? C.success : C.accentSoft }}>{tag}</span>}
    </span>
  );
  const blink = Math.floor(s.frame / 15) % 2 === 0;
  return (
    <Card tid="card-wa">
      <div style={{ display: 'flex', alignItems: 'center' }}>
        <span style={{ flex: 1, ...caps(s.ar, 10), color: C.muted }}>{s.tx(L.waOffers)}</span>
        <NCheck checked tone="red" label={s.tx(L.sendingOn)} labelStyle={{ ...caps(s.ar, 10), color: C.muted }} />
      </div>
      <LineSelect label={s.tx(L.sendsThrough)} value={gw[0]} boxed tid="wa-gw" open={v.selOpen} options={gw} chosen={0} optionTid="gw-opt" width={s.phone ? '100%' : 440} style={{ marginTop: 10, marginBottom: 12 }} />
      <div style={{ ...hint, marginBottom: 14, maxWidth: 520 }}>{s.tx(L.openwaHelp)}</div>
      <TwoCol cols={3} gap={14}>
        <Field label={lab(s.tx(L.sessionId), s.tx(L.perRestaurant))} value={v.session} placeholder="xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx" focus={v.sessionFocus} tid="wa-session" dirLtr />
        <Field label={lab(s.tx(L.apiKey), `${s.tx(L.saved)} ••••0000`, 'green')} value={v.key} placeholder={s.tx(L.keepPh)} focus={v.keyFocus} tid="wa-key" dirLtr />
        <Field label={s.tx(L.gatewayUrl)} value="https://openwa.omcode.net/api" dirLtr />
      </TwoCol>
      <TwoCol cols={3} gap={14}>
        <Field label={s.tx(L.countryCode)} value={<b style={{ fontWeight: 600 }}>968</b>} dirLtr />
        <Field label={s.tx(L.perMinute)} value={<b style={{ fontWeight: 600 }}>10</b>} help={s.tx(L.perMinuteHelp)} dirLtr />
        <div style={{ marginBottom: 16 }}>
          <div style={{ ...caps(s.ar), color: C.muted, marginBottom: 6 }}>{s.tx(L.sendsFrom)}</div>
          <div ref={s.target('wa-from')} style={{ minHeight: 44, display: 'flex', alignItems: 'center', padding: '4px 8px', border: `1.5px dashed ${v.tested ? C.success : C.strong}`, fontSize: 13, color: v.tested ? C.success : C.muted, lineHeight: 1.4 }}>
            {v.tested ? <span dir="ltr">+968 9000 0000</span> : s.tx(L.unknownTest)}
          </div>
        </div>
      </TwoCol>
      <Btn size="lg" tid="wa-test" pressed={v.testPressed} style={{ color: v.session ? C.ink : C.muted, opacity: v.session ? 1 : 0.6 }}>{s.tx(L.testConnection)}</Btn>
      <div style={{ display: 'flex', gap: 10, alignItems: 'flex-start', marginTop: 18 }}>
        <NCheck checked={false} />
        <div>
          <div style={{ fontSize: 13 }}>{s.tx(L.retryOther)}</div>
          <div style={{ ...hint, marginTop: 2 }}>{s.tx(L.retryHelp)}</div>
        </div>
      </div>
      <div style={{ ...caps(s.ar), color: C.ink, marginTop: 18, marginBottom: 6 }}>{s.tx(L.offerMessage)}</div>
      <div ref={s.target('wa-msg')} data-tid="wa-msg" dir="ltr" style={{ minHeight: 72, padding: '8px 4px', borderBottom: `1px solid ${v.msgFocus ? C.accentSoft : C.strong}`, boxShadow: v.msgFocus ? `0 1px 0 ${C.accentSoft}` : 'none', fontFamily: F.ui, fontSize: 14, lineHeight: 1.6, whiteSpace: 'pre-wrap', color: v.msg ? C.ink : C.muted, textAlign: 'left' }}>
        {v.msg || "Hi {name}, it's {restaurant}\n{offer}\nSee you soon!"}
        {v.msgFocus && <span style={{ display: 'inline-block', width: 1.5, height: 16, verticalAlign: 'middle', background: blink ? C.ink : 'transparent' }} />}
      </div>
      <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'flex-end', gap: 12, marginTop: 20 }}>
        <Btn kind="primary" size="lg" tid="wa-save" pressed={v.savePressed} style={{ padding: '0 18px' }}>{s.tx(L.saveWa)}</Btn>
        {!s.phone && <span style={{ flex: 1 }} />}
        <Field value={v.testTo} placeholder={s.tx(L.testTo)} focus={v.testToFocus} tid="wa-test-to" dirLtr style={{ width: s.phone ? 180 : 150, marginBottom: 0 }} />
        <Btn size="lg" tid="wa-send-test" pressed={v.sendPressed} style={{ color: v.testTo ? C.ink : C.muted, opacity: v.testTo ? 1 : 0.6 }}>{s.tx(L.waSendTest)}</Btn>
      </div>
      {!v.session && <div style={{ ...caps(s.ar, 10), color: C.warning, marginTop: 10 }}>{s.tx(L.cantSend)}</div>}
    </Card>
  );
}
