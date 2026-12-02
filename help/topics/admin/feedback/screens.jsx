// Re-created Feedback screen: stat cards, 30-day trend bars, star filter and the guest comments list.
// Demo-restaurant order numbers; comments carry no guest or staff names.
import { AdminShell } from '../../../ui/AdminShell.jsx';
import { Btn, C, F, caps, display } from '../../../ui/kit.jsx';
import { useStage } from '../../../ui/stage.jsx';
import { L } from './labels.js';

const GOLD = 'rgb(201,162,39)';

export const BARS = [
  { day: L.mon, date: '2 Nov', avg: 5.0, n: 2 },
  { day: L.tue, date: '3 Nov', avg: 5.0, n: 4 },
  { day: L.wed, date: '4 Nov', avg: 4.3, n: 3 },
  { day: L.thu, date: '5 Nov', avg: 4.0, n: 4 },
  { day: L.fri, date: '6 Nov', avg: 4.6, n: 5 },
  { day: L.sat, date: '7 Nov', avg: 4.7, n: 3 },
];

export const ROWS = [
  { id: 'a', stars: 4, food: 4, service: 4, order: '#261107-6ADDF1', date: '7 Nov' },
  { id: 'b', stars: 5, food: 5, service: 5, order: '#261107-C88277', table: 'T-8', date: '7 Nov' },
  { id: 'c', stars: 5, food: 5, service: 5, order: '#261106-28B62C', date: '7 Nov', text: 'Ordered from the QR at the table — so easy, and the food came fast.' },
  { id: 'd', stars: 5, food: 5, service: 5, order: '#261106-EEF5A2', table: 'T-4', date: '6 Nov', text: 'أفضل مدفون جربته، شكراً للشيف' },
  { id: 'e', stars: 3, food: 3, service: 4, order: '#261106-23D5CD', date: '6 Nov', text: 'Prawns were a bit overcooked tonight, but the staff were kind about it.' },
  { id: 'f', stars: 5, food: 5, service: 5, order: '#261105-9D5269', table: 'T-1', date: '5 Nov', text: 'The machboos is the best I have had in Muscat.' },
  { id: 'g', stars: 2, food: 2, service: 3, order: '#261105-FD21DE', table: 'T-3', date: '5 Nov', text: 'My machboos arrived cold. They refunded it, which I appreciated.' },
  { id: 'h', stars: 5, food: 5, service: 5, order: '#261102-EB39CC', table: 'T-5', date: '2 Nov', text: 'Curbside pickup was spot on — paid on my phone and the food came straight to the car.' },
];

export function Stars({ n, size = 13, tid }) {
  const s = useStage();
  return (
    <span ref={tid ? s.target(tid) : undefined} dir="ltr" style={{ fontSize: size, letterSpacing: 1, whiteSpace: 'nowrap', lineHeight: 1 }}>
      {[1, 2, 3, 4, 5].map((i) => (
        <span key={i} style={{ color: i <= Math.round(n) ? GOLD : 'rgba(10,8,5,.2)' }}>★</span>
      ))}
    </span>
  );
}

const FILTERS = [
  { id: 'all', label: L.all },
  { id: 5, label: L.f5 },
  { id: 4, label: L.f4 },
  { id: 3, label: L.f3 },
  { id: 2, label: L.f2 },
  { id: 1, label: L.f1 },
];

