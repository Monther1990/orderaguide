// Curbside tab of the Waiter app: cars waiting outside, the "Car details" step and the car sheet.
import { C, F, Money, Rial } from '../../../ui/kit.jsx';
import { useStage } from '../../../ui/stage.jsx';
import { W, fill } from '../common/labels.js';
import { Badge, Card, CarIcon, GOLD, Plate, Sheet, SumRow, WBtn, WShell, lab, prose, ui } from '../common/shell.jsx';

/** car: { type, plate, pickup, status: 'open'|'preparing'|'ready' } */
export function CarCard({ car, ring }) {
  const s = useStage();
  const ready = car.status === 'ready';
  return (
    <Card edge={ready ? C.success : C.accent} tid="car-card" ring={ring} style={{ padding: '8px 16px', minHeight: 110, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: C.ink }}>
        <CarIcon />
        <Plate type={car.type} plate={car.plate} />
      </div>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 6 }}>
        <Badge tone={ready ? 'ready' : car.status === 'preparing' ? 'preparing' : 'new'}>
          {s.tx(ready ? W.curbReady : car.status === 'preparing' ? W.curbPreparing : W.curbOpen)}
        </Badge>
        <span style={{ ...lab(false), color: C.muted }}>{car.pickup}</span>
      </div>
    </Card>
  );
}

export function CurbsideTab({ cars = [], ring, cardOpacity = 1 }) {
  const s = useStage();
  return (
    <WShell tab="curbside">
      <WBtn tid="curb-new" style={{ width: '100%', marginBottom: 16 }}>{s.tx(W.curbNewOrder)}</WBtn>
      {cars.length === 0 ? (
        <p ref={s.target('no-cars')} style={{ textAlign: 'center', marginTop: 48, ...prose(s.ar, 20) }}>{s.tx(W.curbNoCars)}</p>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
          {cars.map((c) => (
            <div key={c.pickup} style={{ opacity: cardOpacity }}>
              <CarCard car={c} ring={ring} />
            </div>
          ))}
        </div>
      )}
    </WShell>
  );
}

const CHIPS = ['Toyota', 'Land Cruiser', 'Prado', 'Lexus', 'Nissan', 'Patrol'];

/** Body of the review sheet in its "Car details" step. st: { count, total, plate, plateFocus, type, chip, phoneGlow } */
export function CarDetailsBody({ st }) {
  const s = useStage();
  const field = (label, value, ph, tid, focus, extra) => (
    <div style={{ marginBottom: 14 }}>
      <div style={{ ...lab(s.ar), color: C.ink, marginBottom: 2 }}>{label}</div>
      <div ref={tid ? s.target(tid) : undefined} style={{ height: 48, borderBottom: `1px solid ${focus ? C.accentSoft : C.strong}`, display: 'flex', alignItems: 'center', ...ui(s.ar, 16, value ? 600 : 400), color: value ? C.ink : C.muted, ...extra }}>
        <span dir="ltr">{value || ph}</span>
        {focus && <span style={{ width: 1.5, height: 18, marginInlineStart: 1, background: Math.floor(s.frame / 15) % 2 ? 'transparent' : C.ink }} />}
      </div>
    </div>
  );
  return (
    <div style={{ paddingTop: 14 }}>
      <p style={{ margin: '0 0 16px', ...ui(s.ar, 11, 500), color: C.ink2 }}>
        {fill(s.tx(W.reviewBar), { n: st.count })} {st.total.toFixed(3)}<Rial size={9} />
      </p>
      {field(s.tx(W.curbPlate), st.plate, '12345', 'plate-input', st.plateFocus, { fontFamily: F.ui, fontWeight: 600 })}
      <div style={{ ...lab(s.ar), color: C.ink, marginBottom: 2 }}>{s.tx(W.curbCarType)}</div>
      <div style={{ height: 48, borderBottom: `1px solid ${C.strong}`, display: 'flex', alignItems: 'center', ...ui(false, 16), color: st.type ? C.ink : C.muted }} dir="ltr">
        {st.type || 'Toyota Land Cruiser · white'}
      </div>
      <div style={{ display: 'flex', gap: 8, margin: '8px 0 14px', overflow: 'hidden' }}>
        {CHIPS.map((c, i) => (
          <span key={c} ref={s.target(`chip-${i}`)} style={{ flex: 'none', height: 34, padding: '0 12px', display: 'grid', placeItems: 'center', borderRadius: 999, border: `1px solid ${st.chip === i ? C.ink : C.strong}`, background: st.chip === i ? C.tint : C.surface, ...ui(false, 13), color: C.ink2 }}>{c}</span>
        ))}
      </div>
      {field(s.tx(W.curbCustomerName), '', '', null, false)}
      <div style={{ ...lab(s.ar), color: C.ink, marginBottom: 4 }}>{s.tx(W.curbPhone)}</div>
      <div ref={s.target('car-phone')} style={{ display: 'flex', boxShadow: st.phoneGlow ? `0 0 0 3px ${C.tint}` : 'none' }} dir="ltr">
        <span style={{ width: 60, height: 46, display: 'grid', placeItems: 'center', border: `1px solid ${C.strong}`, borderRadius: '2px 0 0 2px', background: C.surface, fontFamily: F.ui, fontSize: 15, fontWeight: 600, color: C.muted }}>+968</span>
        <span style={{ flex: 1, height: 46, borderBottom: `1px solid ${C.strong}`, display: 'flex', alignItems: 'center', paddingInlineStart: 10, fontFamily: F.ui, fontSize: 16, fontWeight: 600, color: C.muted }}>9XXXXXXX</span>
      </div>
      <p style={{ margin: '4px 0 10px', ...ui(s.ar, 11, 500), color: C.muted, lineHeight: 1.6 }}>{s.tx(W.curbPhoneHint)}</p>
      <div style={{ display: 'flex', gap: 8 }}>
        <WBtn kind="gold" flex={1}>{s.tx(W.curbAddMember)}</WBtn>
        <WBtn style={{ width: 47, padding: 0 }}>⌗</WBtn>
      </div>
    </div>
  );
}

