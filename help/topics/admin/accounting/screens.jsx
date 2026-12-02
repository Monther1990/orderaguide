// Re-created Accounting & Tax screen (/accounting, Saffron Table UAT demo data).
import { AdminShell } from '../../../ui/AdminShell.jsx';
import { C, F, caps, display } from '../../../ui/kit.jsx';
import { useStage } from '../../../ui/stage.jsx';
import { RangeBar } from '../analytics/screens.jsx';
import { L } from './labels.js';

const muted = (s, size = 11) => ({ ...caps(s.ar, size), color: C.muted });
const num = (size = 13) => ({ fontFamily: F.ui, fontWeight: 600, fontSize: size, unicodeBidi: 'isolate' });

export function AccountingPage({ scroll = 0, bar, children }) {
  const s = useStage();
  return (
    <AdminShell active="accounting" scroll={scroll}>
      <div style={{ display: 'flex', alignItems: s.phone ? 'stretch' : 'flex-start', flexDirection: s.phone ? 'column' : 'row', gap: s.phone ? 12 : 16, marginBottom: s.phone ? 0 : 18 }}>
        <div style={{ flex: 1 }}>
          <h1 style={{ margin: 0, ...display(s.ar, s.phone ? 30 : 32) }}>{s.tx(L.title)}</h1>
          <div dir="ltr" style={{ ...muted(s, 10), marginTop: 4, textAlign: s.ar ? 'right' : 'left' }}>2026-11-02 → 2026-12-02</div>
        </div>
        {bar}
      </div>
      {children}
    </AdminShell>
  );
}

export function AccountingBar({ fromFocus }) {
  return (
    <RangeBar
      p={{ from: '02/11/2026', to: '02/12/2026', fromActive: fromFocus, toLabel: L.to, d7: L.d7, d30: L.d30, d90: L.d90, exportLabel: L.exportCsv, exportDark: true }}
    />
  );
}

function Card({ children, tid, focus, style }) {
  const s = useStage();
  return (
    <div ref={tid ? s.target(tid) : undefined} style={{ background: C.surface, border: `1px solid ${focus ? C.accentBorder : C.border}`, borderRadius: 4, padding: s.phone ? '20px 22px' : '22px 24px', ...style }}>
      {children}
    </div>
  );
}

function Row({ id, label, value, focus, big, mid, labelColor, valueColor, sentence }) {
  const s = useStage();
  return (
    <div ref={s.target(`r-${id}`)} style={{ display: 'flex', alignItems: 'center', minHeight: big ? 44 : 34, padding: '0 6px', margin: '0 -6px', borderRadius: 2, background: focus === id ? C.tint : 'transparent' }}>
      <span style={{ flex: 1, ...(sentence ? { fontFamily: s.ar ? F.ar : F.ui, fontSize: big ? 17 : 15, color: C.ink } : { ...caps(s.ar, 11), color: labelColor || C.ink2 }) }}>{s.tx(label)}</span>
      <span dir="ltr" style={{ ...num(big ? 20 : mid ? 13 : 13), color: valueColor || C.ink }}>{value}</span>
    </div>
  );
}

const hair = <div style={{ height: 1, background: C.strong, margin: '6px 0' }} />;