/** st = { filter ('all' | 1–5), bar (index tapped, -1 none), hiCard, hiRow, scroll } */
export function FeedbackPage({ st }) {
  const s = useStage();
  const phone = s.phone;
  const filter = st.filter ?? 'all';
  const rows = ROWS.filter((r) => filter === 'all' || r.stars === filter);
  const cards = [
    { id: 'overall', label: L.overall, v: '4.5', stars: 4.5 },
    { id: 'food', label: L.food, v: '4.5', stars: 4.5 },
    { id: 'service', label: L.service, v: '4.5', stars: 4.5 },
    { id: 'responses', label: L.responses, v: '24' },
  ];
  const bar = st.bar ?? -1;
  const hov = BARS[bar];
  const capStyle = { ...caps(s.ar, 10), color: C.muted };
  return (
    <AdminShell active="feedback" title={s.tx(L.feedback)} scroll={st.scroll || 0}>
      <div style={{ display: 'grid', gridTemplateColumns: phone ? '1fr' : 'repeat(4, 1fr)', gap: phone ? 16 : 15 }}>
        {cards.map((c) => {
          const hi = st.hiCard === c.id;
          return (
            <div
              key={c.id}
              ref={s.target(`card-${c.id}`)}
              style={{
                height: phone ? 148 : 151, padding: '26px 24px', background: hi ? '#fff' : C.surface, borderRadius: 4,
                border: `1px solid ${hi ? C.accentBorder : C.border}`, boxShadow: hi ? '0 8px 22px -14px rgba(10,8,5,.4)' : 'none',
              }}
            >
              <div style={capStyle}>{s.tx(c.label)}</div>
              <div style={{ fontFamily: F.ui, fontSize: 32, fontWeight: 600, margin: '10px 0 12px', lineHeight: 1.1 }}>{c.v}</div>
              {c.stars && <Stars n={c.stars} />}
            </div>
          );
        })}
      </div>

      <div ref={s.target('trend')} style={{ marginTop: phone ? 40 : 24, padding: '18px 24px 16px', background: C.surface, border: `1px solid ${C.border}`, borderRadius: 4 }}>
        <div ref={s.target('trend-caption')} style={{ display: 'flex', gap: 12, alignItems: 'flex-start', marginBottom: 12 }}>
          <span style={{ ...capStyle, flex: phone ? '0 0 auto' : 1, maxWidth: phone ? 70 : undefined }}>{s.tx(L.last30)}</span>
          {hov ? (
            <span style={{ ...caps(s.ar, 10), color: C.ink, textAlign: 'end', flex: phone ? 1 : undefined }}>
              <bdi>{s.tx(hov.day)} {hov.date}</bdi> · <Stars n={hov.avg} size={11} /> <bdi>{hov.avg.toFixed(1)} {s.tx(L.avg)}</bdi> · <bdi>{hov.n} {s.tx(L.responsesLower)}</bdi>
            </span>
          ) : (
            <span style={{ ...capStyle, textAlign: 'end', flex: phone ? 1 : undefined }}>{s.tx(L.legend)}</span>
          )}
        </div>
        <div style={{ display: 'flex', alignItems: 'flex-end', gap: 4, height: 72 }}>
          {BARS.map((b, i) => (
            <div
              key={i}
              ref={s.target(`bar-${i}`)}
              style={{
                flex: 1, height: (b.avg / 5) * 72, background: C.accent, borderRadius: '2px 2px 0 0',
                opacity: i === bar ? 1 : 0.35 + ((b.n - 2) / 3) * 0.65, outline: i === bar ? `1px solid ${C.ink}` : 'none', outlineOffset: 1,
              }}
            />
          ))}
        </div>
      </div>

      <div ref={s.target('filter-row')} style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: phone ? 32 : 40, marginBottom: 14, flexWrap: 'wrap' }}>
        <span style={{ ...capStyle, marginInlineEnd: 2 }}>{s.tx(L.filter)}</span>
        {FILTERS.map((f) => (
          <Btn key={f.id} kind="tab" active={f.id === filter} tid={`f-${f.id}`} style={{ height: 32, padding: '0 11px', borderColor: f.id === filter ? C.accentBorder : C.strong }}>
            {s.tx(f.label)}
          </Btn>
        ))}
      </div>

      {rows.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '28px 0', fontFamily: s.ar ? F.ar : F.display, fontStyle: s.ar ? 'normal' : 'italic', fontSize: s.ar ? 14 : 17, color: C.muted }}>
          <span ref={s.target('empty')}>{s.tx(L.noneAtRating)}</span>
        </div>
      ) : (
        <div>
          {rows.map((r) => (
            <div
              key={r.id}
              ref={s.target(`row-${r.id}`)}
              style={{
                padding: '14px 10px', margin: '0 -10px', borderBottom: `1px solid ${C.border}`,
                background: st.hiRow === r.id ? C.tint : 'transparent', borderRadius: st.hiRow === r.id ? 2 : 0,
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <span style={{ flex: 1 }}><Stars n={r.stars} tid={`stars-${r.id}`} /></span>
                <span ref={s.target(`meta-${r.id}`)} style={{ ...capStyle, whiteSpace: 'nowrap' }}>
                  <bdi>{r.order}</bdi>{r.table ? <> · <bdi>{r.table}</bdi></> : ''} · <bdi>{r.date}</bdi>
                </span>
              </div>
              <div ref={s.target(`sub-${r.id}`)} style={{ ...capStyle, marginTop: 6, display: 'inline-block' }}>
                <bdi>{s.tx(L.rowFood)} {r.food}★</bdi> · <bdi>{s.tx(L.rowService)} {r.service}★</bdi>
              </div>
              {r.text && (
                <div ref={s.target(`comment-${r.id}`)} dir="auto" style={{ fontSize: phone ? 15 : 17, marginTop: 10, lineHeight: 1.45, textAlign: 'start' }}>
                  “{r.text}”
                </div>
              )}
            </div>
          ))}
          <div style={{ ...capStyle, textAlign: 'center', padding: '18px 0' }}>{s.tx(L.footer).replace('{n}', filter === 'all' ? 24 : rows.length)}</div>
        </div>
      )}
    </AdminShell>
  );
}
