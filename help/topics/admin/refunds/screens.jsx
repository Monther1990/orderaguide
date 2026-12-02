// Re-created Refunds screen: status filters, refunds table, "New refund" drawer, reject panel and
// the printed credit note. Order numbers / reasons of the demo restaurant; nothing personal.
import { AdminShell } from '../../../ui/AdminShell.jsx';
import { Btn, C, F, Rial, Tag, caps, display } from '../../../ui/kit.jsx';
import { useStage } from '../../../ui/stage.jsx';
import { S } from '../../../ui/strings.js';
import { Icon } from '../../../icons.jsx';
import { L, SLIP } from './labels.js';

// ---------------- Data ----------------
export const LIVE_ROWS = [
  { id: 'l1', order: '#261202-DE5261', of: '1.890', date: '2 Dec', amount: '1.890', type: 'full', reason: 'طلب خاطئ — تجربة', status: 'processed', cn: 'CN-NA-000002' },
  { id: 'l2', order: '#261202-995B67', of: '19.530', date: '2 Dec', amount: '2.000', type: 'partial', reason: 'الطبق وصل بارد — تجربة', status: 'processed', cn: 'CN-NA-000001' },
  { id: 'l3', order: '#261105-FD21DE', of: '7.980', date: '5 Nov', amount: '4.725', type: 'partial', reason: 'Machboos reached the table cold — refunded with an apology', status: 'processed' },
];
export const REQ_ROW = { id: 'req', order: '#261202-C3F918', of: '12.600', date: '2 Dec', amount: '2.000', type: 'partial', reason: 'Dish arrived cold', status: 'pending' };
export const P2_ROW = { id: 'p2', order: '#261202-7B90E2', of: '5.250', date: '2 Dec', amount: '5.250', type: 'full', reason: 'Guest left before the food came', status: 'pending' };
export const ORDER_OPTIONS = [
  '#261202-C3F918 · K-31 · NA-000190 · 12.600 · T-4',
  '#261202-7B90E2 · K-30 · NA-000189 · 5.250 · T-2',
  '#261201-55AE10 · K-24 · NA-000181 · 8.400',
];

const TONE = { pending: 'red', approved: 'amber', processed: 'green', rejected: 'red' };
const FILTERS = [
  { id: 'all', label: L.fAll },
  { id: 'pending', label: L.pending },
  { id: 'processed', label: L.processed },
  { id: 'rejected', label: L.rejected },
];

// ---------------- Page ----------------
/**
 * st = { filter, rows, hiRow (row id), pressNew, hscroll (phone: 0→1 table scrolled sideways),
 *        fade: {rowId: opacity} }
 */
export function RefundsPage({ st }) {
  const s = useStage();
  const phone = s.phone;
  const filter = st.filter || 'all';
  // `keep`: a row that just changed status stays (fading) for a moment before it leaves the filter.
  const rows = st.rows.filter((r) => filter === 'all' || r.status === filter || r.keep);
  const filterBtns = FILTERS.map((f) => (
    <Btn
      key={f.id}
      kind="tab"
      active={f.id === filter}
      size={phone ? 'md' : 'lg'}
      tid={`filter-${f.id}`}
      // explicit borderColor: kit Btn mixes border + borderColor, so React drops the colour when a tab turns inactive
      style={{ ...(phone ? { flex: 1, padding: '0 4px' } : { padding: '0 16px' }), borderColor: f.id === filter ? C.accentBorder : C.strong }}
    >
      {s.tx(f.label)}
    </Btn>
  ));
  const newBtn = (
    <Btn kind="primary" size="lg" full={phone} tid="new-refund" pressed={st.pressNew} style={{ padding: '0 26px' }}>
      {s.tx(L.newRefund)}
    </Btn>
  );
  return (
    <AdminShell active="refunds">
      {phone ? (
        <>
          <h1 style={{ margin: '0 0 12px', ...display(s.ar, 30) }}>{s.tx(L.refunds)}</h1>
          <div style={{ display: 'flex', gap: 8, marginBottom: 8 }}>{filterBtns}</div>
          {newBtn}
          <div style={{ height: 24 }} />
        </>
      ) : (
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 24 }}>
          <h1 style={{ margin: 0, flex: 1, ...display(s.ar, 32) }}>{s.tx(L.refunds)}</h1>
          {filterBtns}
          <span style={{ width: 4 }} />
          {newBtn}
        </div>
      )}
      {rows.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '48px 0', fontFamily: s.ar ? F.ar : F.display, fontStyle: s.ar ? 'normal' : 'italic', fontSize: s.ar ? 16 : 20, color: C.muted }}>
          {s.tx(L.emptyStatus).replace('{s}', s.tx(FILTERS.find((f) => f.id === filter).label).toLowerCase())}
        </div>
      ) : (
        <RefundTable rows={rows} st={st} />
      )}
    </AdminShell>
  );
}