/**
 * Car sheet (tap a car card). st: { open, car, paid, pressed: 'collect'|'delivered' }
 * The order inside: Shuwa + Hammour, 15.540.
 */
export function CarSheet({ st }) {
  const s = useStage();
  const car = st.car;
  const items = [['Slow-Cooked Lamb Shuwa', 6.9], ['Hammour in Spinach Cream', 7.9]];
  return (
    <Sheet open={st.open} z={35} maxTop={120} tid="car-sheet">
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 6 }}>
        <span style={{ color: C.ink }}><CarIcon size={26} /></span>
        <Plate type={car.type} plate={car.plate} large />
        <span style={{ ...lab(false), color: C.muted, marginInlineStart: 'auto' }}>{car.pickup}</span>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12, marginBottom: 12 }}>
        <span style={{ fontFamily: F.display, fontSize: 24 }}>—</span>
        <WBtn kind="gold" h={36} style={{ padding: '0 14px' }}>★ {s.tx(W.loyalty)}</WBtn>
      </div>
      <div style={{ borderBottom: `1px solid ${C.border}`, paddingBottom: 10 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <span dir="ltr" style={{ fontFamily: F.ui, fontSize: 13, fontWeight: 600 }}>
            #261202-8C41D0 · 15.540<Rial size={11} />
            <span style={{ ...lab(s.ar), marginInlineStart: 6, color: st.paid ? C.success : C.warning }}>{s.tx(st.paid ? W.paidTick : W.unpaid)}</span>
          </span>
          <Badge tone="ready">{s.tx(W.statusReady)}</Badge>
        </div>
        <div style={{ ...lab(false), color: C.muted, marginTop: 2 }} dir="ltr">KOT-CS-0007 · 2 Dec, 09:12 pm</div>
        {items.map(([n, p]) => (
          <div key={n} style={{ display: 'flex', justifyContent: 'space-between', padding: '5px 0', ...ui(false, 13) }}>
            <span dir="auto">1× {n}</span>
            <Money v={p} size={13} weight={400} color={C.ink2} />
          </div>
        ))}
        <div style={{ borderTop: `1px dashed ${C.border}`, marginTop: 4, paddingTop: 4 }}>
          <SumRow label={s.tx(W.subtotal)} v={14.8} />
          <SumRow label={s.tx(W.tax)} v={0.74} />
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '2px 0' }}>
            <span style={{ ...lab(s.ar) }}>{s.tx(W.total)}</span>
            <Money v={15.54} size={15} weight={700} />
          </div>
        </div>
        {!st.paid && (
          <div style={{ display: 'flex', gap: 8, marginTop: 8 }}>
            <WBtn h={40} flex={1}>{s.tx(W.splitBill)}</WBtn>
          </div>
        )}
        {st.paid ? (
          <WBtn kind="primary" tid="delivered-btn" pressed={st.pressed === 'delivered'} style={{ width: '100%', marginTop: 8 }}>{s.tx(W.deliveredToCar)}</WBtn>
        ) : (
          <>
            <p ref={s.target('pay-first')} style={{ margin: '6px 0 0', ...lab(s.ar), color: C.warning }}>{s.tx(W.payFirst)}</p>
            <WBtn kind="danger" h={44} style={{ width: '100%', marginTop: 8 }}>{s.tx(W.cancelOrder)}</WBtn>
          </>
        )}
      </div>
      {!st.paid && (
        <WBtn kind="primary" h={50} tid="car-collect" pressed={st.pressed === 'collect'} style={{ width: '100%', marginTop: 20 }}>
          {s.tx(W.collect)} · 15.540<Rial size={11} />
        </WBtn>
      )}
      <div style={{ display: 'flex', gap: 12, marginTop: st.paid ? 20 : 8 }}>
        <WBtn flex={1}>{s.tx(W.close)}</WBtn>
      </div>
    </Sheet>
  );
}

export { GOLD };
