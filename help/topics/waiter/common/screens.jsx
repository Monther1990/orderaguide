// Re-created Waiter screens shared by every waiter topic (Saffron Table UAT demo data).
// Each part takes a small state object and is a pure function of it.
import { C, F, Money, Rial } from '../../../ui/kit.jsx';
import { useStage } from '../../../ui/stage.jsx';
import { DISHES, T1_ORDER } from './data.js';
import { W, fill } from './labels.js';
import { DishPhoto } from './photos.jsx';
import { AMBER_T, Badge, Card, GREEN_T, GuestsIcon, IconBtn, NOTCH, Sheet, SheetFooter, SumRow, WBtn, disp, lab, prose, ui } from './shell.jsx';

const money3 = (v) => v.toFixed(3);

/* ───────────────────────── Tables grid ───────────────────────── */

/** Table card. t: { n, total?, min?, pax?, bill?, calling? } — no total = free. */
export function TableCard({ t, glow = 0, tid }) {
  const s = useStage();
  const busy = t.total != null;
  const edge = t.calling ? C.accent : t.bill ? C.warning : busy ? C.accent : C.border;
  return (
    <Card edge={edge} tid={tid} glow={glow} style={{ padding: 16, minHeight: busy ? 108 : 104, opacity: busy ? 1 : 0.7 }}>
      <div style={{ fontFamily: F.display, fontSize: 28, fontWeight: 400, lineHeight: 1 }}>{t.n}</div>
      {busy ? (
        <>
          <div style={{ marginTop: 6 }}><Money v={t.total} size={13} weight={600} /></div>
          <div style={{ ...lab(s.ar), color: C.muted, marginTop: 2, whiteSpace: 'nowrap', overflow: 'hidden' }}>
            ⏱ {fill(s.tx(W.minutesShort), { n: t.min })}
            {t.pax ? fill(s.tx(W.paxSuffix), { n: t.pax }) : ''}
            {t.bill && <span ref={s.target(`tag-bill-${t.n}`)}>{s.tx(W.dotBill)}</span>}
            {t.calling && <span ref={s.target(`tag-call-${t.n}`)} style={{ color: C.accent }}>{s.tx(W.dotCalling)}</span>}
          </div>
        </>
      ) : (
        <div style={{ ...lab(s.ar), color: C.muted, marginTop: 6 }}>{s.tx(W.free)}</div>
      )}
    </Card>
  );
}

export function TablesGrid({ tables, glow = {} }) {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, alignItems: 'start' }}>
      {tables.map((t) => (
        <TableCard key={t.n} t={t} tid={`table-${t.n}`} glow={glow[t.n] || 0} />
      ))}
    </div>
  );
}

/* ───────────────────────── Table sheet ───────────────────────── */

function Tick({ on, round = 6 }) {
  return (
    <span style={{ width: 20, height: 20, flex: 'none', borderRadius: round, border: `1px solid ${on ? C.ink : C.strong}`, background: on ? C.ink : C.elevated, display: 'grid', placeItems: 'center' }}>
      {on && <svg width="11" height="11" viewBox="0 0 10 10" fill="none" stroke="#fff" strokeWidth="1.8"><path d="M1.5 5.2l2.2 2.2L8.5 2.6" /></svg>}
    </span>
  );
}

/**
 * The sheet that opens when a table is tapped.
 * st: { open, n, mode: 'free' | 'open', pax, order?, paid?: 'cash'|'card', scroll, pressed: 'collect'|'new'|'free'|… }
 */