function RefundTable({ rows, st }) {
  const s = useStage();
  const phone = s.phone;
  const W = phone
    ? { order: 104, amount: 74, type: 80, reason: 116, status: 124, act: 156 }
    : { order: 160, amount: 86, type: 86, reason: 0, status: 138, act: 166 };
  const inner = phone ? Object.values(W).reduce((a, b) => a + b, 0) + 24 : undefined;
  const view = 358;
  const over = phone ? inner - view : 0;
  const h = st.hscroll || 0;
  const cell = (w, extra) => ({ flex: w ? `0 0 ${w}px` : 1, padding: '0 6px', minWidth: 0, ...extra });
  const head = [
    [W.order, L.colOrder], [W.amount, L.colAmount], [W.type, L.colType], [W.reason, L.colReason], [W.status, L.colStatus], [W.act, null],
  ];
  return (
    <div style={{ maxWidth: 920, background: C.surface, border: `1px solid ${C.border}`, borderRadius: 4, overflow: 'hidden', position: 'relative' }}>
      <div style={{ width: inner, transform: `translateX(${(s.ar ? 1 : -1) * over * h}px)` }}>
        <div style={{ display: 'flex', alignItems: 'center', height: 38, padding: '0 12px', borderBottom: `1px solid ${C.border}` }}>
          {head.map(([w, l], i) => (
            <div key={i} style={{ ...cell(w), ...caps(s.ar), color: C.muted }}>{l ? s.tx(l) : ''}</div>
          ))}
        </div>
        {rows.map((r, ri) => (
          <div
            key={r.id}
            ref={s.target(`row-${r.id}`)}
            style={{
              display: 'flex', alignItems: 'center', minHeight: phone ? 84 : 66, padding: '10px 12px',
              borderBottom: ri < rows.length - 1 ? `1px solid ${C.border}` : 'none',
              background: st.hiRow === r.id ? C.tint : 'transparent', opacity: st.fade?.[r.id] ?? 1,
            }}
          >
            <div style={cell(W.order)}>
              <div dir="ltr" style={{ fontFamily: F.ui, fontSize: 13, fontWeight: 600, textAlign: 'start', overflowWrap: 'anywhere' }}>{r.order}</div>
              <div style={{ ...caps(s.ar, 10), color: C.muted, marginTop: 3 }}>
                <bdi>{s.tx(L.of)} {r.of}</bdi> · <bdi>{r.date}</bdi>
              </div>
            </div>
            <div style={cell(W.amount, { fontFamily: F.ui, fontSize: 13, fontWeight: 600 })}>{r.amount}</div>
            <div style={cell(W.type, { ...caps(s.ar), color: C.muted })}>{s.tx(r.type === 'full' ? L.full : L.partial)}</div>
            <div style={cell(W.reason)}>
              <div dir="auto" style={{ fontSize: 12.5, color: C.ink2, lineHeight: 1.45, textAlign: 'start' }}>{r.reason}</div>
            </div>
            <div ref={s.target(`status-${r.id}`)} style={cell(W.status)}>
              <Tag tone={TONE[r.status]}>{s.tx(L[r.status])}</Tag>
              {r.cn && <div dir="ltr" style={{ ...caps(false, 10), color: C.muted, marginTop: 4, textAlign: 'start' }}>{r.cn}</div>}
            </div>
            <div style={cell(W.act, { display: 'flex', justifyContent: 'flex-end', gap: 14 })}>
              {r.status === 'processed' && r.cn && (
                <Btn kind="accent" size="sm" tid={`print-${r.id}`} pressed={st.pressPrint === r.id}>{s.tx(L.printCn)}</Btn>
              )}
              {r.status === 'pending' && (
                <>
                  <span ref={s.target(`approve-${r.id}`)} style={{ ...caps(s.ar), color: C.success, padding: '6px 0' }}>{s.tx(L.approve)}</span>
                  <span ref={s.target(`reject-${r.id}`)} style={{ ...caps(s.ar), color: C.accentSoft, padding: '6px 0' }}>{s.tx(L.reject)}</span>
                </>
              )}
            </div>
          </div>
        ))}
      </div>
      {phone && (
        <div style={{ height: 6, position: 'relative' }}>
          <div
            style={{
              position: 'absolute', bottom: 1, height: 4, borderRadius: 2, background: 'rgba(10,8,5,.35)', width: (view / inner) * view,
              insetInlineStart: h * (view - (view / inner) * view),
            }}
          />
        </div>
      )}
    </div>
  );
}