/** st = { focus: rowId | 'methods' | 'vat', mfocus: methodIndex, share: bool } */
export function AccountingView({ st }) {
  const s = useStage();
  const f = st.focus;
  const methods = [
    [L.mCash, '111', '30%', '1833.510'],
    [L.mQr, '111', '30%', '1840.335'],
    [L.mCard, '135', '38%', '2336.149'],
    [L.mCredit, '9', '2%', '124.845'],
  ];
  const summary = (
    <Card tid="card-summary">
      <div style={{ ...muted(s, 10), marginBottom: 14 }}>{s.tx(L.paidOrders)}</div>
      <Row id="gross" label={L.gross} value="5847.500" focus={f} />
      <Row id="discounts" label={L.discounts} value="-27.550" focus={f} valueColor={C.muted} labelColor={C.muted} />
      {hair}
      <Row id="net" label={L.net} value="5819.950" focus={f} sentence />
      <Row id="service" label={L.service} value="0.000" focus={f} />
      <Row id="vat" label={L.vat} value="290.999" focus={f} labelColor={C.accentSoft} />
      <Row id="tips" label={L.tips} value="22.000" focus={f} />
      {hair}
      <Row id="total" label={L.totalCollected} value="6132.949" focus={f} sentence big />
    </Card>
  );
  const cellW = s.phone ? [0, 44, 56, 86] : [0, 72, 80, 120];
  const mcell = (i, c, extra) => (
    <div key={i} style={{ flex: cellW[i] ? `0 0 ${cellW[i]}px` : 1, minWidth: 0, padding: '0 6px', textAlign: 'center', borderInlineStart: i ? `1px solid ${C.border}` : 'none', alignSelf: 'stretch', display: 'grid', placeItems: 'center', ...extra }}>{c}</div>
  );
  const byMethod = (
    <Card tid="card-methods" focus={f === 'methods'}>
      <div style={{ ...caps(s.ar, 10), color: C.ink, marginBottom: 14 }}>{s.tx(L.collectedBy)}</div>
      <div style={{ display: 'flex', height: 34, borderBottom: `1px solid ${C.strong}` }}>
        {[L.colMethod, L.colTxn, L.colShare, L.colAmount].map((h, i) => mcell(i, <span style={muted(s, 10)}>{s.tx(h)}</span>))}
      </div>
      {methods.map(([m, txn, share, amt], i) => (
        <div key={i} ref={s.target(`m-${i}`)} style={{ display: 'flex', minHeight: 46, borderBottom: `1px solid ${C.border}`, background: st.mfocus === i ? C.tint : 'transparent' }}>
          {mcell(0, <span style={{ fontSize: s.phone ? 14 : 15, lineHeight: 1.4 }}>{s.tx(m)}</span>)}
          {mcell(1, <b dir="ltr" style={num()}>{txn}</b>)}
          {mcell(2, <span ref={s.target(`share-${i}`)} dir="ltr" style={{ fontSize: 12, color: C.muted, fontFamily: F.ui, padding: '2px 4px', borderRadius: 2, background: st.share ? C.warningTint : 'transparent' }}>{share}</span>)}
          {mcell(3, <b dir="ltr" style={num()}>{amt}</b>)}
        </div>
      ))}
      <div style={{ display: 'flex', minHeight: 44, borderTop: `1px solid ${C.strong}` }}>
        {mcell(0, <b style={{ fontSize: 14, fontWeight: 600 }}>{s.tx(L.total)}</b>)}
        {mcell(1, <b dir="ltr" style={num()}>366</b>)}
        {mcell(2, <b dir="ltr" style={num(12)}>100%</b>)}
        {mcell(3, <b dir="ltr" style={num()}>6134.839</b>)}
      </div>
      <div style={{ ...muted(s, 10), lineHeight: 1.6, marginTop: 16 }}>{s.tx(L.csvNote)}</div>
    </Card>
  );
  const vat = (
    <Card tid="card-vat" focus={f === 'vat'}>
      <div style={{ ...caps(s.ar, 10), color: C.ink, marginBottom: 14 }}>{s.tx(L.vatSummary)}</div>
      <Row id="vout" label={L.vatOut} value="290.999" focus={f} />
      <Row id="vcredit" label={L.vatCredit} value="-0.095" focus={f} labelColor={C.muted} valueColor={C.muted} />
      <Row id="vpurch" label={L.vatPurch} value="-40.848" focus={f} labelColor={C.muted} valueColor={C.muted} />
      <Row id="vexp" label={L.vatExp} value="-2.536" focus={f} labelColor={C.muted} valueColor={C.muted} />
      {hair}
      <Row id="vnet" label={L.vatNet} value="247.520" focus={f} sentence big valueColor={C.accent} />
      <div ref={s.target('vat-note')} style={{ fontFamily: s.ar ? F.ar : F.ui, fontSize: 11, color: C.muted, lineHeight: 1.6, marginTop: 10, padding: '2px 4px', margin: '10px -4px 0', borderRadius: 2, background: f === 'note' ? C.tint : 'transparent' }}>{s.tx(L.vatNote)}</div>
    </Card>
  );
  if (s.phone) return <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>{summary}{byMethod}{vat}</div>;
  return (
    <div style={{ display: 'grid', gridTemplateColumns: '400px 1fr', gap: 16, alignItems: 'start' }}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 30 }}>{summary}{vat}</div>
      {byMethod}
    </div>
  );
}