export function TableSheet({ st }) {
  const s = useStage();
  const o = st.order || T1_ORDER;
  const total = st.mode === 'free' ? 0 : o.total;
  const pr = (k) => st.pressed === k;
  return (
    <Sheet open={st.open} scroll={st.scroll || 0} end={st.end || 0} tid="table-sheet">
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }}>
        <div style={{ fontFamily: F.display, fontSize: 32, fontWeight: 300, lineHeight: 1.1 }}>{st.n}</div>
        <div style={{ paddingTop: 10 }}><Money v={total} size={15} weight={600} /></div>
      </div>
      {st.mode === 'free' ? (
        <>
          <span ref={s.target('seat-guests')} style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '4px 0', ...lab(s.ar), color: C.accentSoft }}>
            <GuestsIcon /> {s.tx(W.seatGuests)}
          </span>
          <p style={{ margin: '22px 0 0', ...prose(s.ar, 20), lineHeight: 1.6 }}>{s.tx(W.tableFreeHint)}</p>
          <WBtn kind="primary" tid="sheet-new-order" h={52} pressed={pr('new')} style={{ width: '100%', marginTop: 48 }}>{s.tx(W.newOrderBtn)}</WBtn>
          <WBtn tid="sheet-close" style={{ width: '100%', marginTop: 8 }}>{s.tx(W.close)}</WBtn>
        </>
      ) : st.mode === 'empty' ? (
        <>
          <span ref={s.target('guests-btn')} style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '4px 0', ...lab(s.ar), color: C.ink2 }}>
            <GuestsIcon /> {fill(s.tx(W.guests), { n: st.pax || 4 })}
          </span>
          <p style={{ margin: '24px 0 0', textAlign: 'center', ...lab(s.ar), textTransform: 'none', letterSpacing: 0, fontStyle: 'italic', color: C.muted }}>{s.tx(W.nothingOrdered)}</p>
          <WBtn kind="primary" h={52} style={{ width: '100%', marginTop: 8 }}>{s.tx(W.freeTable)}</WBtn>
          <WBtn kind="primary" tid="sheet-new-order" h={52} style={{ width: '100%', marginTop: 24 }}>{s.tx(W.newOrderBtn)}</WBtn>
          <div style={{ display: 'flex', gap: 12, marginTop: 8 }}>
            <WBtn flex={1}>{s.tx(W.requestBill)}</WBtn>
            <WBtn tid="sheet-close" flex={1}>{s.tx(W.close)}</WBtn>
          </div>
        </>
      ) : (
        <>
          <span ref={s.target('guests-btn')} style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '4px 0', ...lab(s.ar), color: C.ink2 }}>
            <GuestsIcon /> {fill(s.tx(W.guests), { n: st.pax || 4 })}
          </span>
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: 8, marginTop: 14 }}>
            <Tick />
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ ...ui(false, 13, 600), whiteSpace: 'nowrap' }} dir="ltr">
                {o.no} · <Money v={o.total} size={13} weight={600} />
              </div>
              <div style={{ ...lab(s.ar), color: C.muted, marginTop: 1 }} dir="ltr">{o.kot} · {o.when}</div>
            </div>
            {st.paid ? (
              <span style={{ ...lab(s.ar), color: C.success, paddingTop: 2 }}>{s.tx(st.paid === 'card' ? W.paidCard : W.paidCash)}</span>
            ) : (
              <Badge tone="preparing">{s.tx(W.statusPreparing)}</Badge>
            )}
          </div>
          {o.lines.map((l, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 8, height: 48 }}>
              <Tick round={5} />
              <span style={{ flex: 1, ...ui(false, 13), whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }} dir="auto">1× {l}</span>
              <WBtn h={36} style={{ width: 78, padding: 0 }}>{s.tx(W.served)}</WBtn>
            </div>
          ))}
          <div style={{ height: 1, background: C.border, margin: '14px 0 0' }} />
          <div ref={s.target('bill-totals')} style={{ borderTop: `1px solid ${C.border}`, marginTop: 24, paddingTop: 16 }}>
            <SumRow label={s.tx(W.subtotal)} v={o.sub} />
            <SumRow label={s.tx(W.tax)} v={o.tax} />
            <div style={{ borderTop: `1px solid ${C.border}`, marginTop: 6 }}>
              <SumRow label={s.tx(W.total)} v={o.total} strong />
              {st.paid && <SumRow label={s.tx(W.paid)} v={o.total} />}
              <SumRow label={s.tx(W.outstanding)} v={st.paid ? 0 : o.total} />
            </div>
          </div>
          <div style={{ borderTop: `1px solid ${C.border}`, marginTop: 22, paddingTop: 16 }}>
            <div style={{ ...lab(s.ar), color: C.muted, marginBottom: 6 }}>{s.tx(W.loyalty)}</div>
            <WBtn style={{ width: '100%' }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><rect x="3" y="3" width="7" height="7" /><rect x="14" y="3" width="7" height="7" /><rect x="3" y="14" width="7" height="7" /><path d="M14 14h3v3M21 14v7h-7" /></svg>
              {s.tx(W.scanLoyaltyCard)}
            </WBtn>
            <div style={{ display: 'flex', gap: 8, marginTop: 4 }}>
              <div style={{ flex: 1, height: 50, borderBottom: `1px solid ${C.strong}`, display: 'flex', alignItems: 'center', ...ui(s.ar, 16), color: C.muted }}>{s.tx(W.email)}</div>
              <div style={{ flex: 1, height: 50, borderBottom: `1px solid ${C.strong}`, display: 'flex', alignItems: 'center', ...ui(s.ar, 16, 600), color: C.muted }}>{s.tx(W.phone)}</div>
            </div>
            <div style={{ display: 'flex', gap: 8, marginTop: 6, alignItems: 'center' }}>
              <div style={{ flex: 1, height: 50, borderBottom: `1px solid ${C.strong}`, display: 'flex', alignItems: 'center', ...ui(s.ar, 16), color: C.muted }}>{s.tx(W.nameOptional)}</div>
              <WBtn h={50} style={{ width: 63, padding: 0 }}>{s.tx(W.addBtn)}</WBtn>
            </div>
          </div>
          {st.paid ? (
            <>
              <div ref={s.target('pay-complete')} style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: 52, marginTop: 24, borderRadius: 4, background: GREEN_T, color: C.success, ...lab(s.ar, 11, '0.1em'), fontWeight: 600 }}>
                {s.tx(W.paymentComplete)}
              </div>
              <WBtn kind="primary" tid="free-table" h={52} pressed={pr('free')} style={{ width: '100%', marginTop: 8 }}>{s.tx(W.freeTable)}</WBtn>
              <WBtn h={52} style={{ width: '100%', marginTop: 8 }}>{s.tx(W.newOrderBtn)}</WBtn>
            </>
          ) : (
            <>
              <WBtn kind="primary" tid="collect-btn" h={52} pressed={pr('collect')} style={{ width: '100%', marginTop: 24 }}>
                {s.tx(W.collectLit)} · {money3(o.total)}<Rial size={11} />
              </WBtn>
              <p style={{ margin: '8px 0 0', textAlign: 'center', ...lab(s.ar), color: C.muted }}>{s.tx(W.tickItems)}</p>
              <WBtn tid="sheet-new-order" h={52} pressed={pr('new')} style={{ width: '100%', marginTop: 8 }}>{s.tx(W.newOrderBtn)}</WBtn>
            </>
          )}
          <div style={{ display: 'flex', gap: 12, marginTop: 8 }}>
            {!st.paid && <WBtn tid="request-bill" flex={1} pressed={pr('bill')} style={st.billDone ? { color: C.warning, borderColor: C.warning } : undefined}>{s.tx(W.requestBill)}</WBtn>}
            <WBtn tid="sheet-close" flex={1}>{s.tx(W.close)}</WBtn>
          </div>
          <div style={{ height: 24 }} />
        </>
      )}
    </Sheet>
  );
}

