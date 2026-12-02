// Re-created Kitchen zones screens (Saffron Table UAT demo data). Shared by the zones topics.
import { AdminShell } from '../../../ui/AdminShell.jsx';
import { Btn, C, F, Field, Label, caps, display } from '../../../ui/kit.jsx';
import { useStage } from '../../../ui/stage.jsx';
import { DlgBtn, PageHead } from '../tables/parts.jsx';
import { L } from './labels.js';

export const DISHES = [
  'Saffron Chicken Machboos', 'Roasted Garlic Hummus', 'Saffron Milk Cake', 'Saffron Karak', 'Premium Charcoal Service', 'Water Refill',
  'Slow-Cooked Lamb Shuwa', 'Chargrilled Mishkak Platter', 'Hammour in Spinach Cream', 'Grilled Tiger Prawns', 'Shish Taouk Plate',
  'Smoked Beef Ribs', 'Lamb Madfoon', 'Spicy Chicken Masala', 'Saffron Garden Bowl', 'Lamb Sambousek', 'Warm Chocolate Brownie',
  'Strawberry Panna Cotta', 'Spanish Latte', 'Strawberry Mint Cooler',
];

export const HOT = { id: 'hot', name: 'Hot Kitchen', nameAr: 'المطبخ الساخن', color: '#C0392B', items: [0, 6, 7] };
export const GRILL = { id: 'grill', name: 'Grill', nameAr: 'المشاوي', color: '#E67E22', items: [10, 11] };

/** “3 items” — Arabic plural forms as the app writes them (menuItemCount_*). */
export function itemsCount(n) {
  const ar = n === 0 ? 'لا توجد أصناف' : n === 1 ? 'صنف واحد' : n === 2 ? 'صنفان' : n <= 10 ? `${n} أصناف` : `${n} صنفاً`;
  return { en: `${n} ${L.items.en}`, ar };
}

/** st = { zones: [{...zone, appear, printer}], focus, scroll } */
export function ZonesPage({ st = {} }) {
  const s = useStage();
  const zones = st.zones ?? [HOT];
  return (
    <AdminShell active="zones" scroll={st.scroll || 0}>
      <PageHead title={s.tx(L.title)}>
        <Btn kind="primary" size="lg" tid="new-zone" pressed={st.pressedNew} style={{ padding: '0 20px' }}>{s.tx(L.newZone)}</Btn>
      </PageHead>
      {zones.length === 0 ? (
        <div style={{ fontSize: 13, color: C.muted, padding: '8px 0' }}>{s.tx(L.empty)}</div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: s.phone ? '1fr' : 'repeat(3, 1fr)', gap: 14 }}>
          {zones.map((z) => <ZoneCard key={z.id} z={z} focus={st.focus === z.id} />)}
        </div>
      )}
    </AdminShell>
  );
}

