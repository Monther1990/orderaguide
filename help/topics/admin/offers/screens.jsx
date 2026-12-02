// Re-created Offers screens (Saffron Table UAT demo data) + small form pieces the Loyalty area reuses.
import { AdminShell } from '../../../ui/AdminShell.jsx';
import { Btn, C, Checkbox, F, Tag, caps, display } from '../../../ui/kit.jsx';
import { useStage } from '../../../ui/stage.jsx';
import { Icon } from '../../../icons.jsx';
import { L } from './labels.js';

// ---------------------------------------------------------------- shared form pieces

/** Field label: 11px caps, ink (the live drawers use dark labels, not muted). */
export function FLabel({ children, style }) {
  const s = useStage();
  return <div style={{ ...caps(s.ar), color: C.ink, marginBottom: 4, ...style }}>{children}</div>;
}

/** Small grey caps help line under a field (italic when `note`). */
export function Hint({ children, note, style }) {
  const s = useStage();
  return (
    <div style={{ ...caps(s.ar, 10), color: C.muted, lineHeight: 1.55, marginTop: 6, fontStyle: note ? 'italic' : 'normal', ...style }}>{children}</div>
  );
}

function Caret({ on }) {
  const s = useStage();
  if (!on) return null;
  const blink = Math.floor(s.frame / 15) % 2 === 0;
  return <span style={{ display: 'inline-block', width: 1.5, height: 18, marginInlineStart: 1, verticalAlign: 'middle', background: blink ? C.ink : 'transparent' }} />;
}

/** Underlined input with a dark caps label. */
export function UInput({ label, value, placeholder, focus, tid, help, bold, dirLtr, style, icon, height = 40, size = 15 }) {
  const s = useStage();
  return (
    <div style={{ marginBottom: 14, minWidth: 0, ...style }}>
      {label && <FLabel>{label}</FLabel>}
      <div
        ref={tid ? s.target(tid) : undefined}
        style={{
          display: 'flex', alignItems: 'center', height, padding: '0 2px', gap: 6,
          borderBottom: `1px solid ${focus ? C.accentSoft : C.strong}`, boxShadow: focus ? `0 1px 0 ${C.accentSoft}` : 'none',
          fontSize: size, fontWeight: bold && value ? 600 : 400, color: value ? C.ink : C.muted,
        }}
      >
        <span dir={dirLtr && value ? 'ltr' : undefined} style={{ flex: 1, whiteSpace: 'nowrap', overflow: 'hidden', textAlign: 'start' }}>
          {value || placeholder}
          <Caret on={focus} />
        </span>
        {icon && <Icon name={icon} size={15} style={{ color: C.ink2, flex: 'none' }} />}
      </div>
      {help}
    </div>
  );
}