/* ───────────────────────── Guests (seat) sheet ───────────────────────── */

/** st: { open, n, mode: 'seat' | 'how', chosen, details: 0..1, name, phone, hint, pressed } */
export function GuestsSheet({ st }) {
  const s = useStage();
  const seat = st.mode !== 'how';
  return (
    <Sheet open={st.open} z={40} tid="guests-sheet">
      <div style={{ ...lab(s.ar), color: C.muted }}>{fill(s.tx(W.tableNumber), { n: st.n })}</div>
      <div style={{ ...disp(s.ar, 24, 300), margin: '2px 0 16px' }}>{s.tx(seat ? W.seatThisTable : W.howManyGuests)}</div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 8 }}>
        {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((k) => {
          const on = st.chosen === k;
          return (
            <span
              key={k}
              ref={s.target(`pax-${k}`)}
              style={{
                height: 64, display: 'grid', placeItems: 'center', borderRadius: 2, fontFamily: F.display, fontSize: 24,
                border: `1px solid ${on ? C.ink : C.strong}`, background: on ? C.ink : 'transparent', color: on ? C.base : C.ink,
              }}
            >
              {k}
            </span>
          );
        })}
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginTop: 10 }}>
        <span style={{ ...lab(s.ar), color: C.muted }}>{s.tx(W.thirteenOrMore)}</span>
        <span style={{ width: 90, height: 38, borderBottom: `1px solid ${C.strong}`, display: 'grid', placeItems: 'center', color: C.muted, fontWeight: 600 }}>—</span>
      </div>
      {st.details > 0 ? (
        <div style={{ marginTop: 16, opacity: st.details }}>
          <div style={{ ...lab(s.ar), color: C.ink, marginBottom: 2 }}>{s.tx(W.nameOptional)}</div>
          <div ref={s.target('guest-name')} style={{ height: 46, borderBottom: `1px solid ${st.nameFocus ? C.accentSoft : C.strong}`, display: 'flex', alignItems: 'center', ...ui(s.ar, 16) }}>{st.name}</div>
          <div style={{ ...lab(s.ar), color: C.ink, margin: '12px 0 2px' }}>{s.tx(W.phoneOptional)}</div>
          <div style={{ height: 46, borderBottom: `1px solid ${C.strong}`, display: 'flex', alignItems: 'center', ...ui(s.ar, 16) }} dir="ltr">{st.phone}</div>
        </div>
      ) : (
        <div ref={s.target('add-guest')} style={{ display: 'inline-block', padding: '10px 0', ...lab(s.ar), color: C.accentSoft }}>{s.tx(W.addGuestDetails)}</div>
      )}
      {st.hint && <p style={{ margin: '12px 0 0', ...lab(s.ar), textTransform: 'none', letterSpacing: 0, fontStyle: 'italic', color: C.muted }}>{s.tx(W.chooseSeated)}</p>}
      <div style={{ display: 'flex', gap: 8, marginTop: st.hint ? 10 : 22 }}>
        <WBtn flex={1}>{s.tx(seat && !st.hint ? W.skip : W.cancel)}</WBtn>
        <WBtn kind="primary" tid="guests-save" flex={1.6} pressed={st.pressed}>{s.tx(seat ? W.seatTable : W.save)}</WBtn>
      </div>
    </Sheet>
  );
}