// ---------------- Drawers ----------------
/** Right-hand panel (desktop `width`; phone: almost full width, a dimmed strip stays visible). */
export function SideDrawer({ open, width = 400, children }) {
  const s = useStage();
  if (open <= 0) return null;
  const dir = s.ar ? -1 : 1;
  return (
    <div style={{ position: 'absolute', inset: 0, zIndex: 30 }}>
      <div style={{ position: 'absolute', inset: 0, background: C.overlay, opacity: open }} />
      <div
        style={{
          position: 'absolute', top: 0, bottom: 0, insetInlineEnd: 0, width: s.phone ? 'calc(100% - 32px)' : width,
          paddingTop: s.phone ? 44 : 0, background: C.elevated, borderInlineStart: `1px solid ${C.border}`,
          transform: `translateX(${(1 - open) * 100 * dir}%)`, boxShadow: '0 0 40px -10px rgba(10,8,5,.35)',
        }}
      >
        <div style={{ padding: s.phone ? '22px 24px' : '30px 24px' }}>{children}</div>
      </div>
    </div>
  );
}

function DLabel({ children }) {
  const s = useStage();
  return <div style={{ ...caps(s.ar), color: C.ink, marginBottom: 6, display: 'flex', alignItems: 'center', gap: 2 }}>{children}</div>;
}

function Caret({ on }) {
  const s = useStage();
  if (!on) return null;
  const blink = Math.floor(s.frame / 15) % 2 === 0;
  return <span style={{ display: 'inline-block', width: 1.5, height: 17, marginInlineStart: 1, verticalAlign: 'middle', background: blink ? C.ink : 'transparent' }} />;
}

function Area({ label, value, focus, tid, h = 66, ltr }) {
  const s = useStage();
  return (
    <div style={{ marginBottom: 22 }}>
      <DLabel>{label}</DLabel>
      <div
        ref={s.target(tid)}
        style={{
          height: h, paddingTop: h > 50 ? 8 : 0, display: 'flex', alignItems: h > 50 ? 'flex-start' : 'center',
          borderBottom: `1px solid ${focus ? C.accentSoft : C.strong}`, boxShadow: focus ? `0 1px 0 ${C.accentSoft}` : 'none', fontSize: 15,
        }}
      >
        <span dir={ltr ? 'ltr' : 'auto'} style={{ fontFamily: ltr ? F.ui : undefined, flex: 1, textAlign: s.ar ? 'right' : 'left' }}>{value}<Caret on={focus} /></span>
      </div>
    </div>
  );
}

function Radio({ on, label, tid }) {
  const s = useStage();
  return (
    <span ref={s.target(tid)} style={{ display: 'inline-flex', alignItems: 'center', gap: 8, fontSize: 13, color: C.ink2 }}>
      <span style={{ width: 13, height: 13, borderRadius: '50%', border: `1.5px solid ${on ? C.accentSoft : C.strong}`, display: 'grid', placeItems: 'center' }}>
        {on && <span style={{ width: 6, height: 6, borderRadius: '50%', background: C.accentSoft }} />}
      </span>
      <span dir="auto">{label}</span>
    </span>
  );
}

