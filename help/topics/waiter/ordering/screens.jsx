// Ordering screens of the Waiter app: Orders tab (ready at the pass), Menu tab, other-system sheet.
import { C, F, Money, Rial } from '../../../ui/kit.jsx';
import { useStage } from '../../../ui/stage.jsx';
import { MENU_LIST } from '../common/data.js';
import { W, fill } from '../common/labels.js';
import { Badge, Card, Sheet, WBtn, WShell, disp, lab, prose, ui } from '../common/shell.jsx';

/* ───────────── Orders tab: what the kitchen has ready ───────────── */

/** o: { n, kot, no, when, lines: [{ name, qty, served }], gone } */
export function ReadyCard({ o, tidKey, pressed }) {
  const s = useStage();
  return (
    <Card edge={C.success} tid={`ready-${tidKey}`} style={{ padding: '8px 16px', display: 'flex', flexDirection: 'column' }}>
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 8 }}>
        <strong style={{ fontFamily: F.display, fontSize: 24, fontWeight: 400, lineHeight: 1, paddingTop: 6 }}>{o.n}</strong>
        <span dir="ltr" style={{ ...lab(false), color: C.muted, textAlign: 'end', lineHeight: 1.6 }}>
          {o.kot} · {o.no}
          <span style={{ display: 'block' }}>{o.when}</span>
        </span>
      </div>
      <div style={{ margin: '8px 0' }}>
        {o.lines.map((l, i) => (
          <div key={i} ref={s.target(`line-${tidKey}-${i}`)} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8, padding: '5px 0', borderBottom: `1px solid ${C.border}` }}>
            <span dir="auto" style={{ ...ui(false, 13), color: l.served ? C.muted : C.ink, textDecoration: l.served ? 'line-through' : 'none' }}>{l.qty}× {l.name}</span>
            <span style={{ ...lab(false), color: l.served ? C.success : C.muted }}>{l.served ? '✓' : s.tx(W.serve)}</span>
          </div>
        ))}
      </div>
      <WBtn kind="primary" h={40} tid={`deliver-${tidKey}`} pressed={pressed} style={{ width: '100%' }}>{s.tx(W.deliver)}</WBtn>
    </Card>
  );
}

export function OrdersTab({ cards, badge, glowNav, empty }) {
  const s = useStage();
  return (
    <WShell tab="orders" badge={badge} navGlow={glowNav}>
      {empty ? (
        <p style={{ textAlign: 'center', marginTop: 32, ...prose(s.ar, 20) }}>{s.tx(W.nothingAtPass)}</p>
      ) : (
        <div style={{ display: 'grid', gap: 12 }}>
          {cards.map((c) => (
            <div key={c.o.n} style={{ opacity: c.fade ?? 1, transform: `scale(${0.96 + 0.04 * (c.fade ?? 1)})`, height: c.collapse != null ? c.collapse : undefined, overflow: 'hidden' }}>
              <ReadyCard o={c.o} tidKey={c.o.n} pressed={c.pressed} />
            </div>
          ))}
        </div>
      )}
    </WShell>
  );
}

/* ───────────── Menu tab (with the other-system button on top) ───────────── */