/* ───────────────────────── Order builder ───────────────────────── */

function QtyRow({ q, tid }) {
  const box = { flex: 1, height: 40, display: 'grid', placeItems: 'center', border: `1px solid ${C.strong}`, borderRadius: 4, background: C.elevated, fontSize: 18 };
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '0 8px 8px' }}>
      <span style={box}>−</span>
      <span style={{ fontFamily: F.ui, fontWeight: 600, fontSize: 15 }}>{q}</span>
      <span ref={tid} style={box}>+</span>
    </div>
  );
}

export function DishCard({ d, q = 0, tid }) {
  const s = useStage();
  const on = q > 0;
  return (
    <div
      ref={s.target(tid || `dish-${d.id}`)}
      style={{ border: `1px solid ${on ? C.accent : C.border}`, borderRadius: 4, overflow: 'hidden', background: on ? C.tint : C.elevated }}
    >
      <div style={{ position: 'relative', aspectRatio: '4 / 3', background: C.surface }}>
        {d.photo ? (
          <DishPhoto kind={d.photo} />
        ) : (
          <div style={{ position: 'absolute', inset: 0, display: 'grid', placeItems: 'center', fontFamily: F.display, fontSize: 40, color: C.muted }}>{d.name.charAt(0)}</div>
        )}
        {on && (
          <span style={{ position: 'absolute', top: 6, insetInlineEnd: 6, minWidth: 26, height: 26, borderRadius: 13, background: C.accent, color: '#fff', display: 'grid', placeItems: 'center', fontFamily: F.ui, fontSize: 13, fontWeight: 600 }}>{q}</span>
        )}
      </div>
      <div style={{ padding: '8px 10px 4px' }}>
        <div dir="auto" style={{ ...ui(false, 13, on ? 600 : 400), lineHeight: 1.3, height: 34, overflow: 'hidden' }}>{d.name}</div>
        <div style={{ fontFamily: F.ui, fontSize: 11, fontWeight: 600, margin: '2px 0 6px', color: on ? C.accentSoft : C.ink2 }}>{d.price.toFixed(3)}</div>
      </div>
      {on && <QtyRow q={q} tid={s.target(`plus-${d.id}`)} />}
    </div>
  );
}