/** Underlined select (15px value + chevron). `open` (0→1) shows the option list. */
export function USelect({ label, value, open = 0, options = [], chosen = -1, optionTid, tid, style, boxed }) {
  const s = useStage();
  return (
    <div style={{ marginBottom: 14, position: 'relative', minWidth: 0, ...style }}>
      {label && <FLabel>{label}</FLabel>}
      <div
        ref={tid ? s.target(tid) : undefined}
        style={{
          display: 'flex', alignItems: 'center', height: 40, padding: '0 4px', gap: 6, background: boxed ? C.elevated : 'transparent',
          borderBottom: `1px solid ${open > 0.5 ? C.accentSoft : C.strong}`, fontSize: 15, color: C.ink,
        }}
      >
        <span style={{ flex: 1, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{value}</span>
        <Icon name="chevron" size={12} style={{ color: C.ink2, flex: 'none' }} />
      </div>
      {open > 0 && (
        <div
          style={{
            position: 'absolute', zIndex: 20, insetInlineStart: 0, minWidth: '100%', top: '100%', marginTop: 2, background: C.elevated,
            border: `1px solid ${C.strong}`, borderRadius: 2, boxShadow: '0 10px 24px -12px rgba(10,8,5,.35)',
            opacity: open, transform: `translateY(${(1 - open) * -6}px)`,
          }}
        >
          {options.map((o, i) => (
            <div
              key={i}
              ref={optionTid ? s.target(`${optionTid}-${i}`) : undefined}
              style={{ padding: '8px 12px', fontSize: 14, whiteSpace: 'nowrap', color: i === chosen ? C.accentSoft : C.ink, background: i === chosen ? C.tint : 'transparent' }}
            >
              {o}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

/** Right-hand drawer (desktop, `width` px) / sheet sliding up (phone). No header — content scrolls by `scroll`. */
export function SideDrawer({ open, width = 440, scroll = 0, children }) {
  const s = useStage();
  if (open <= 0) return null;
  const shift = (1 - open) * 100;
  return (
    <div style={{ position: 'absolute', inset: 0, zIndex: 30 }}>
      <div style={{ position: 'absolute', inset: 0, background: C.overlay, opacity: open * 0.6 }} />
      <div
        style={{
          position: 'absolute', top: s.phone ? 40 : 0, bottom: 0, insetInlineEnd: 0, width: s.phone ? '100%' : width, overflow: 'hidden',
          background: C.elevated, borderRadius: s.phone ? '14px 14px 0 0' : 0, boxShadow: '0 0 40px -10px rgba(10,8,5,.35)',
          transform: s.phone ? `translateY(${shift}%)` : `translateX(${shift * (s.ar ? -1 : 1)}%)`,
        }}
      >
        <div style={{ padding: s.phone ? '22px 20px 40px' : '22px 24px 40px', transform: `translateY(${-scroll}px)` }}>{children}</div>
      </div>
    </div>
  );
}

/** Centred white dialog over the dimmed page. */
export function Dialog({ open, width = 360, children }) {
  const s = useStage();
  if (open <= 0) return null;
  return (
    <div style={{ position: 'absolute', inset: 0, zIndex: 35, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div style={{ position: 'absolute', inset: 0, background: C.overlay, opacity: open * 0.6 }} />
      <div
        style={{
          position: 'relative', width, maxWidth: s.phone ? 'calc(100% - 32px)' : undefined, background: C.elevated, borderRadius: 4, padding: '22px 24px',
          boxShadow: '0 20px 50px -20px rgba(10,8,5,.45)', opacity: open, transform: `scale(${0.96 + open * 0.04})`,
        }}
      >
        {children}
      </div>
    </div>
  );
}

/** Bottom sheet (rounded top). `full` on phone = full width. */
export function BottomSheet({ open, width = 560, maxH = '92%', scroll = 0, handle, children }) {
  const s = useStage();
  if (open <= 0) return null;
  return (
    <div style={{ position: 'absolute', inset: 0, zIndex: 35 }}>
      <div style={{ position: 'absolute', inset: 0, background: C.overlay, opacity: open * 0.6 }} />
      <div
        style={{
          position: 'absolute', bottom: 0, left: s.phone ? 0 : '50%', width: s.phone ? '100%' : width, maxHeight: maxH, overflow: 'hidden',
          background: C.elevated, borderRadius: s.phone ? '14px 14px 0 0' : '6px 6px 0 0', boxShadow: '0 -10px 40px -10px rgba(10,8,5,.35)',
          transform: `translateX(${s.phone ? 0 : '-50%'}) translateY(${(1 - open) * 100}%)`,
        }}
      >
        {handle && <div style={{ width: 40, height: 4, borderRadius: 2, background: C.strong, margin: '10px auto 0' }} />}
        <div style={{ padding: s.phone ? '18px 20px 28px' : '22px 24px 26px', transform: `translateY(${-scroll}px)` }}>{children}</div>
      </div>
    </div>
  );
}

export function DialogTitle({ children, sub }) {
  const s = useStage();
  return (
    <div style={{ marginBottom: 14 }}>
      <div style={{ ...display(s.ar, 24, 400) }}>{children}</div>
      {sub && <div style={{ ...caps(s.ar, 10), color: C.muted, marginTop: 4, lineHeight: 1.5 }}>{sub}</div>}
    </div>
  );
}

/** Small grey placeholder picture (banner preview). */
export function BannerArt({ height = 110, style }) {
  const s = useStage();
  return (
    <div style={{ height, display: 'flex', position: 'relative', overflow: 'hidden', background: '#efe6da', ...style }}>
      <div style={{ width: '26%', background: C.accent }} />
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
        <div style={{ flex: 1, background: '#f6f1e9' }} />
        <div style={{ flex: 1, background: '#e9dccb' }} />
        <div style={{ flex: 1, background: C.success, opacity: 0.85 }} />
      </div>
      <svg viewBox="0 0 24 24" width={height * 0.36} height={height * 0.36} fill="none" stroke="#fff" strokeWidth="1.2" style={{ position: 'absolute', insetInlineStart: '13%', top: '50%', transform: `translate(${s.ar ? 50 : -50}%,-50%)` }}>
        <path d="M4 17h16M6 17l-1-8 4 3 3-6 3 6 4-3-1 8" />
      </svg>
    </div>
  );
}

// ---------------------------------------------------------------- page frame

export function TextTabs({ tabs, active }) {
  const s = useStage();
  return (
    <div style={{ display: 'flex', gap: s.phone ? 22 : 26, height: 44, alignItems: 'stretch', borderBottom: `1px solid ${C.border}`, marginBottom: 24 }}>
      {tabs.map((t) => {
        const on = t.id === active;
        return (
          <span
            key={t.id}
            ref={s.target(`tab-${t.id}`)}
            style={{ position: 'relative', display: 'flex', alignItems: 'center', ...caps(s.ar, s.phone ? 12 : 11), color: on ? C.accentSoft : C.ink2, whiteSpace: 'nowrap' }}
          >
            {s.tx(t.label)}
            {on && <span style={{ position: 'absolute', insetInline: 0, bottom: -1, height: 1, background: C.accent }} />}
          </span>
        );
      })}
    </div>
  );
}

const TABS = [
  { id: 'codes', label: L.tabCodes },
  { id: 'seasonal', label: L.tabSeasonal },
  { id: 'pairings', label: L.tabPairings },
];

export function OffersPage({ tab, children }) {
  const s = useStage();
  return (
    <AdminShell active="offers" title={s.tx(L.offers)}>
      <TextTabs tabs={TABS} active={tab} />
      {children}
    </AdminShell>
  );
}

function HeadAction({ children }) {
  return <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: 16 }}>{children}</div>;
}

// ---------------------------------------------------------------- discount codes

export const TABLE10 = { code: 'TABLE10', desc: 'UAT 10% dining discount', value: '10%', min: '1.000', used: '1 / 20', window: 'open', status: 'active' };
export const WELCOME5 = { code: 'WELCOME5', desc: 'Welcome 5% off', value: '5%', min: '—', used: '12 / 100', window: '2026-11-30', status: 'expired' };
export const SWEET15 = { code: 'SWEET15', desc: 'Dessert week', value: '15%', min: '5.000', used: '0 / 50', window: '2026-12-31', status: 'active' };
export const QUICK10 = { code: 'QKTKIR0N', desc: 'Staff 10%', quick: true, value: '10%', min: '—', used: '0', window: 'open', status: 'active' };

function StatusTag({ status }) {
  const s = useStage();
  const map = { active: ['green', L.stActive], removed: ['muted', L.stRemoved], expired: ['red', L.stExpired] };
  const [tone, label] = map[status];
  return <Tag tone={tone}>{s.tx(label)}</Tag>;
}

function windowText(s, w) {
  return w === 'open' ? s.tx(L.openEnded) : <>{s.tx(L.until)} <bdi dir="ltr">{w}</bdi></>;
}

const ACT_STYLE = { height: 34, borderColor: 'rgba(139,26,26,0.45)', color: C.accentSoft };

/** rows: [{…code, tid, opacity}] — `fresh` index gets the tint and fades in. */
export function CodesView({ rows, fresh = -1, freshIn = 1 }) {
  const s = useStage();
  const head = (h, align = 'center', extra = {}) => ({ h, align, ...extra });
  if (s.phone) {
    const cols = [head(s.tx(L.colCode)), head(s.tx(L.colValue)), head(s.tx(L.colStatus))];
    const w = ['42%', '25%', '33%'];
    return (
      <>
        <HeadAction><Btn kind="primary" size="lg" tid="new-code" style={{ width: 118 }}>{s.tx(L.newCode)}</Btn></HeadAction>
        <div style={{ background: C.surface, border: `1px solid ${C.border}`, borderRadius: 4, overflow: 'hidden' }}>
          <div style={{ display: 'flex', height: 38, borderBottom: `1px solid ${C.border}` }}>
            {cols.map((c, i) => (
              <div key={i} style={{ width: w[i], display: 'flex', alignItems: 'center', justifyContent: 'center', ...caps(s.ar), color: C.muted, borderInlineStart: i ? `1px solid ${C.border}` : 'none' }}>{c.h}</div>
            ))}
          </div>
          {rows.map((r, i) => (
            <div key={r.code} ref={s.target(`code-row-${i}`)} style={{ display: 'flex', minHeight: 40, borderBottom: i < rows.length - 1 ? `1px solid ${C.border}` : 'none', background: i === fresh ? C.tint : 'transparent', opacity: (r.status === 'active' ? 1 : 0.55) * (i === fresh ? freshIn : 1) }}>
              <div style={{ width: w[0], display: 'flex', alignItems: 'center', gap: 6, padding: '0 10px', fontSize: 13, fontWeight: 600, minWidth: 0 }}>
                <span dir="ltr" style={{ overflow: 'hidden', textOverflow: 'ellipsis' }}>{r.code}</span>
                {r.quick && <Tag tone="amber">{s.tx(L.quickTag)}</Tag>}
              </div>
              <div style={{ width: w[1], display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13, fontWeight: 600, borderInlineStart: `1px solid ${C.border}` }}>{r.value}</div>
              <div style={{ width: w[2], display: 'flex', alignItems: 'center', justifyContent: 'center', borderInlineStart: `1px solid ${C.border}` }}><StatusTag status={r.status} /></div>
            </div>
          ))}
        </div>
      </>
    );
  }
  const cols = [
    { h: s.tx(L.colCode), align: 'start' }, { h: s.tx(L.colValue), w: 92 }, { h: s.tx(L.colMinOrder), w: 124 }, { h: s.tx(L.colUsed), w: 84 },
    { h: s.tx(L.colWindow), w: 150 }, { h: s.tx(L.colStatus), w: 120 }, { h: '', w: 110 },
  ];
  const cell = (c, i, content, key) => (
    <div key={key} style={{ flex: c.w ? `0 0 ${c.w}px` : 1, minWidth: 0, display: 'flex', alignItems: 'center', justifyContent: c.align === 'start' ? 'flex-start' : 'center', padding: '0 14px', borderInlineStart: i ? `1px solid ${C.border}` : 'none', alignSelf: 'stretch' }}>
      {content}
    </div>
  );
  return (
    <>
      <HeadAction><Btn kind="primary" size="lg" tid="new-code" style={{ width: 120 }}>{s.tx(L.newCode)}</Btn></HeadAction>
      <div style={{ background: C.surface, border: `1px solid ${C.border}`, borderRadius: 4, overflow: 'hidden' }}>
        <div style={{ display: 'flex', height: 40, borderBottom: `1px solid ${C.border}` }}>
          {cols.map((c, i) => cell(c, i, <span style={{ ...caps(s.ar, 10), color: C.muted }}>{c.h}</span>, i))}
        </div>
        {rows.map((r, ri) => {
          const on = r.status === 'active';
          return (
            <div key={r.code} ref={s.target(`code-row-${ri}`)} style={{ display: 'flex', height: 68, borderBottom: ri < rows.length - 1 ? `1px solid ${C.border}` : 'none', background: ri === fresh ? C.tint : 'transparent', opacity: ri === fresh ? freshIn : 1 }}>
              {[
                <div key="c" style={{ opacity: on ? 1 : 0.55, minWidth: 0 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <span dir="ltr" style={{ fontSize: 13, fontWeight: 600 }}>{r.code}</span>
                    {r.quick && <Tag tone="amber">{s.tx(L.quickTag)}</Tag>}
                  </div>
                  <div style={{ ...caps(s.ar, 10), color: C.muted, marginTop: 4, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{r.desc}</div>
                </div>,
                <b key="v" ref={s.target(`code-value-${ri}`)} style={{ fontSize: 13, fontWeight: 600, opacity: on ? 1 : 0.55 }}>{r.value}</b>,
                <span key="m" style={{ ...caps(s.ar, 11), color: C.muted, fontFamily: F.ui, opacity: on ? 1 : 0.55 }}>{r.min}</span>,
                <span key="u" dir="ltr" ref={s.target(`code-used-${ri}`)} style={{ ...caps(s.ar, 11), fontFamily: F.ui, color: C.muted, opacity: on ? 1 : 0.55 }}>{r.used}</span>,
                <span key="w" ref={s.target(`code-window-${ri}`)} style={{ ...caps(s.ar, 10), color: C.muted, opacity: on ? 1 : 0.55, whiteSpace: 'nowrap' }}>{windowText(s, r.window)}</span>,
                <span key="s" style={{ opacity: on ? 1 : 0.55 }}><StatusTag status={r.status} /></span>,
                on ? (
                  <Btn key="a" tid={`code-remove-${ri}`} style={ACT_STYLE}>{s.tx(L.remove)}</Btn>
                ) : (
                  <Btn key="a" tid={`code-reopen-${ri}`} style={{ height: 34 }}>{s.tx(L.reopen)}</Btn>
                ),
              ].map((content, i) => cell(cols[i], i, content, i))}
            </div>
          );
        })}
      </div>
    </>
  );
}

/** Phone: tap a code row → bottom sheet with its details + Remove / Reopen. */
export function CodeSheet({ open, row }) {
  const s = useStage();
  if (!row) return null;
  const on = row.status === 'active';
  const cells = [
    [L.colValue, row.value], [L.colMinOrder, row.min], [L.colUsed, row.used], [L.colWindow, windowText(s, row.window)],
  ];
  return (
    <BottomSheet open={open} handle>
      <div dir="ltr" style={{ ...display(false, 28, 400), textAlign: s.ar ? 'right' : 'left' }}>{row.code}</div>
      <div style={{ margin: '8px 0 14px' }}><StatusTag status={row.status} /></div>
      <div style={{ fontSize: 14, color: C.ink2, marginBottom: 14 }}>{row.desc}</div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', border: `1px solid ${C.strong}`, marginBottom: 20 }}>
        {cells.map(([l, v], i) => (
          <div key={i} style={{ padding: '12px 12px', borderInlineStart: i % 2 ? `1px solid ${C.strong}` : 'none', borderTop: i > 1 ? `1px solid ${C.strong}` : 'none' }}>
            <div style={{ ...caps(s.ar, 10), color: C.muted, marginBottom: 6 }}>{s.tx(l)}</div>
            <div style={{ fontSize: 18 }}>{typeof v === 'string' ? <bdi dir="ltr">{v}</bdi> : v}</div>
          </div>
        ))}
      </div>
      {on ? (
        <Btn tid="sheet-remove" style={{ ...ACT_STYLE, height: 46, width: 164 }}>{s.tx(L.remove)}</Btn>
      ) : (
        <Btn tid="sheet-reopen" style={{ height: 46, width: 164 }}>{s.tx(L.reopen)}</Btn>
      )}
    </BottomSheet>
  );
}

function DialogButtons({ okLabel, okTid, pressed }) {
  const s = useStage();
  return (
    <div style={{ display: 'flex', gap: 12, marginTop: 18 }}>
      <Btn size="lg" style={{ flex: 1 }}>{s.tx(L.cancel)}</Btn>
      <Btn kind="primary" size="lg" tid={okTid} pressed={pressed} style={{ flex: 1 }}>{okLabel}</Btn>
    </div>
  );
}

export function RemoveCodeDialog({ open, pressed }) {
  const s = useStage();
  return (
    <Dialog open={open} width={380}>
      <DialogTitle>{s.tx(L.removeTitle)}</DialogTitle>
      <div style={{ fontSize: 13, color: C.ink2, lineHeight: 1.6 }}>{s.tx(L.removeBody)}</div>
      <DialogButtons okLabel={s.tx(L.remove)} okTid="dlg-remove" pressed={pressed} />
    </Dialog>
  );
}

export function ReopenCodeDialog({ open, date, focus, pressed }) {
  const s = useStage();
  return (
    <Dialog open={open} width={380}>
      <DialogTitle>{s.tx(L.reopenTitle)}</DialogTitle>
      <div style={{ fontSize: 13, color: C.ink2, lineHeight: 1.6, marginBottom: 8 }}>{s.tx(L.reopenBody)}</div>
      <div style={{ fontSize: 13, color: C.ink2, lineHeight: 1.6, marginBottom: 14 }}>{s.tx(L.reopenExpired)}</div>
      <UInput label={s.tx(L.newEndDate)} value={date} placeholder="yyyy-mm-dd" focus={focus} tid="dlg-date" icon="calendar" dirLtr />
      <DialogButtons okLabel={s.tx(L.reopen)} okTid="dlg-reopen" pressed={pressed} />
    </Dialog>
  );
}

const CATEGORIES = ['Signature Mains', 'Small Plates', 'Desserts', 'Beverages', 'Special Room Services'];

/**
 * "New discount code" drawer.
 * st = { open, scroll, code, quick, desc, value, typeOpen, scope, scopeOpen, catOpen, category, min, max, expires,
 *        caption, focus: 'code'|'desc'|'value'|'min'|'max'|'expires'|'caption', ready, pressed }
 */
export function CodeDrawer({ st }) {
  const s = useStage();
  const f = (k) => st.focus === k;
  const scopeLabel = { whole: L.scopeWhole, category: L.scopeCategory, item: L.scopeItem }[st.scope || 'whole'];
  const grid = [
    <USelect key="t" label={s.tx(L.type)} value={s.tx(L.typePct)} tid="cd-type" open={st.typeOpen || 0} options={[s.tx(L.typePct), s.tx(L.typeFixed)]} chosen={0} optionTid="type-opt" />,
    <UInput key="v" label={s.tx(L.value)} value={st.value} focus={f('value')} tid="cd-value" bold dirLtr />,
    <USelect
      key="sc" label={s.tx(L.scope)} value={s.tx(scopeLabel)} tid="cd-scope" open={st.scopeOpen || 0}
      options={[s.tx(L.scopeWhole), s.tx(L.scopeCategory), s.tx(L.scopeItem)]} chosen={{ whole: 0, category: 1, item: 2 }[st.scope || 'whole']} optionTid="scope-opt"
    />,
  ];
  if (st.scope === 'category') {
    grid.push(
      <USelect key="cat" label={s.tx(L.category)} value={st.category || s.tx(L.choose)} tid="cd-category" open={st.catOpen || 0} options={[s.tx(L.choose), ...CATEGORIES]} chosen={st.category ? 3 : 0} optionTid="cat-opt" />,
    );
  }
  const minLabel = <>{s.tx(L.minOrder)} (<RialMini />)</>;
  grid.push(
    <UInput key="m" label={minLabel} value={st.min} focus={f('min')} tid="cd-min" bold dirLtr />,
    <UInput key="x" label={s.tx(L.maxUses)} value={st.max} focus={f('max')} tid="cd-max" bold dirLtr />,
    <UInput key="s" label={s.tx(L.starts)} value="" placeholder="yyyy-mm-dd" icon="calendar" tid="cd-starts" dirLtr />,
    <UInput key="e" label={s.tx(L.expires)} value={st.expires} placeholder="yyyy-mm-dd" focus={f('expires')} icon="calendar" tid="cd-expires" dirLtr />,
  );
  const captionPh = st.value ? `${s.tx(L.captionPh)} ${st.value}%` : s.tx(L.captionPh);
  return (
    <SideDrawer open={st.open} scroll={st.scroll || 0}>
      <div style={{ ...display(s.ar, 24, 400), marginBottom: 18 }}>{s.tx(L.newCodeTitle)}</div>
      <FLabel>{s.tx(L.code)}</FLabel>
      <div style={{ display: 'flex', gap: 8, alignItems: 'flex-end', marginBottom: st.quick ? 0 : 14 }}>
        <UInput value={st.code} focus={f('code')} tid="cd-code" bold dirLtr style={{ flex: 1, marginBottom: 0 }} />
        <Btn tid="cd-generate" style={{ height: 40, width: 99 }}>{s.tx(L.generate)}</Btn>
      </div>
      {st.quick && <Hint note style={{ marginBottom: 14 }}><span ref={s.target('cd-note')}>{s.tx(L.quickNote)}</span></Hint>}
      <UInput label={s.tx(L.description)} value={st.desc} focus={f('desc')} tid="cd-desc" />
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', columnGap: 18 }}>{grid}</div>
      <div style={{ display: 'flex', gap: 14, alignItems: 'center', borderTop: `1px solid ${C.border}`, paddingTop: 14, marginTop: 4, marginBottom: 14 }}>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 13, color: C.ink }}>{s.tx(L.quick)}</div>
          <div style={{ ...caps(s.ar, 10), color: C.muted, lineHeight: 1.5, marginTop: 3 }}>{s.tx(L.quickHint)}</div>
        </div>
        <Checkbox checked={st.quick} tid="cd-quick" />
      </div>
      {st.quick && (
        <UInput label={s.tx(L.caption)} value={st.caption} placeholder={captionPh} focus={f('caption')} tid="cd-caption" help={<Hint>{s.tx(L.captionHint)}</Hint>} />
      )}
      <Btn kind={st.ready ? 'primary' : 'disabled'} size="lg" full tid="cd-create" pressed={st.pressed} style={{ marginTop: 6 }}>{s.tx(L.createCode)}</Btn>
      <Btn size="lg" full style={{ marginTop: 10 }}>{s.tx(L.close)}</Btn>
    </SideDrawer>
  );
}

function RialMini() {
  return (
    <svg width="16" height="8" viewBox="0 0 60 30" fill="currentColor" style={{ display: 'inline-block', verticalAlign: 'middle' }} aria-label="OMR">
      <path d="M21 18C20 13 20 8 22.5 5 25 2 28 1 30.5 1 35 1 39 4 39 8c0 3-1 5-2 7-1-3-4-5-8-5-3 0-5 1-5 3 0 2 1 4 1.5 5z" />
      <path d="M7 18h51l-1 4H6zM3 25h53l-2 4H1zM22 22h10l4 3H26z" />
    </svg>
  );
}
export { RialMini };

// ---------------------------------------------------------------- seasonal offers

export const NATIONAL_DAY = { name: 'National Day', caption: L.offAllMenu20, dates: '2026-12-02 → 2026-12-20', badge: 'left' };
export const KARAK_WEEK = { name: 'Winter Karak Week', caption: L.offAllMenu15, dates: '2027-01-05 → 2027-01-11', badge: 'scheduled' };

function OfferCard({ o, fade = 1, tidEnd, tid }) {
  const s = useStage();
  const badge = {
    left: <Tag tone="green">{s.tx(L.daysLeft18)}</Tag>,
    scheduled: <Tag tone="amber">{s.tx(L.scheduled)}</Tag>,
    ended: <Tag tone="red">{s.tx(L.ended)}</Tag>,
  }[o.badge];
  return (
    <div ref={s.target(tid)} style={{ background: C.surface, border: `1px solid ${C.border}`, borderRadius: 4, overflow: 'hidden', opacity: (o.badge === 'ended' ? 0.55 : 1) * fade }}>
      {o.banner && <BannerArt height={110} />}
      <div style={{ padding: '14px 16px 16px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
          <span style={{ flex: 1, fontSize: 15, fontWeight: 600 }}>{o.name}</span>
          {badge}
        </div>
        <div style={{ ...caps(s.ar, 10), color: C.muted }}>{s.tx(o.caption)}</div>
        <div dir="ltr" style={{ ...caps(false, 10), color: C.muted, marginTop: 4, textAlign: s.ar ? 'right' : 'left' }}>{o.dates}</div>
        {o.badge === 'left' && (
          <div style={{ marginTop: 10 }}><Btn kind="link" tid={tidEnd} style={{ ...caps(s.ar), color: C.accentSoft }}>{s.tx(L.endNow)}</Btn></div>
        )}
      </div>
    </div>
  );
}

/** cards: [{…offer, fade}] — empty list shows the empty state. */
export function SeasonalView({ cards = [] }) {
  const s = useStage();
  return (
    <>
      <HeadAction><Btn kind="primary" size="lg" tid="new-offer" style={{ width: 125 }}>{s.tx(L.newOffer)}</Btn></HeadAction>
      {cards.length === 0 ? (
        <div style={{ textAlign: 'center', paddingTop: 30, fontFamily: s.ar ? F.ar : F.display, fontStyle: s.ar ? 'normal' : 'italic', fontSize: s.ar ? 15 : 19, color: C.muted }}>
          {s.tx(L.noSeasonal)}
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: s.phone ? '1fr' : 'repeat(3, 1fr)', gap: 16 }}>
          {cards.map((o, i) => <OfferCard key={o.name} o={o} fade={o.fade ?? 1} tidEnd={`end-now-${i}`} tid={`offer-${i}`} />)}
        </div>
      )}
    </>
  );
}

/**
 * "New seasonal offer" drawer.
 * st = { open, scroll, name, nameAr, type: 'pct'|'fixed'|'bogo'|'free', typeOpen, value, starts, ends, focus, upload (0→1), ready, pressed }
 */
export function SeasonalDrawer({ st }) {
  const s = useStage();
  const f = (k) => st.focus === k;
  const types = [L.sPercentage, L.sFixed, L.sBogo, L.sFree];
  const ti = { pct: 0, fixed: 1, bogo: 2, free: 3 }[st.type || 'pct'];
  const bannerOnly = ti >= 2;
  return (
    <SideDrawer open={st.open} scroll={st.scroll || 0}>
      <div style={{ ...display(s.ar, 24, 400), marginBottom: 18 }}>{s.tx(L.newSeasonalTitle)}</div>
      <UInput label={s.tx(L.name)} value={st.name} focus={f('name')} tid="so-name" />
      <UInput label={s.tx(L.nameAr)} value={st.nameAr} focus={f('nameAr')} tid="so-name-ar" />
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', columnGap: 18 }}>
        <USelect label={s.tx(L.type)} value={s.tx(types[ti])} tid="so-type" open={st.typeOpen || 0} options={types.map((t) => s.tx(t))} chosen={ti} optionTid="so-type-opt" />
        <UInput label={s.tx(L.value)} value={st.value} focus={f('value')} tid="so-value" bold dirLtr />
        <USelect label={s.tx(L.scope)} value={s.tx(L.scopeWhole)} tid="so-scope" />
        <div />
        <UInput label={s.tx(L.starts)} value={st.starts} placeholder="yyyy-mm-dd" focus={f('starts')} icon="calendar" tid="so-starts" dirLtr />
        <UInput label={s.tx(L.ends)} value={st.ends} placeholder="yyyy-mm-dd" focus={f('ends')} icon="calendar" tid="so-ends" dirLtr />
      </div>
      <Hint note style={{ marginTop: 0, marginBottom: 16 }}>
        <span ref={s.target('so-help')}>{s.tx(bannerOnly ? L.seasonalBannerOnly : L.seasonalApplies)}</span>
      </Hint>
      <FLabel>{s.tx(L.banner)}</FLabel>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 18 }}>
        <Btn tid="so-upload" style={{ height: 40 }}>{s.tx(st.upload > 0 && st.upload < 1 ? L.uploading : L.upload)}</Btn>
        {st.upload >= 1 && <BannerArt height={40} style={{ width: 120, borderRadius: 2 }} />}
      </div>
      <Btn kind={st.ready ? 'primary' : 'disabled'} size="lg" full tid="so-create" pressed={st.pressed}>{s.tx(L.createOffer)}</Btn>
      <Btn size="lg" full style={{ marginTop: 10 }}>{s.tx(L.close)}</Btn>
    </SideDrawer>
  );
}

export function EndOfferDialog({ open, pressed }) {
  const s = useStage();
  return (
    <Dialog open={open} width={380}>
      <DialogTitle>{s.tx(L.endTitle)}</DialogTitle>
      <div style={{ fontSize: 13, color: C.ink2, lineHeight: 1.6 }}>{s.tx(L.endBody)}</div>
      <DialogButtons okLabel={s.tx(L.endOffer)} okTid="dlg-end" pressed={pressed} />
    </Dialog>
  );
}

// ---------------------------------------------------------------- pairings

export const DISHES = ['Saffron Chicken Machboos', 'Roasted Garlic Hummus', 'Saffron Milk Cake', 'Saffron Karak', 'Spanish Latte'];
export const PAIR_MACHBOOS = { from: 'Saffron Chicken Machboos', to: 'Saffron Karak', label: 'Complete it with Saffron Karak' };
export const PAIR_CAKE = { from: 'Saffron Milk Cake', to: 'Spanish Latte', label: 'Lovely with a Spanish Latte' };

/** form = { whenOpen, when, suggestOpen, suggest, label, labelFocus, ready, pressed } · list = [{…pair, fade}] */
export function PairingsView({ form, list }) {
  const s = useStage();
  const formCard = (
    <div style={{ width: s.phone ? '100%' : 380, flex: 'none', background: C.surface, border: `1px solid ${C.border}`, borderRadius: 4, padding: '24px 24px 24px' }}>
      <div style={{ fontSize: s.ar ? 15 : 17, lineHeight: 1.5, marginBottom: 18 }}>{s.tx(L.pairIntro)}</div>
      <FLabel>{s.tx(L.whenCart)}</FLabel>
      <div style={{ display: 'flex', gap: 6 }}>
        <USelect boxed value={s.tx(L.pItem)} tid="pr-kind" style={{ width: 110, flex: 'none' }} />
        <USelect
          boxed value={form.when || s.tx(L.choose)} tid="pr-when" open={form.whenOpen || 0}
          options={DISHES} chosen={form.when ? DISHES.indexOf(form.when) : -1} optionTid="when-opt" style={{ flex: 1 }}
        />
      </div>
      <FLabel style={{ marginTop: 4 }}>{s.tx(L.suggest)}</FLabel>
      <USelect
        boxed value={form.suggest || s.tx(L.choose)} tid="pr-suggest" open={form.suggestOpen || 0}
        options={DISHES} chosen={form.suggest ? DISHES.indexOf(form.suggest) : -1} optionTid="sug-opt"
      />
      <UInput label={s.tx(L.labelOpt)} value={form.label} placeholder={s.tx(L.pairsWith)} focus={form.labelFocus} tid="pr-label" style={{ marginTop: 4, marginBottom: 20 }} />
      <Btn kind={form.ready ? 'primary' : 'disabled'} size="lg" full tid="pr-create" pressed={form.pressed}>{s.tx(L.createPairing)}</Btn>
    </div>
  );
  const rows = (
    <div style={{ flex: 1, minWidth: 0 }}>
      {list.map((p, i) => (
        <div key={p.from} ref={s.target(`pair-${i}`)} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '12px 0', borderBottom: `1px solid ${C.border}`, opacity: p.fade ?? 1, background: p.fresh ? C.tint : 'transparent' }}>
          <div style={{ flex: 1, minWidth: 0, fontSize: 13, lineHeight: 1.6 }}>
            {p.from} <span style={{ color: C.muted }}>{s.ar ? '←' : '→'}</span> <span style={{ color: C.accentSoft }}>{p.to}</span>{' '}
            <span style={{ fontSize: 11, color: C.muted, whiteSpace: 'nowrap' }}>“{p.label}”</span>
          </div>
          <Btn kind="link" tid={`pair-remove-${i}`} style={{ ...caps(s.ar), color: C.accentSoft }}>{s.tx(L.remove)}</Btn>
        </div>
      ))}
    </div>
  );
  return (
    <div style={{ display: 'flex', flexDirection: s.phone ? 'column' : 'row', gap: s.phone ? 20 : 24, alignItems: 'flex-start' }}>
      {formCard}
      {rows}
    </div>
  );
}