export function MenuTab({ osys = true, today, todayOpen, rowGlow }) {
  const s = useStage();
  return (
    <WShell tab="menu">
      {osys && (
        <WBtn tid="osys-btn" style={{ width: '100%', marginBottom: 16 }}>{s.tx(W.osysNewNamed)}</WBtn>
      )}
      {today && (
        <div style={{ marginBottom: 16 }}>
          <div ref={s.target('osys-today')} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', minHeight: 44, padding: '0 12px', background: C.surface, border: `1px solid ${C.border}`, borderRadius: todayOpen ? '4px 4px 0 0' : 4 }}>
            <span style={{ ...lab(s.ar) }}>{fill(s.tx(W.osysTodayNamed), { n: 1 })}</span>
            <span style={{ color: C.muted, transform: todayOpen ? 'rotate(180deg)' : 'none' }}>▾</span>
          </div>
          {todayOpen && (
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12, minHeight: 52, padding: '8px 12px', border: `1px solid ${C.border}`, borderTop: 'none', borderRadius: '0 0 4px 4px', background: rowGlow ? C.tint : 'transparent' }}>
              <span style={{ minWidth: 0 }}>
                <span style={{ display: 'block', ...ui(false, 13) }} dir="ltr">Talabat #48213</span>
                <span style={{ ...lab(false), color: C.muted }} dir="ltr">9:05 pm · {s.tx(W.staff)}</span>
              </span>
              <span style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <Money v={7.245} size={13} weight={600} />
                <Badge tone="preparing">{s.tx(W.statusPreparing)}</Badge>
              </span>
            </div>
          )}
        </div>
      )}
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 16 }}>
        <div style={{ flex: 1, height: 50, borderBottom: `1px solid ${C.strong}`, display: 'flex', alignItems: 'center', ...ui(s.ar, 16), color: C.muted }}>{s.tx(W.searchPlaceholder)}</div>
        <span style={{ width: 44, height: 48, display: 'grid', placeItems: 'center', border: `1px solid ${C.strong}`, borderRadius: 2 }}>
          <svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke={C.ink} strokeWidth="1.6"><rect x="3" y="3" width="6" height="6" rx="1" /><rect x="11" y="3" width="6" height="6" rx="1" /><rect x="3" y="11" width="6" height="6" rx="1" /><rect x="11" y="11" width="6" height="6" rx="1" /></svg>
        </span>
      </div>
      {MENU_LIST.map((g) => (
        <div key={g.cat} style={{ marginBottom: 12 }}>
          <div style={{ fontFamily: F.display, fontSize: 20, fontWeight: 300, margin: '4px 0 6px' }} dir="auto">{g.cat}</div>
          {g.items.map(([n, p]) => (
            <div key={n} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', height: 38, borderBottom: `1px solid ${C.border}` }}>
              <span style={{ ...ui(false, 13) }} dir="auto">{n}</span>
              <span style={{ fontFamily: F.ui, fontSize: 13, fontWeight: 600 }}>{p.toFixed(3)}</span>
            </div>
          ))}
        </div>
      ))}
    </WShell>
  );
}

/* ───────────── "New Talabat order" sheet ───────────── */

/** st: { open, ref, refFocus, pressed } */
export function OsysSheet({ st }) {
  const s = useStage();
  const blink = st.refFocus && Math.floor(s.frame / 15) % 2 === 0;
  const cap = { ...lab(s.ar), color: C.muted, lineHeight: 1.6 };
  return (
    <Sheet open={st.open} z={40} tid="osys-sheet">
      <div style={{ ...disp(s.ar, 24, 300), margin: '0 0 4px' }}>{s.tx(W.osysTitleNamed)}</div>
      <p style={{ margin: '0 0 16px', ...cap }}>{s.tx(W.osysHint)}</p>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
        <span ref={s.target('osys-chip')} style={{ minHeight: 48, padding: '0 16px', display: 'grid', placeItems: 'center', fontFamily: F.display, fontSize: 17, color: C.base, background: C.ink, border: `1px solid ${C.ink}`, borderRadius: 2 }}>Talabat</span>
      </div>
      <div style={{ ...lab(s.ar), color: C.ink, margin: '24px 0 4px' }}>
        {s.tx(W.osysRef)} <span style={{ color: C.muted }}>· {s.tx(W.osysRefOptional)}</span>
      </div>
      <div ref={s.target('osys-ref')} dir="ltr" style={{ height: 46, borderBottom: `1px solid ${st.refFocus ? C.accentSoft : C.strong}`, display: 'flex', alignItems: 'center', fontFamily: F.ui, fontSize: 16, fontWeight: 600, color: st.ref ? C.ink : C.muted }}>
        {st.ref || '—'}
        {st.refFocus && <span style={{ width: 1.5, height: 18, marginInlineStart: 1, background: blink ? C.ink : 'transparent' }} />}
      </div>
      <p style={{ margin: '4px 0 0', ...cap, fontStyle: 'italic' }}>{s.tx(W.osysRefHint)}</p>
      <div style={{ display: 'flex', gap: 8, marginTop: 24 }}>
        <WBtn flex={1}>{s.tx(W.cancel)}</WBtn>
        <WBtn kind="primary" flex={2} tid="osys-start" pressed={st.pressed}>{s.tx(W.osysStart)}</WBtn>
      </div>
    </Sheet>
  );
}

export { Rial };