function ZoneCard({ z, focus }) {
  const s = useStage();
  const names = z.items.slice(0, 6).map((i) => DISHES[i]);
  const more = z.items.length - names.length;
  return (
    <div
      ref={s.target(`card-${z.id}`)}
      style={{
        padding: '14px 16px', background: C.surface, borderRadius: 4, border: `1px solid ${focus ? C.accentBorder : C.border}`,
        borderInlineStart: `3px solid ${z.color}`, boxShadow: focus ? `0 0 0 3px ${C.tint}` : 'none', opacity: z.appear ?? 1,
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <span style={{ width: 10, height: 10, borderRadius: '50%', background: z.color, flex: 'none' }} />
        <span style={{ flex: 1, fontFamily: s.ar ? F.ar : F.display, fontSize: s.ar ? 15 : 17, fontWeight: s.ar ? 500 : 400 }}>{s.ar ? z.nameAr : z.name}</span>
        <span ref={s.target(`edit-${z.id}`)} style={{ ...caps(s.ar), color: C.muted, padding: '2px 4px' }}>{s.tx(L.edit)}</span>
        <span ref={s.target(`remove-${z.id}`)} style={{ ...caps(s.ar), color: C.accent, padding: '2px 4px' }}>{s.tx(L.remove)}</span>
      </div>
      {z.printer && (
        <div ref={s.target(`printer-${z.id}`)} dir="ltr" style={{ fontSize: 11, color: C.muted, marginTop: 6, textAlign: s.ar ? 'right' : 'left', opacity: z.printerIn ?? 1 }}>
          {L.printer.en} {z.printer}
        </div>
      )}
      <div style={{ ...caps(s.ar, 10), color: C.muted, marginTop: 8 }}>{s.tx(itemsCount(z.items.length))}</div>
      <div style={{ fontSize: 12.5, color: C.ink2, lineHeight: 1.6, marginTop: 4 }}>
        {names.join(' · ')}
        {more > 0 ? ` · +${more} more` : ''}
      </div>
    </div>
  );
}

/**
 * New / Edit zone drawer (right side, 420px; on phone leaves a 40px strip).
 * st = { open, title, name, nameFocus, nameAr, nameArFocus, color, picker, printer, printerFocus,
 *        checked: [indices], listScroll, ready, saveLabel, pressed }
 */
export function ZoneDrawer({ st }) {
  const s = useStage();
  if (st.open <= 0) return null;
  const dir = s.ar ? -1 : 1;
  const checked = st.checked || [];
  return (
    <div style={{ position: 'absolute', inset: 0, zIndex: 30 }}>
      <div style={{ position: 'absolute', inset: 0, background: C.overlay, opacity: st.open * 0.6 }} />
      <div
        style={{
          position: 'absolute', top: 0, bottom: 0, insetInlineEnd: 0, width: s.phone ? 350 : 420, background: C.elevated,
          display: 'flex', flexDirection: 'column', transform: `translateX(${(1 - st.open) * 100 * dir}%)`, boxShadow: '0 0 40px -10px rgba(10,8,5,.35)',
        }}
      >
        <div style={{ padding: s.phone ? '58px 22px 10px' : '24px 24px 10px', ...display(s.ar, 24, 300) }}>{st.title}</div>
        <div style={{ flex: 1, overflow: 'hidden', padding: '8px 24px 0' }}>
          <Field label={s.tx(L.name)} value={st.name} focus={st.nameFocus} tid="zd-name" style={{ marginBottom: 12 }} />
          <div style={{ marginBottom: 12 }}>
            <Label>{s.tx(L.nameAr)}</Label>
            <div ref={s.target('zd-namear')} dir="rtl" style={{ display: 'flex', alignItems: 'center', height: 40, padding: '0 6px', fontFamily: F.ar, fontSize: 15, borderBottom: `1px solid ${st.nameArFocus ? C.accentSoft : C.strong}`, boxShadow: st.nameArFocus ? `0 1px 0 ${C.accentSoft}` : 'none' }}>
              {st.nameAr}
              {st.nameArFocus && <span style={{ width: 1.5, height: 18, marginInlineStart: 1, background: Math.floor(s.frame / 15) % 2 ? 'transparent' : C.ink }} />}
            </div>
          </div>
          <div style={{ display: 'flex', gap: 16, alignItems: 'flex-start', position: 'relative' }}>
            <div>
              <Label>{s.tx(L.kdsColor)}</Label>
              <span ref={s.target('zd-color')} style={{ display: 'block', width: 56, height: 36, borderRadius: 2, border: `1px solid ${C.strong}`, padding: 4, boxSizing: 'border-box', background: C.elevated }}>
                <span style={{ display: 'block', width: '100%', height: '100%', background: st.color || HOT.color }} />
              </span>
            </div>
            <Field label={s.tx(L.printerIp)} value={st.printer} placeholder={L.printerPh.en} focus={st.printerFocus} tid="zd-printer" style={{ flex: 1, marginBottom: 12 }} dirLtr />
            {st.picker > 0 && <ColorPicker open={st.picker} />}
          </div>
          <Label>{s.tx(L.itemsInZone)} ({checked.length})</Label>
          <div style={{ height: s.phone ? 330 : 280, overflow: 'hidden', background: C.surface, border: `1px solid ${C.border}`, borderRadius: 4 }}>
            <div style={{ transform: `translateY(${-(st.listScroll || 0)}px)` }}>
              {DISHES.map((d, i) => {
                const on = checked.includes(i);
                return (
                  <div key={d} ref={s.target(`item-${i}`)} style={{ display: 'flex', alignItems: 'center', gap: 10, height: 35, padding: '0 12px', borderBottom: `1px solid ${C.border}`, fontSize: 12.5 }}>
                    <span style={{ width: 14, height: 14, borderRadius: 2, flex: 'none', border: `1.5px solid ${on ? C.accent : C.strong}`, background: on ? C.accent : C.elevated, display: 'grid', placeItems: 'center' }}>
                      {on && <svg width="9" height="9" viewBox="0 0 10 10" fill="none" stroke="#fff" strokeWidth="1.8"><path d="M1.5 5.2l2.2 2.2L8.5 2.6" /></svg>}
                    </span>
                    {d}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
        <div style={{ display: 'flex', gap: 10, padding: '18px 24px 22px' }}>
          <DlgBtn tid="zd-cancel">{s.tx(L.cancel)}</DlgBtn>
          <DlgBtn primary={st.ready !== false} disabled={st.ready === false} tid="zd-save" pressed={st.pressed}>{s.tx(st.saveLabel || L.save)}</DlgBtn>
        </div>
      </div>
    </div>
  );
}

/** The browser's colour picker that opens from the swatch (simplified). */
function ColorPicker({ open }) {
  const s = useStage();
  return (
    <div
      dir="ltr"
      style={{
        position: 'absolute', zIndex: 5, top: 62, [s.ar ? 'right' : 'left']: 0, width: 200, padding: 10, background: C.elevated, borderRadius: 6,
        border: `1px solid ${C.strong}`, boxShadow: '0 10px 30px -10px rgba(10,8,5,.4)', opacity: open, transform: `translateY(${(1 - open) * -6}px)`,
      }}
    >
      <div style={{ position: 'relative', height: 110, borderRadius: 3, background: 'linear-gradient(to top, #000, transparent), linear-gradient(to right, #fff, hsl(28, 100%, 50%))' }}>
        <span ref={s.target('color-pick')} style={{ position: 'absolute', left: 150, top: 18, width: 12, height: 12, borderRadius: '50%', border: '2px solid #fff', boxShadow: '0 0 0 1px rgba(0,0,0,.4)' }} />
      </div>
      <div style={{ height: 10, borderRadius: 5, marginTop: 10, background: 'linear-gradient(to right, red, yellow, lime, cyan, blue, magenta, red)' }} />
    </div>
  );
}