/**
 * Full-screen "New order" dialog.
 * st: { open, title?, q: {dishId: qty}, count, total, cat (pill index glow), dishes?, pressedBar }
 */
export function Builder({ st }) {
  const s = useStage();
  if (st.open <= 0) return null;
  const list = st.dishes || DISHES.slice(0, 6);
  const cats = [W.allCategories, { en: 'Signature Mains', ar: 'Signature Mains' }, { en: 'Small Plates', ar: 'Small Plates' }, { en: 'Desserts', ar: 'Desserts' }];
  const count = st.count || 0;
  return (
    <div style={{ position: 'absolute', left: 0, right: 0, top: NOTCH, bottom: 0, zIndex: 25, background: C.surface, display: 'flex', flexDirection: 'column', transform: `translateY(${(1 - st.open) * 100}%)` }}>
      <div style={{ padding: '16px 24px 10px', borderBottom: `1px solid ${C.border}` }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 6 }}>
          <div style={{ ...disp(s.ar, 24, 300) }}>{s.tx(W.newOrder)}{st.title ? ` · ${st.title}` : ''}</div>
          <div style={{ display: 'flex', gap: 8 }}>
            <IconBtn>
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6">
                {[3, 8.2, 13.4].flatMap((y) => [3, 8.2, 13.4].map((x) => <rect key={`${x}-${y}`} x={x} y={y} width="3.6" height="3.6" rx="0.8" />))}
              </svg>
            </IconBtn>
            <IconBtn tid="builder-close">✕</IconBtn>
          </div>
        </div>
        <div style={{ height: 48, borderBottom: `1px solid ${C.strong}`, display: 'flex', alignItems: 'center', ...ui(s.ar, 16), color: C.muted }}>{s.tx(W.searchMenu)}</div>
        <div style={{ display: 'flex', gap: 8, marginTop: 8, overflow: 'hidden' }}>
          {cats.map((c, i) => (
            <span
              key={i}
              style={{
                flex: 'none', height: 40, padding: '0 14px', display: 'grid', placeItems: 'center', borderRadius: 8, ...lab(s.ar), ...(s.ar ? { fontSize: 12 } : {}),
                border: `1px solid ${i === 0 ? C.accentBorder : C.strong}`, background: i === 0 ? C.tint : 'transparent', color: i === 0 ? C.accentSoft : C.ink2,
              }}
            >
              {s.tx(c)}
            </span>
          ))}
        </div>
      </div>
      <div style={{ flex: 1, overflow: 'hidden', padding: '16px 24px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, alignItems: 'start', transform: `translateY(${-(st.scroll || 0)}px)` }}>
          {list.map((d) => <DishCard key={d.id} d={d} q={st.q?.[d.id] || 0} />)}
        </div>
      </div>
      <div style={{ padding: '16px 24px 30px', borderTop: `1px solid ${C.border}`, background: C.elevated }}>
        <WBtn kind="primary" tid="review-bar" h={54} disabled={count === 0} pressed={st.pressedBar} style={{ width: '100%', ...(s.ar ? { fontSize: 15 } : { fontSize: 15 }) }}>
          {count === 0 ? s.tx(W.tapDishes) : (
            <>{fill(s.tx(W.reviewBar), { n: count })} {money3(st.total)}<Rial size={14} /></>
          )}
        </WBtn>
      </div>
    </div>
  );
}

/** Dish options sheet (Machboos: Rice Choice). st: { open, chosen: 0|1|-1, pressed } */
export function OptionSheet({ st, d }) {
  const s = useStage();
  const opts = [{ name: 'Saffron Rice' }, { name: 'Brown Rice', add: 0.3 }];
  const price = d.price + (st.chosen === 1 ? 0.3 : 0);
  return (
    <Sheet open={st.open} z={40} pad={0} tid="opt-sheet">
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12, padding: '16px 24px', borderBottom: `1px solid ${C.border}` }}>
        <div style={{ fontFamily: F.display, fontSize: 20, fontWeight: 300, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }} dir="auto">{d.name}</div>
        <IconBtn size={40}>✕</IconBtn>
      </div>
      <div style={{ padding: '16px 24px 22px' }}>
        <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', marginBottom: 6 }}>
          <span style={{ ...lab(s.ar), color: C.ink }} dir="auto">Rice Choice</span>
          <span style={{ ...ui(s.ar, 11, 500), color: C.muted }}>{s.tx(W.optRequired)}</span>
        </div>
        {opts.map((o, i) => {
          const on = st.chosen === i;
          return (
            <div key={i} ref={s.target(`opt-${i}`)} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', minHeight: 48, borderBottom: `1px solid ${C.border}` }}>
              <span style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <span style={{ width: 20, height: 20, borderRadius: '50%', border: `2px solid ${on ? C.accent : C.strong}`, background: on ? C.accent : 'transparent', color: '#fff', display: 'grid', placeItems: 'center', fontSize: 12, boxSizing: 'border-box' }}>{on ? '✓' : ''}</span>
                <span style={{ ...ui(false, 17) }} dir="auto">{o.name}</span>
              </span>
              {o.add && <span style={{ fontFamily: F.ui, fontSize: 13, fontWeight: 600, color: C.ink2 }}>+{o.add.toFixed(3)}</span>}
            </div>
          );
        })}
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '8px 24px 12px', borderTop: `1px solid ${C.border}` }}>
        <IconBtn>−</IconBtn>
        <span style={{ fontFamily: F.ui, fontSize: 20, fontWeight: 600, minWidth: 20, textAlign: 'center' }}>1</span>
        <IconBtn>+</IconBtn>
        <WBtn kind="primary" tid="opt-add" flex={1} pressed={st.pressed}>{s.tx(W.optAdd)} · {money3(price)}<Rial size={11} /></WBtn>
      </div>
    </Sheet>
  );
}