/**
 * st = { open, pickerOpen, query, chosen, partial, amount, amountFocus, reason, reasonFocus, ready, pressed }
 */
export function NewRefundDrawer({ st }) {
  const s = useStage();
  return (
    <SideDrawer open={st.open}>
      <div style={{ ...display(s.ar, 24), marginBottom: 22 }}>{s.tx(L.newRefund)}</div>
      <DLabel>{s.tx(L.paidOrder)}</DLabel>
      <div style={{ position: 'relative', marginBottom: 20 }}>
        <div
          ref={s.target('rf-order')}
          style={{
            display: 'flex', alignItems: 'center', gap: 8, height: 34, padding: '0 12px', background: C.elevated,
            border: `1px solid ${st.pickerOpen > 0.5 ? C.accentSoft : C.strong}`, borderRadius: 2,
          }}
        >
          <span dir={st.chosen ? 'ltr' : undefined} style={{ flex: 1, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', textAlign: 'start', ...(st.chosen ? { fontFamily: F.ui, fontSize: 12, color: C.ink } : { ...caps(s.ar), color: C.ink2 }) }}>
            {st.chosen ? ORDER_OPTIONS[0] : s.tx(L.searchOrder)}
          </span>
          <Icon name="chevron" size={12} style={{ color: C.muted, transform: st.pickerOpen > 0.5 ? 'rotate(180deg)' : undefined }} />
        </div>
        {st.pickerOpen > 0 && (
          <div
            style={{
              position: 'absolute', zIndex: 5, insetInline: 0, top: '100%', marginTop: 2, background: C.elevated, border: `1px solid ${C.border}`,
              borderRadius: 2, boxShadow: '0 12px 28px -12px rgba(10,8,5,.35)', opacity: st.pickerOpen, transform: `translateY(${(1 - st.pickerOpen) * -6}px)`,
            }}
          >
            <div style={{ margin: '6px 6px 0', height: 34, display: 'flex', alignItems: 'center', padding: '0 6px', borderBottom: `1px solid ${C.accentSoft}` }}>
              <span style={st.query ? { fontFamily: F.ui, fontSize: 14 } : { ...caps(s.ar, 13), color: C.muted }}>{st.query || s.tx(L.typeToSearch)}</span>
              <Caret on={st.pickerOpen > 0.9} />
            </div>
            {(st.query ? ORDER_OPTIONS : []).map((o, i) => (
              <div key={o} ref={s.target(`order-opt-${i}`)} dir="ltr" style={{ padding: '10px 12px', fontFamily: F.ui, fontSize: 12, color: C.ink, borderTop: i ? `1px solid ${C.border}` : 'none', textAlign: s.ar ? 'right' : 'left' }}>
                {o}
              </div>
            ))}
            {!st.query && <div style={{ height: 8 }} />}
          </div>
        )}
      </div>
      <div style={{ display: 'flex', gap: 22, marginBottom: 22 }}>
        <Radio on={!st.partial} tid="rf-full" label={st.chosen ? `${s.tx(L.full)} (12.600)` : s.tx(L.full)} />
        <Radio on={st.partial} tid="rf-partial" label={s.tx(L.partial)} />
      </div>
      {st.partial && (
        <Area label={<>{s.tx(L.amount)} (<Rial size={11} />)</>} value={st.amount} focus={st.amountFocus} tid="rf-amount" h={38} ltr />
      )}
      <Area label={s.tx(L.reason)} value={st.reason} focus={st.reasonFocus} tid="rf-reason" />
      <div style={{ display: 'flex', gap: 8, marginTop: 4 }}>
        <Btn size="lg" full>{s.tx(L.cancel)}</Btn>
        <Btn kind={st.ready ? 'primary' : 'disabled'} size="lg" full tid="rf-submit" pressed={st.pressed}>{s.tx(L.requestRefund)}</Btn>
      </div>
    </SideDrawer>
  );
}

/** st = { open, order, reason, reasonFocus, ready, pressed } */
export function RejectDrawer({ st }) {
  const s = useStage();
  return (
    <SideDrawer open={st.open} width={380}>
      <div style={{ ...display(s.ar, 24), marginBottom: 10 }}>
        {s.tx(L.rejectTitle).split('{order}')[0]}
        <span dir="ltr" style={{ unicodeBidi: 'isolate' }}>{st.order}</span>
        {s.tx(L.rejectTitle).split('{order}')[1]}
      </div>
      <div style={{ fontSize: 13, color: C.ink2, marginBottom: 22 }}>{s.tx(L.reasonRecorded)}</div>
      <Area label={s.tx(L.reason)} value={st.reason} focus={st.reasonFocus} tid="rj-reason" />
      <div style={{ display: 'flex', gap: 8, marginTop: 4 }}>
        <Btn size="lg" full>{s.tx(L.back)}</Btn>
        <Btn kind={st.ready ? 'primary' : 'disabled'} size="lg" full tid="rj-submit" pressed={st.pressed}>{s.tx(L.reject)}</Btn>
      </div>
    </SideDrawer>
  );
}

// ---------------- Printed credit note ----------------
/** The bilingual credit-note slip the browser prints. show 0→1, hi = 'total' to mark the totals. */
export function CreditNoteSlip({ show, hi }) {
  const s = useStage();
  if (show <= 0) return null;
  const line = (label, value, opts = {}) => (
    <div style={{ display: 'flex', gap: 12, padding: '3px 0', fontSize: 12, ...(opts.bold ? { fontWeight: 700, fontSize: 13 } : {}) }}>
      <span style={{ flex: 1, color: opts.bold ? C.ink : C.ink2 }}>{label.en}</span>
      <span dir="auto" style={{ fontFamily: F.ui }}>{value}</span>
    </div>
  );
  const rule = <div style={{ borderTop: `1px dashed ${C.strong}`, margin: '8px 0' }} />;
  return (
    <div style={{ position: 'absolute', inset: 0, zIndex: 35, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div style={{ position: 'absolute', inset: 0, background: C.overlay, opacity: show }} />
      <div
        dir="ltr"
        style={{
          position: 'relative', width: s.phone ? 310 : 360, background: '#fff', padding: '22px 24px', borderRadius: 2, fontFamily: F.ui, color: C.ink,
          boxShadow: '0 20px 50px -18px rgba(10,8,5,.6)', opacity: show, transform: `translateY(${(1 - show) * 24}px)`,
        }}
      >
        <div style={{ textAlign: 'center', fontFamily: F.display, fontSize: 20 }}>{S.brand.en}</div>
        <div ref={s.target('slip-head')} style={{ textAlign: 'center', fontSize: 13, fontWeight: 700, letterSpacing: '0.06em', margin: '6px 0 12px' }}>{SLIP.slipTitle.en.split(' · ').map((t, i) => <span key={i}>{i ? ' · ' : ''}<bdi>{t}</bdi></span>)}</div>
        {line(SLIP.cnNo, 'CN-NA-000002')}
        {line(SLIP.date, '02/12/2026')}
        {line(SLIP.originalInvoice, 'NA-000174')}
        {line(SLIP.invoiceDate, '02/12/2026')}
        {line(SLIP.invoiceTotal, '1.890')}
        {line(SLIP.refund, L.full.en)}
        {line(SLIP.slipReason, 'طلب خاطئ — تجربة')}
        {rule}
        <div ref={s.target('slip-total')} style={{ margin: '0 -8px', padding: '2px 8px', borderRadius: 2, background: hi === 'total' ? C.tint : 'transparent', outline: hi === 'total' ? `1px solid ${C.accentBorder}` : 'none' }}>
          {line(SLIP.beforeVat, '1.800')}
          {line(SLIP.vat, '0.090')}
          {line(SLIP.totalRefunded, <span>1.890<Rial size={12} /></span>, { bold: true })}
        </div>
        {rule}
        {line(SLIP.approvedBy, S.user.en)}
        {line(SLIP.verifyCode, '4F7A-91C2')}
        <div style={{ fontSize: 10.5, color: C.muted, textAlign: 'center', marginTop: 10 }}>{SLIP.reducesInvoice.en.replace('{inv}', 'NA-000174')}</div>
      </div>
    </div>
  );
}