/**
 * Review order sheet. st: { open, title, lines: [{ d, qty, opt, note, noteFocus }], footer: 'new'|'curb'|'osys'|'pay', pressed, glowTotal }
 */
export function ReviewSheet({ st }) {
  const s = useStage();
  const sub = st.lines.reduce((a, l) => a + l.d.price * l.qty, 0);
  const tax = Math.round(sub * 0.05 * 1000) / 1000;
  const total = sub + tax;
  const count = st.lines.reduce((a, l) => a + l.qty, 0);
  const pr = (k) => st.pressed === k;
  return (
    <Sheet open={st.open} z={40} pad={0} maxTop={96} bg={C.surface} tid="review-sheet">
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '14px 24px', borderBottom: `1px solid ${C.border}` }}>
        <div style={{ ...disp(s.ar, 20, 300) }}>{s.tx(st.title || W.reviewOrder)}</div>
        <IconBtn>✕</IconBtn>
      </div>
      <div style={{ padding: '4px 24px 110px' }}>
        {st.body || (
          <>
            {st.lines.map((l, i) => (
              <div key={i} style={{ padding: '14px 0', borderBottom: `1px solid ${C.border}` }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12 }}>
                  <span style={{ ...ui(false, 17), minWidth: 0 }} dir="auto">
                    {l.d.name}
                    {l.opt && <span style={{ display: 'block', ...ui(s.ar, 11, 500), color: C.muted, marginTop: 2 }} dir="auto">{l.opt}</span>}
                  </span>
                  <span style={{ fontFamily: F.ui, fontSize: 17, fontWeight: 600 }}>{(l.d.price * l.qty).toFixed(3)}</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 8 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <IconBtn size={46}>−</IconBtn>
                    <span style={{ fontFamily: F.ui, fontSize: 20, fontWeight: 600, minWidth: 24, textAlign: 'center' }}>{l.qty}</span>
                    <IconBtn size={46}>+</IconBtn>
                  </div>
                  <div style={{ display: 'flex', gap: 6 }}>
                    <WBtn h={46} tid={`hold-${i}`} style={{ padding: '0 12px', ...(s.ar ? {} : { fontSize: 12 }), color: C.ink2 }}>{s.tx(W.hold)}</WBtn>
                    <WBtn h={46} style={{ padding: '0 12px', color: C.accent }}>{s.tx(W.remove)}</WBtn>
                  </div>
                </div>
                <div ref={s.target(`note-${i}`)} style={{ marginTop: 8, height: 44, borderBottom: `1px solid ${l.noteFocus ? C.accentSoft : C.strong}`, display: 'flex', alignItems: 'center', ...ui(s.ar, 13), color: l.note ? C.ink : C.muted }}>
                  {l.note || s.tx(W.kitchenNote)}
                  {l.noteFocus && <span style={{ width: 1.5, height: 16, marginInlineStart: 1, background: Math.floor(s.frame / 15) % 2 ? 'transparent' : C.ink }} />}
                </div>
              </div>
            ))}
            <div style={{ marginTop: 14 }}>
              <SumRow label={s.tx(W.subtotal)} v={sub} />
              <SumRow label={s.tx(W.taxPct)} v={tax} />
              <div ref={s.target('review-total')} style={{ borderTop: `1px solid ${C.border}`, marginTop: 6 }}>
                <SumRow label={s.tx(W.total)} v={total} strong />
              </div>
              {st.footer === 'osys' && (
                <p ref={s.target('osys-paid')} style={{ margin: '8px 0 0', ...ui(s.ar, 11, 500), fontStyle: 'italic', color: C.success }}>
                  {s.tx(W.osysPaidThere)}{st.ref ? ` · ${st.ref}` : ''}
                </p>
              )}
            </div>
          </>
        )}
      </div>
      <SheetFooter>
        {st.footer === 'curb-car' ? (
          <>
            <WBtn h={68} flex={0.9} style={{ padding: '0 6px' }}>{s.tx(W.back)}</WBtn>
            <WBtn h={68} flex={1} tid="pay-later" pressed={pr('later')} style={{ padding: '0 6px' }}>{s.tx(W.payLater)}</WBtn>
            <WBtn kind="primary" h={68} flex={1.9} tid="curb-collect" disabled={!st.ready} style={{ padding: '0 6px' }}>{s.tx(W.collect)} · {total.toFixed(3)}<Rial size={11} /></WBtn>
          </>
        ) : (
          <>
            <WBtn h={68} flex={st.footer === 'new' ? 1 : 1} style={{ padding: '0 6px' }}>{s.tx(W.editOrder)}</WBtn>
            {st.footer === 'new' && (
              <>
                <WBtn h={68} flex={1.6} style={{ padding: '0 6px' }}>{s.tx(W.sendCollect)}</WBtn>
                <WBtn kind="primary" h={68} flex={2} tid="send-btn" pressed={pr('send')} style={{ padding: '0 6px', ...(s.ar ? {} : { fontSize: 13 }) }}>{fill(s.tx(W.sendN), { n: count })}</WBtn>
              </>
            )}
            {st.footer === 'curb' && (
              <WBtn kind="primary" h={68} flex={3} tid="car-step" pressed={pr('car')}>{s.tx(W.carStep)} · {total.toFixed(3)}<Rial size={11} /></WBtn>
            )}
            {st.footer === 'osys' && (
              <WBtn kind="primary" h={68} flex={3} tid="osys-send" pressed={pr('send')}>{s.tx(W.osysSend)} · {total.toFixed(3)}<Rial size={11} /></WBtn>
            )}
          </>
        )}
      </SheetFooter>
    </Sheet>
  );
}
export const orderTotal = (lines) => {
  const sub = lines.reduce((a, l) => a + l.d.price * l.qty, 0);
  return sub + Math.round(sub * 0.05 * 1000) / 1000;
};

/* ───────────────────────── Payment sheet ───────────────────────── */

const KEYS = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '.', '0', '⌫'];

/** st: { open, amount, method: 'cash'|'card', tendered: '20', pressed, pressedKey } */
export function PaySheet({ st }) {
  const s = useStage();
  const t = parseFloat(st.tendered || '');
  const ok = !Number.isNaN(t) && t >= st.amount;
  const change = ok ? t - st.amount : 0;
  const box = { flex: 1, background: C.surface, borderRadius: 4, padding: '10px 12px', minHeight: 80, boxSizing: 'border-box' };
  return (
    <Sheet open={st.open} z={45} tid="pay-sheet">
      <div style={{ position: 'relative' }}>
        <div style={{ width: 36, height: 4, borderRadius: 2, background: C.strong, margin: '-8px auto 0' }} />
        <span style={{ position: 'absolute', top: -14, insetInlineEnd: -6, width: 32, height: 32, borderRadius: '50%', border: `1px solid ${C.border}`, background: C.surface, display: 'grid', placeItems: 'center', color: C.muted, fontSize: 18 }}>×</span>
      </div>
      <div style={{ textAlign: 'center', margin: '18px 0 22px' }}>
        <div style={{ ...lab(s.ar, 11, '0.16em'), color: C.muted, marginBottom: 6 }}>{s.tx(W.collectPayment)}</div>
        <div ref={s.target('pay-amount')} dir="ltr" style={{ fontFamily: F.display, fontSize: 44, fontWeight: 300, lineHeight: 1 }}>
          {st.amount.toFixed(3)} <Rial size={24} color={C.ink2} />
        </div>
      </div>
      <div style={{ display: 'flex', gap: 8, marginBottom: 16 }}>
        {['cash', 'card'].map((m) => {
          const on = st.method === m;
          return (
            <span
              key={m}
              ref={s.target(`pay-${m}`)}
              style={{
                flex: 1, height: 44, display: 'grid', placeItems: 'center', borderRadius: 2, ...lab(s.ar), ...(s.ar ? { fontFamily: F.ui, fontSize: 12, textTransform: 'uppercase' } : {}),
                border: `1px solid ${on ? C.accent : C.strong}`, background: on ? C.tint : 'transparent', color: on ? C.accentSoft : C.ink2,
              }}
            >
              {s.tx(m === 'cash' ? W.cash : W.card)}
            </span>
          );
        })}
      </div>
      {st.method === 'cash' ? (
        <>
          <div style={{ display: 'flex', gap: 12, marginBottom: 8 }}>
            <div ref={s.target('tendered-box')} style={box}>
              <div style={{ ...lab(s.ar), color: C.muted, marginBottom: 4 }}>{s.tx(W.tendered)}</div>
              <div style={{ fontFamily: F.ui, fontSize: 24, fontWeight: 600, color: st.tendered ? (ok ? C.ink : C.accent) : C.muted }}>{st.tendered || '—'}</div>
            </div>
            <div ref={s.target('change-box')} style={{ ...box, boxShadow: st.glowChange ? `0 0 0 2px ${C.success}` : 'none' }}>
              <div style={{ ...lab(s.ar), color: C.muted, marginBottom: 4 }}>{s.tx(W.change)}</div>
              <div style={{ fontFamily: F.ui, fontSize: 24, fontWeight: 600, color: change > 0 ? C.success : C.muted }}>{ok ? change.toFixed(3) : '—'}</div>
            </div>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 6, marginBottom: 8 }}>
            {KEYS.map((k) => (
              <span
                key={k}
                ref={s.target(`key-${k}`)}
                style={{
                  height: 60, display: 'grid', placeItems: 'center', borderRadius: 4, border: `1px solid ${C.border}`,
                  background: st.pressedKey === k ? C.tint : k === '⌫' ? C.base : C.surface, fontFamily: F.ui, fontWeight: 600, fontSize: k === '⌫' ? 20 : 30,
                }}
              >
                {k}
              </span>
            ))}
          </div>
        </>
      ) : (
        <p ref={s.target('card-line')} dir="ltr" style={{ margin: '30px 0 26px', textAlign: 'center', fontFamily: F.display, fontStyle: 'italic', fontSize: 17, lineHeight: 1.5, color: C.ink2 }}>
          {s.tx(W.cardLineA)}{st.amount.toFixed(3)}<Rial size={14} />{s.tx(W.cardLineB)}
        </p>
      )}
      <WBtn kind="primary" tid="pay-collect" h={56} pressed={st.pressed} style={{ width: '100%' }}>
        {s.tx(W.collect)} · {st.amount.toFixed(3)}<Rial size={11} />
      </WBtn>
    </Sheet>
  );
}

export { AMBER_T };
