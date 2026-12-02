// Re-created Menu (/dishes) screens (Saffron Table UAT demo data). Shared by the menu topics.
// Layout measured from research/admin/menu (1366 × 860 desktop, 390 phone).
import { useLayoutEffect, useRef, useState } from 'react';
import { AdminShell } from '../../../ui/AdminShell.jsx';
import { Btn, C, F, Label, Rial, caps, display } from '../../../ui/kit.jsx';
import { useStage } from '../../../ui/stage.jsx';
import { Icon } from '../../../icons.jsx';
import { L, fill, itemCount } from './labels.js';

// ---------------------------------------------------------------- data
export const CATS = [
  { id: 'mains', en: 'Signature Mains', ar: 'الأطباق الرئيسية' },
  { id: 'small', en: 'Small Plates', ar: 'المقبلات' },
  { id: 'desserts', en: 'Desserts', ar: 'الحلويات' },
  { id: 'bev', en: 'Beverages', ar: 'المشروبات' },
  { id: 'room', en: 'Special Room Services', ar: 'خدمات الغرفة الخاصة' },
];

const D = (id, name, price, course, cat, photo, extra = {}) => ({ id, name, price, course, cat, photo, avail: true, feat: false, stock: '∞', ...extra });
export const DISHES = [
  D(1, 'Saffron Chicken Machboos', '4.500', 'main', 'mains', 'machboos', { feat: true }),
  D(2, 'Roasted Garlic Hummus', '1.800', 'starter', 'small', 'hummus', { feat: true }),
  D(3, 'Saffron Milk Cake', '2.400', 'dessert', 'desserts', 'cake', { feat: true }),
  D(4, 'Saffron Karak', '0.700', 'drink', 'bev', 'karak', { feat: true }),
  D(5, 'Premium Charcoal Service', '2.500', 'other', 'room', null, { letter: 'P', avail: false }),
  D(6, 'Water Refill', '0.300', 'other', 'room', 'water'),
  D(7, 'Slow-Cooked Lamb Shuwa', '6.900', 'main', 'mains', 'shuwa', { feat: true }),
  D(8, 'Chargrilled Mishkak Platter', '4.800', 'main', 'mains', null, { letter: 'C', stock: '37' }),
  D(9, 'Hammour in Spinach Cream', '7.900', 'main', 'mains', 'hammour', { feat: true }),
  D(10, 'Grilled Tiger Prawns', '6.800', 'main', 'mains', 'prawns'),
  D(11, 'Shish Taouk Plate', '4.200', 'main', 'mains', 'taouk'),
  D(12, 'Smoked Beef Ribs', '7.500', 'main', 'mains', 'ribs'),
  D(13, 'Lamb Madfoon', '7.200', 'main', 'mains', 'madfoon', { feat: true }),
  D(14, 'Spicy Chicken Masala', '4.600', 'main', 'mains', 'masala'),
  D(15, 'Saffron Garden Bowl', '2.600', 'starter', 'small', 'bowl'),
  D(16, 'Lamb Sambousek', '2.200', 'starter', 'small', 'sambousek'),
  D(17, 'Warm Chocolate Brownie', '2.300', 'dessert', 'desserts', 'brownie'),
  D(18, 'Strawberry Panna Cotta', '2.200', 'dessert', 'desserts', 'panna'),
  D(19, 'Spanish Latte', '1.600', 'drink', 'bev', 'latte'),
  D(20, 'Strawberry Mint Cooler', '1.700', 'drink', 'bev', 'cooler'),
];
export const dish = (id) => DISHES.find((d) => d.id === id);

export const COURSES = [
  { id: 'starter', label: L.cStarter },
  { id: 'main', label: L.cMain },
  { id: 'dessert', label: L.cDessert },
  { id: 'drink', label: L.cDrink },
  { id: 'other', label: L.cOther },
];
const courseLabel = (id) => COURSES.find((c) => c.id === id)?.label ?? L.cOther;

export const PRINTS = [
  { id: 'default', label: L.pKitchenDefault },
  { id: 'kitchen', label: L.pKitchen },
  { id: 'bar', label: L.pBar },
  { id: 'dessert', label: L.pDessert },
  { id: 'room', label: L.pRoom },
  { id: 'labels', label: L.pLabels },
];

export const ALLERGENS = ['aGluten', 'aDairy', 'aEggs', 'aNuts', 'aPeanuts', 'aSoy', 'aFish', 'aShellfish', 'aSesame', 'aMustard', 'aCelery', 'aLupin', 'aMolluscs', 'aSulphites'];

export const INGREDIENTS = [
  'Basmati rice (kg)', 'Black tea leaves (kg)', 'Chicken breast (kg)', 'Chickpeas (kg)',
  'Espresso beans (kg)', 'Fresh milk (l)', 'Fresh spinach (kg)', 'Garlic sauce cup (pcs)',
];

/** The dish form of "Slow-Cooked Lamb Shuwa" as the live Edit item drawer shows it. */
export const SHUWA_FORM = {
  name: 'Slow-Cooked Lamb Shuwa',
  nameAr: 'شوا لحم مطهو ببطء',
  desc: 'Omani spiced lamb shoulder, slow-cooked until tender and served with saffron rice.',
  descAr: 'كتف لحم متبل على الطريقة العُمانية ومطهو ببطء مع أرز الزعفران.',
  price: '6.900', cat: 0, course: 'main', prep: '240', cal: '820', protein: '48.0', carbs: '70.0', fat: '35.0',
  chef: 'Cooked slowly for four hours for a soft, aromatic finish.',
  chefAr: 'يطهى ببطء لمدة أربع ساعات لقوام طري ونكهة عطرية.',
  photo: 'shuwa', available: true, featured: true,
};

// ---------------------------------------------------------------- measuring (scroll to a part)
/**
 * Measures marker elements relative to a root (both move together, so the value does not depend on
 * the current scroll). y(segs) chains eased scrolls: [[markerId | 0, progress, offset], …].
 */
export function useAnchors() {
  const els = useRef(new Map());
  const [tops, setTops] = useState({});
  useLayoutEffect(() => {
    const root = els.current.get('@root');
    if (!root) return;
    const rr = root.getBoundingClientRect();
    const sc = root.offsetWidth ? rr.width / root.offsetWidth : 1;
    const next = { '@h': root.offsetHeight, '@view': root.parentElement ? root.parentElement.clientHeight : 0 };
    for (const [id, el] of els.current) if (id !== '@root') next[id] = (el.getBoundingClientRect().top - rr.top) / (sc || 1);
    const keys = Object.keys(next);
    if (keys.length !== Object.keys(tops).length || keys.some((k) => Math.abs((tops[k] ?? -1e6) - next[k]) > 0.5)) setTops(next);
  });
  const ref = (id) => (el) => {
    if (el) els.current.set(id, el);
    else els.current.delete(id);
  };
  const y = (segs = [], clamp = false) => {
    let v = 0;
    for (const [id, p, off = 16] of segs) {
      if (!p) continue;
      const t = id === 0 ? 0 : (tops[id] ?? 0) - off;
      v += (t - v) * p;
    }
    if (clamp) v = Math.min(v, Math.max(0, (tops['@h'] ?? 0) - (tops['@view'] ?? 0)));
    return Math.max(0, v);
  };
  return { ref, y };
}

// ---------------------------------------------------------------- small parts
/** Dish photo stand-in: a plate, bowl, cup or glass drawn in the dish's colours. */
const PHOTOS = {
  machboos: { bg: '#3b2a1e', food: '#d9a441', top: '#8a4b22' },
  hummus: { bg: '#d9cbb2', food: '#e6cf9f', top: '#a86b2c', kind: 'bowl' },
  cake: { bg: '#4a3a2c', food: '#f1e1bf', top: '#e0a23a' },
  karak: { bg: '#5a4330', food: '#b77a45', kind: 'cup' },
  water: { bg: '#1f2a33', food: '#a9c7d8', kind: 'glass' },
  shuwa: { bg: '#2e241c', food: '#d7a54a', top: '#5a3020' },
  shuwa2: { bg: '#5b4635', food: '#e2b45a', top: '#6e3a22', kind: 'bowl' },
  hammour: { bg: '#2d3a3a', food: '#7f9a52', top: '#f3ead8' },
  prawns: { bg: '#3a2a24', food: '#f2c27a', top: '#e07a3e' },
  taouk: { bg: '#43301f', food: '#c98a45', top: '#7a8f3a' },
  ribs: { bg: '#2a1e1a', food: '#7a2e1e', top: '#c0532e' },
  madfoon: { bg: '#3a2a20', food: '#e0b25a', top: '#6b3a22' },
  masala: { bg: '#2f2320', food: '#c4502a', top: '#e8b04a', kind: 'bowl' },
  bowl: { bg: '#e2dccd', food: '#7fa04a', top: '#d9a441', kind: 'bowl' },
  sambousek: { bg: '#3b2f25', food: '#e8dcc4', top: '#d39a48' },
  brownie: { bg: '#2a2220', food: '#e9dfcc', top: '#4a2a1c' },
  panna: { bg: '#3a2e2a', food: '#f4ecdf', top: '#c0303a' },
  latte: { bg: '#4b3a2c', food: '#c89b6a', kind: 'cup' },
  cooler: { bg: '#2a2a30', food: '#e0607a', kind: 'glass' },
  shawarma: { bg: '#3b2c20', food: '#d8a456', top: '#a0582a' },
};

export function DishPhoto({ photo, letter, w = 44, h = 33, radius = 2 }) {
  if (!photo) {
    return (
      <span style={{ width: w, height: h, flex: 'none', borderRadius: radius, background: C.elevated, border: `1px solid ${C.border}`, display: 'grid', placeItems: 'center', fontFamily: F.display, fontSize: h * 0.42, color: C.muted }}>
        {letter}
      </span>
    );
  }
  const p = PHOTOS[photo] || PHOTOS.machboos;
  const kind = p.kind || 'plate';
  return (
    <svg width={w} height={h} viewBox="0 0 40 30" style={{ flex: 'none', borderRadius: radius, display: 'block' }} aria-hidden="true">
      <rect width="40" height="30" fill={p.bg} />
      {kind === 'plate' && (
        <>
          <ellipse cx="20.5" cy="16.5" rx="14" ry="11.5" fill="rgba(0,0,0,.25)" />
          <ellipse cx="20" cy="15.5" rx="14" ry="11.5" fill="#f4efe6" />
          <ellipse cx="20" cy="15.5" rx="9.5" ry="7.6" fill={p.food} />
          <circle cx="17.5" cy="13.5" r="3.2" fill={p.top} />
          <circle cx="23" cy="16.5" r="2.7" fill={p.top} />
          <circle cx="19.5" cy="19" r="1.6" fill={p.top} opacity=".8" />
        </>
      )}
      {kind === 'bowl' && (
        <>
          <ellipse cx="20" cy="16" rx="13" ry="11" fill="#efe7da" stroke="rgba(0,0,0,.15)" strokeWidth=".6" />
          <ellipse cx="20" cy="16" rx="10" ry="8.4" fill={p.food} />
          <path d="M13 15c3-3 6 2 9-1s5 1 6 2" stroke={p.top} strokeWidth="1.8" fill="none" strokeLinecap="round" />
          <circle cx="22" cy="19" r="1.4" fill={p.top} />
        </>
      )}
      {kind === 'cup' && (
        <>
          <ellipse cx="19" cy="24" rx="12" ry="3" fill="rgba(0,0,0,.25)" />
          <path d="M11 9h16v10a6 6 0 0 1-6 6h-4a6 6 0 0 1-6-6z" fill="#f4efe6" />
          <path d="M27 12h2a3 3 0 0 1 0 6h-2" stroke="#f4efe6" strokeWidth="1.6" fill="none" />
          <ellipse cx="19" cy="9.5" rx="7.4" ry="1.8" fill={p.food} />
        </>
      )}
      {kind === 'glass' && (
        <>
          <path d="M13 5h14l-2 21h-10z" fill="rgba(255,255,255,.22)" stroke="rgba(255,255,255,.6)" strokeWidth=".7" />
          <path d="M13.9 11h12.2l-1.4 14.2h-9.4z" fill={p.food} opacity=".85" />
          <circle cx="18" cy="15" r="1" fill="#fff" opacity=".7" />
          <circle cx="21.5" cy="19" r=".8" fill="#fff" opacity=".7" />
        </>
      )}
    </svg>
  );
}

/** ⠿ drag handle. */
export function Handle({ tid, active }) {
  const s = useStage();
  return (
    <span ref={tid ? s.target(tid) : undefined} style={{ display: 'inline-grid', placeItems: 'center', width: 18, height: 30, flex: 'none', color: active ? C.accentSoft : C.muted }}>
      <svg width="7" height="12" viewBox="0 0 7 12" fill="currentColor">
        {[0, 1].map((x) => [0, 1, 2].map((y) => <circle key={`${x}${y}`} cx={1.2 + x * 4.6} cy={1.4 + y * 4.6} r="1.15" />))}
      </svg>
    </span>
  );
}

function Pencil({ tid }) {
  const s = useStage();
  return (
    <span ref={tid ? s.target(tid) : undefined} style={{ display: 'inline-grid', placeItems: 'center', width: 18, height: 22, flex: 'none', color: C.ink2 }}>
      <svg width="11" height="11" viewBox="0 0 12 12" fill="currentColor"><path d="M1 11l.7-2.6L8.6 1.5l1.9 1.9-6.9 6.9z" /></svg>
    </span>
  );
}

function Cross({ tid, hot }) {
  const s = useStage();
  return (
    <span ref={tid ? s.target(tid) : undefined} style={{ display: 'inline-grid', placeItems: 'center', width: 16, height: 22, flex: 'none', fontSize: 13, color: hot ? C.accentSoft : C.muted }}>×</span>
  );
}

/** ORDERA switch (38×22). `on` is 0→1 so it can slide. */
export function Switch({ on = 0, tid }) {
  const s = useStage();
  const p = typeof on === 'boolean' ? (on ? 1 : 0) : on;
  return (
    <span ref={tid ? s.target(tid) : undefined} style={{ position: 'relative', display: 'inline-block', flex: 'none', width: 38, height: 22, borderRadius: 11, background: p > 0.5 ? C.accent : C.elevated, border: `1px solid ${p > 0.5 ? C.accent : C.strong}` }}>
      <span style={{ position: 'absolute', top: 3, insetInlineStart: 3 + 16 * p, width: 14, height: 14, borderRadius: '50%', background: C.ink }} />
    </span>
  );
}

function Caret({ on }) {
  const s = useStage();
  if (!on) return null;
  const blink = Math.floor(s.frame / 15) % 2 === 0;
  return <span style={{ display: 'inline-block', width: 1.5, height: 16, marginInlineStart: 1, verticalAlign: 'middle', background: blink ? C.ink : 'transparent' }} />;
}

/** Inline price box in the list (underline, bold, saves on blur). */
function PriceBox({ value, focus, tid, width = 80, align = 'start' }) {
  const s = useStage();
  return (
    <span ref={tid ? s.target(tid) : undefined} dir="ltr" style={{ display: 'inline-block', width, padding: '5px 2px', borderBottom: `1px solid ${focus ? C.accentSoft : C.strong}`, boxShadow: focus ? `0 1px 0 ${C.accentSoft}` : 'none', fontFamily: F.ui, fontSize: 13, fontWeight: 600, color: C.ink, textAlign: align }}>
      {value}
      <Caret on={focus} />
    </span>
  );
}

function TextBtn({ children, tid, tone = 'ink', pressed }) {
  const s = useStage();
  return (
    <span ref={tid ? s.target(tid) : undefined} style={{ ...caps(s.ar), color: tone === 'red' ? C.accent : C.ink2, padding: '6px 4px', borderRadius: 2, background: pressed ? C.tint : 'transparent', whiteSpace: 'nowrap' }}>
      {children}
    </span>
  );
}

const shiftFor = (i, drag, H) => {
  if (!drag) return 0;
  const { from, to, p } = drag;
  if (i === from) return (to - from) * H * p;
  if (from < to && i > from && i <= to) return -H * p;
  if (from > to && i >= to && i < from) return H * p;
  return 0;
};

// ---------------------------------------------------------------- categories column
/**
 * st: { cat, cats, catDrag:{from,to,p}, prints:{catId: printId}, catForm:{en,ar,enFocus,arFocus},
 *       addPressed, fresh:{id,p}, hotCross }
 */
export function CategoryColumn({ st }) {
  const s = useStage();
  const cats = st.cats || CATS;
  const H = s.phone ? 64 : 65;
  const form = st.catForm || {};
  const selAll = (st.cat || 'all') === 'all';
  const rowSel = (on) => (on ? { background: C.tint, color: C.accentSoft } : {});
  return (
    <div>
      <div ref={s.target('cat-all')} style={{ position: 'relative', height: s.phone ? 36 : 38, display: 'flex', alignItems: 'center', paddingInline: 14, ...caps(s.ar), color: C.ink2, ...rowSel(selAll) }}>
        {selAll && <Bar />}
        {s.tx(L.allItems)}
      </div>
      <div style={{ position: 'relative' }}>
        {cats.map((c, i) => {
          const sel = st.cat === c.id;
          const dragging = st.catDrag && st.catDrag.from === i && st.catDrag.p > 0;
          const pr = st.prints?.[c.id];
          const fresh = st.fresh?.id === c.id ? st.fresh.p : 1;
          return (
            <div
              key={c.id}
              ref={s.target(`cat-${c.id}`)}
              style={{
                position: 'relative', minHeight: H, display: 'flex', alignItems: 'center', gap: 6, paddingInline: '6px 4px',
                transform: `translateY(${shiftFor(i, st.catDrag, H)}px)`, zIndex: dragging ? 2 : 1, opacity: fresh,
                background: sel ? C.tint : dragging ? C.elevated : 'transparent',
                boxShadow: dragging ? '0 8px 20px -10px rgba(10,8,5,.45)' : 'none',
              }}
            >
              {sel && <Bar />}
              <Handle tid={`cat-handle-${c.id}`} active={dragging} />
              <div style={{ flex: 1, minWidth: 0, paddingBlock: 8 }}>
                <div style={{ ...display(s.ar, 17, 400), color: sel ? C.accentSoft : C.ink, lineHeight: 1.25 }}>{c.en}</div>
                {pr && pr !== 'default' && (
                  <div style={{ fontFamily: s.ar ? F.ar : F.ui, fontSize: 11, color: C.accentSoft, marginTop: 2 }}>→ {s.tx(PRINTS.find((p) => p.id === pr).label)}</div>
                )}
                {c.ar && <div dir="rtl" style={{ fontFamily: F.ar, fontSize: 11, color: C.muted, textAlign: s.ar ? 'left' : 'right', marginTop: 3 }}>{c.ar}</div>}
              </div>
              <Pencil tid={`cat-edit-${c.id}`} />
              <Cross tid={`cat-del-${c.id}`} hot={st.hotCross === c.id} />
            </div>
          );
        })}
      </div>
      <div style={{ marginTop: 16 }}>
        <UnderInput value={form.en} placeholder={s.tx(L.catNamePh)} focus={form.enFocus} tid="cat-en" />
        <UnderInput value={form.ar} placeholder={s.tx(L.catNameArPh)} focus={form.arFocus} tid="cat-ar" rtl />
        <span ref={s.target('cat-add')} style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: 40, marginTop: 6, border: `1px solid ${C.strong}`, borderRadius: 2, ...caps(s.ar), color: C.ink, background: st.addPressed ? C.tint : 'transparent', transform: st.addPressed ? 'scale(0.98)' : undefined }}>
          {s.tx(L.addCategory)}
        </span>
        <div style={{ ...caps(s.ar, 10), color: C.muted, marginTop: 12, lineHeight: 1.5 }}>{s.tx(L.dragHint)}</div>
      </div>
    </div>
  );
}

function Bar() {
  return <span style={{ position: 'absolute', insetInlineStart: 0, top: 0, bottom: 0, width: 2, background: C.accentSoft }} />;
}

function UnderInput({ value, placeholder, focus, tid, rtl }) {
  const s = useStage();
  return (
    <div
      ref={tid ? s.target(tid) : undefined}
      dir={rtl ? 'rtl' : undefined}
      style={{ height: 42, display: 'flex', alignItems: 'center', padding: '0 6px', borderBottom: `1px solid ${focus ? C.accentSoft : C.strong}`, boxShadow: focus ? `0 1px 0 ${C.accentSoft}` : 'none', fontFamily: rtl ? F.ar : undefined, fontSize: 14, color: value ? C.ink : C.muted, marginBottom: 4, whiteSpace: 'nowrap', overflow: 'hidden' }}
    >
      {value || placeholder}
      <Caret on={focus} />
    </div>
  );
}

// ---------------------------------------------------------------- items list
const COLS = [
  { k: 'drag', w: 22 }, { k: 'num', w: 22 }, { k: 'photo', w: 54 }, { k: 'item', w: 100, h: L.colItem },
  { k: 'price', w: 92, h: L.colPrice }, { k: 'course', w: 70, h: L.colCourse }, { k: 'stock', w: 48, h: L.colStock },
  { k: 'avail', w: 76, h: L.colAvailable }, { k: 'feat', w: 76, h: L.colFeatured }, { k: 'actions', w: 182 },
];
const ROW_H = 66;
const CARD_H = 158;
const TABLE_VIEW = 640; // items column width at 1280 px

/** The dishes the list shows for a state. */
export function listDishes(st) {
  if (st.rows) return st.rows;
  const all = DISHES.filter((d) => !(st.gone || []).includes(d.id));
  return st.cat && st.cat !== 'all' ? all.filter((d) => d.cat === st.cat) : all;
}

/**
 * st: { cat, rows, gone:[ids], removedView, removedRows, over:{id:{price, priceFocus, avail, feat}},
 *       hiCols:[keys], hiP, hscroll (0→1), focusRow:id, fresh:{id,p}, drag:{from,to,p}, pressed:tid,
 *       count (override), newPressed, showPressed }
 */
function ItemsHeader({ st, rows }) {
  const s = useStage();
  const catName = st.cat && st.cat !== 'all' ? CATS.find((c) => c.id === st.cat)?.en : null;
  const n = st.count ?? rows.length;
  const caption = itemCount(s.tx, n) + (catName ? ` · ${catName}` : '');
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 16, flexWrap: 'nowrap' }}>
      <div style={{ flex: 1, minWidth: 0 }}><span ref={s.target('items-caption')} style={{ ...caps(s.ar), color: C.muted, whiteSpace: s.phone ? 'normal' : 'nowrap', lineHeight: 1.5 }}>{caption}</span></div>
      {st.removedView ? (
        <Btn kind="danger" size="lg" tid="back-menu" pressed={st.pressed === 'back-menu'} style={{ padding: '0 18px', color: C.accentSoft }}>{s.tx(L.backToMenu)}</Btn>
      ) : (
        <>
          <Btn kind="outline" size="lg" tid="show-removed" pressed={st.pressed === 'show-removed'} style={{ padding: s.phone ? '0 16px' : '0 22px', color: C.ink, borderColor: C.border, background: st.pressed === 'show-removed' ? C.tint : 'transparent' }}>{s.tx(L.showRemoved)}</Btn>
          <Btn kind="primary" size="lg" tid="new-item" pressed={st.pressed === 'new-item'} style={{ padding: s.phone ? '0 16px' : '0 22px' }}>{s.tx(L.newItem)}</Btn>
        </>
      )}
    </div>
  );
}

function cellVal(d, st) {
  const o = st.over?.[d.id] || {};
  return {
    price: o.price ?? d.price, priceFocus: o.priceFocus, avail: o.avail ?? (d.avail ? 1 : 0), feat: o.feat ?? (d.feat ? 1 : 0),
    photo: o.photo ?? d.photo, name: o.name ?? d.name,
  };
}

function Actions({ d, st }) {
  const s = useStage();
  if (st.removedView) {
    return (
      <span style={{ display: 'inline-flex', gap: 10 }}>
        <TextBtn tid={`restore-${d.id}`} pressed={st.pressed === `restore-${d.id}`}>{s.tx(L.restore)}</TextBtn>
        <TextBtn tid={`delete-${d.id}`} tone="red">{s.tx(L.deleteForever)}</TextBtn>
      </span>
    );
  }
  return (
    <span style={{ display: 'inline-flex', gap: 10 }}>
      <TextBtn tid={`opt-${d.id}`} pressed={st.pressed === `opt-${d.id}`}>{s.tx(L.options)}</TextBtn>
      <TextBtn tid={`edit-${d.id}`} pressed={st.pressed === `edit-${d.id}`}>{s.tx(L.edit)}</TextBtn>
      <TextBtn tid={`remove-${d.id}`} tone="red" pressed={st.pressed === `remove-${d.id}`}>{s.tx(L.remove)}</TextBtn>
    </span>
  );
}

function ItemsTable({ st, rows, anchor }) {
  const s = useStage();
  const showDrag = st.cat && st.cat !== 'all' && !st.removedView;
  const cols = COLS.filter((c) => c.k !== 'drag' || showDrag);
  const innerW = 24 + cols.reduce((a, c) => a + c.w, 0);
  const dx = (st.hscroll || 0) * Math.max(0, innerW - (TABLE_VIEW - 2)) * (s.ar ? 1 : -1);
  const hi = (k) => (st.hiCols || []).includes(k);
  const hiBg = (k) => (hi(k) ? `rgba(139,26,26,${0.08 * (st.hiP ?? 1)})` : 'transparent');
  if (!rows.length) {
    return (
      <div style={{ textAlign: 'center', fontFamily: F.display, fontStyle: 'italic', fontSize: s.ar ? 15 : 17, color: C.muted, paddingTop: 22, ...(s.ar ? { fontFamily: F.ar, fontStyle: 'normal' } : {}) }}>
        {s.tx(L.emptyList)}
      </div>
    );
  }
  return (
    <div style={{ background: C.surface, border: `1px solid ${C.border}`, borderRadius: 4, overflow: 'hidden' }}>
      <div style={{ width: innerW, transform: `translateX(${dx}px)` }}>
        <div style={{ display: 'flex', height: 38, alignItems: 'center', padding: '0 12px', borderBottom: `1px solid ${C.border}` }}>
          {cols.map((c) => (
            <div key={c.k} style={{ flex: `0 0 ${c.w}px`, alignSelf: 'stretch', display: 'flex', alignItems: 'center', ...caps(s.ar), color: hi(c.k) ? C.accentSoft : C.muted, padding: '0 6px', background: hiBg(c.k) }}>
              {c.h ? s.tx(c.h) : ''}
            </div>
          ))}
        </div>
        <div style={{ position: 'relative' }}>
          {rows.map((d, i) => {
            const v = cellVal(d, st);
            const dragging = st.drag && st.drag.from === i && st.drag.p > 0;
            const fresh = st.fresh?.id === d.id ? st.fresh.p : 1;
            const cell = {
              drag: <Handle tid={`handle-${d.id}`} active={dragging} />,
              num: <span style={{ fontSize: 13, color: C.muted }}>{i + 1}</span>,
              photo: <DishPhoto photo={v.photo} letter={d.letter} />,
              item: <span style={{ fontSize: 13, lineHeight: 1.35, display: 'block' }}>{v.name}</span>,
              price: <PriceBox value={v.price} focus={v.priceFocus} tid={`price-${d.id}`} />,
              course: <span style={{ ...caps(s.ar), color: C.muted }}>{s.tx(courseLabel(d.course))}</span>,
              stock: <span style={{ fontSize: 12, color: C.ink2 }}>{d.stock}</span>,
              avail: <Switch on={v.avail} tid={`avail-${d.id}`} />,
              feat: <Switch on={v.feat} tid={`feat-${d.id}`} />,
              actions: <Actions d={d} st={st} />,
            };
            return (
              <div
                key={d.id}
                ref={s.target(`row-${d.id}`)}
                style={{
                  position: 'relative', display: 'flex', height: ROW_H, alignItems: 'center', padding: '0 12px',
                  borderBottom: `1px solid ${C.border}`, opacity: fresh, zIndex: dragging ? 2 : 1,
                  background: st.focusRow === d.id ? C.tint : dragging ? C.elevated : C.surface,
                  transform: `translateY(${shiftFor(i, st.drag, ROW_H)}px)`,
                  boxShadow: dragging ? '0 10px 24px -12px rgba(10,8,5,.45)' : 'none',
                }}
              >
                <span ref={anchor(`card-${d.id}`)} style={{ position: 'absolute', top: 0 }} />
                {cols.map((c) => (
                  <div key={c.k} style={{ flex: `0 0 ${c.w}px`, alignSelf: 'stretch', display: 'flex', alignItems: 'center', padding: '0 6px', minWidth: 0, background: hiBg(c.k) }}>
                    {cell[c.k]}
                  </div>
                ))}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function ItemCards({ st, rows, anchor }) {
  const s = useStage();
  const showDrag = st.cat && st.cat !== 'all' && !st.removedView;
  const hi = (k) => (st.hiCols || []).includes(k);
  const hiStyle = (k) => (hi(k) ? { background: `rgba(139,26,26,${0.1 * (st.hiP ?? 1)})`, borderRadius: 3, outline: `1px solid rgba(139,26,26,${0.25 * (st.hiP ?? 1)})`, outlineOffset: 2 } : {});
  if (!rows.length) {
    return <div style={{ textAlign: 'center', fontFamily: s.ar ? F.ar : F.display, fontStyle: s.ar ? 'normal' : 'italic', fontSize: 16, color: C.muted, paddingTop: 16 }}>{s.tx(L.emptyList)}</div>;
  }
  return (
    <div style={{ position: 'relative', background: C.surface, border: `1px solid ${C.border}`, borderRadius: 4 }}>
      {rows.map((d, i) => {
        const v = cellVal(d, st);
        const dragging = st.drag && st.drag.from === i && st.drag.p > 0;
        const fresh = st.fresh?.id === d.id ? st.fresh.p : 1;
        return (
          <div
            key={d.id}
            ref={s.target(`row-${d.id}`)}
            style={{
              position: 'relative', height: CARD_H, padding: '14px 12px 10px', borderBottom: `1px solid ${C.border}`, display: 'flex', flexDirection: 'column', gap: 9,
              background: st.focusRow === d.id ? '#f4e9e4' : dragging ? C.elevated : C.surface, opacity: fresh, zIndex: dragging ? 2 : 1,
              transform: `translateY(${shiftFor(i, st.drag, CARD_H)}px)`, boxShadow: dragging ? '0 10px 24px -12px rgba(10,8,5,.45)' : 'none',
            }}
          >
            <span ref={anchor(`card-${d.id}`)} style={{ position: 'absolute', top: 0 }} />
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              {showDrag && <Handle tid={`handle-${d.id}`} active={dragging} />}
              <span style={{ width: 16, fontSize: 13, fontWeight: 600, color: C.muted, textAlign: 'center' }}>{i + 1}</span>
              <DishPhoto photo={v.photo} letter={d.letter} w={40} h={32} />
              <span style={{ flex: 1, fontSize: 13, lineHeight: 1.45 }}>{v.name}</span>
              <span style={hiStyle('price')}><PriceBox value={v.price} focus={v.priceFocus} tid={`price-${d.id}`} width={72} align="end" /></span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', paddingInlineStart: showDrag ? 104 : 76, ...caps(s.ar), color: C.muted }}>
              <span style={{ flex: 1 }}><span style={{ padding: '0 2px', ...hiStyle('course') }}>{s.tx(courseLabel(d.course))}</span></span>
              <span style={{ padding: '0 2px', ...hiStyle('stock') }}>{s.tx(L.colStock)} <b style={{ color: C.ink2, fontWeight: 600 }}>{d.stock}</b></span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', ...caps(s.ar), color: C.muted }}>
              <span style={{ flex: 1, display: 'inline-flex' }}>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 12, padding: '2px 4px', ...hiStyle('avail') }}>{s.tx(L.colAvailable)} <Switch on={v.avail} tid={`avail-${d.id}`} /></span>
              </span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 12, padding: '2px 4px', ...hiStyle('feat') }}>{s.tx(L.colFeatured)} <Switch on={v.feat} tid={`feat-${d.id}`} /></span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
              <span style={hiStyle('actions')}><Actions d={d} st={st} /></span>
            </div>
          </div>
        );
      })}
    </div>
  );
}

/**
 * The whole Menu page. st = category + list state (see CategoryColumn / ItemsTable), plus
 * pageScroll: [[marker, p, offset], …] — phone page scroll to 'items' or 'card-<id>' markers.
 */
export function MenuPage({ st = {} }) {
  const s = useStage();
  const a = useAnchors();
  const rows = st.removedView ? st.removedRows || [] : listDishes(st);
  const scroll = a.y(st.pageScroll || []) + (st.scrollPx || 0);
  const title = <h1 style={{ margin: '0 0 26px', ...display(s.ar, s.phone ? 30 : 32) }}>{s.tx(L.menu)}</h1>;
  return (
    <AdminShell active="menu" scroll={scroll}>
      <div ref={a.ref('@root')}>
        {s.phone ? (
          <>
            {title}
            <CategoryColumn st={st} />
            <div ref={a.ref('items')} style={{ height: 26 }} />
            <ItemsHeader st={st} rows={rows} />
            <ItemCards st={st} rows={rows} anchor={a.ref} />
          </>
        ) : (
          <div style={{ display: 'flex', gap: 40, alignItems: 'flex-start' }}>
            <div style={{ width: 280, flex: 'none' }}>
              {title}
              <CategoryColumn st={st} />
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <ItemsHeader st={st} rows={rows} />
              <ItemsTable st={st} rows={rows} anchor={a.ref} />
            </div>
          </div>
        )}
      </div>
    </AdminShell>
  );
}

// ---------------------------------------------------------------- dialogs
function Modal({ open, width, children }) {
  const s = useStage();
  if (!(open > 0)) return null;
  return (
    <div style={{ position: 'absolute', inset: 0, zIndex: 30, display: 'grid', placeItems: 'center' }}>
      <div style={{ position: 'absolute', inset: 0, background: C.overlay, opacity: open * 0.55 }} />
      <div style={{ position: 'relative', width: s.phone ? 350 : width, background: C.elevated, borderRadius: 6, padding: 24, boxShadow: '0 20px 50px -20px rgba(10,8,5,.5)', opacity: open, transform: `scale(${0.96 + open * 0.04})` }}>
        {children}
      </div>
    </div>
  );
}

function DlgButtons({ okLabel, okTid = 'dlg-ok', cancelTid = 'dlg-cancel', pressed, focusCancel }) {
  const s = useStage();
  return (
    <div style={{ display: 'flex', gap: 10, marginTop: 20 }}>
      <Btn kind="outline" size="lg" tid={cancelTid} style={{ flex: 1, color: C.ink, outline: focusCancel ? `1.5px solid ${C.accentSoft}` : 'none', outlineOffset: 2 }}>{s.tx(L.cancel)}</Btn>
      <Btn kind="primary" size="lg" tid={okTid} pressed={pressed} style={{ flex: 1 }}>{okLabel}</Btn>
    </div>
  );
}

/** "Remove …?" confirm. st: { open, title, body, pressed, hiBody } */
export function ConfirmDialog({ st }) {
  const s = useStage();
  return (
    <Modal open={st.open} width={440}>
      <div style={{ textAlign: 'center' }}>
        <div style={{ ...display(s.ar, 24, 400), marginBottom: 10 }}>{st.title}</div>
        <div ref={s.target('dlg-body')} style={{ fontSize: 13, lineHeight: 1.55, color: C.ink2, padding: '4px 6px', borderRadius: 3, background: st.hiBody ? `rgba(139,26,26,${0.08 * st.hiBody})` : 'transparent' }}>
          {st.body}
        </div>
      </div>
      <DlgButtons okLabel={s.tx(L.remove)} pressed={st.pressed} focusCancel />
    </Modal>
  );
}

/** Edit category. st: { open, cat, printsOpen, prints, hiHelp, pressed } */
export function CategoryDialog({ st }) {
  const s = useStage();
  const c = CATS.find((x) => x.id === st.cat) || CATS[0];
  const prints = st.prints || 'default';
  return (
    <Modal open={st.open} width={360}>
      <div style={{ ...display(s.ar, 20, 400), marginBottom: 16 }}>{s.tx(L.editCategory)}</div>
      <Label>{s.tx(L.nameEnglish)}</Label>
      <UnderInput value={c.en} />
      <div style={{ height: 12 }} />
      <Label style={{ fontFamily: F.ar, textTransform: 'none', letterSpacing: 0 }}>{s.tx(L.nameArabicCat)}</Label>
      <UnderInput value={c.ar} placeholder={s.tx(L.optionalAr)} rtl />
      <div style={{ height: 16 }} />
      <Label>{s.tx(L.printsOn)}</Label>
      <BoxSelect value={s.tx(PRINTS.find((p) => p.id === prints).label)} tid="prints-select" open={st.printsOpen || 0} options={PRINTS.map((p) => s.tx(p.label))} chosen={PRINTS.findIndex((p) => p.id === prints)} optionTid="prints-opt" />
      <div ref={s.target('prints-help')} style={{ fontFamily: s.ar ? F.ar : F.ui, fontSize: 10.5, lineHeight: 1.5, color: C.muted, marginTop: 8, padding: '3px 4px', borderRadius: 3, background: st.hiHelp ? `rgba(139,26,26,${0.08 * st.hiHelp})` : 'transparent' }}>
        {s.tx(L.printsHelp)}
      </div>
      <div style={{ display: 'flex', gap: 10, marginTop: 18 }}>
        <Btn kind="outline" size="lg" style={{ flex: 1, color: C.ink }}>{s.tx(L.cancel)}</Btn>
        <Btn kind="primary" size="lg" tid="cat-save" pressed={st.pressed} style={{ flex: 1 }}>{s.tx(L.save)}</Btn>
      </div>
    </Modal>
  );
}

/** Boxed dropdown with ✓ on the chosen option (Prints on). */
function BoxSelect({ value, tid, open = 0, options = [], chosen, optionTid }) {
  const s = useStage();
  return (
    <div style={{ position: 'relative' }}>
      <div ref={tid ? s.target(tid) : undefined} style={{ display: 'flex', alignItems: 'center', height: 34, padding: '0 10px', border: `1px solid ${open > 0.5 ? C.accentSoft : C.strong}`, borderRadius: 2, background: C.elevated, ...caps(s.ar, 10.5), color: C.ink }}>
        <span style={{ flex: 1 }}>{value}</span>
        <Icon name="chevron" size={12} style={{ color: C.muted, transform: open > 0.5 ? 'rotate(180deg)' : undefined }} />
      </div>
      {open > 0 && (
        <div style={{ position: 'absolute', zIndex: 5, insetInline: 0, top: '100%', marginTop: 3, background: C.elevated, border: `1px solid ${C.strong}`, borderRadius: 2, padding: 3, boxShadow: '0 10px 24px -12px rgba(10,8,5,.35)', opacity: open, transform: `translateY(${(1 - open) * -6}px)` }}>
          {options.map((o, i) => (
            <div key={i} ref={optionTid ? s.target(`${optionTid}-${i}`) : undefined} style={{ display: 'flex', alignItems: 'center', height: 32, padding: '0 8px', ...caps(s.ar, 10.5), color: i === chosen ? C.accentSoft : C.ink2, background: i === chosen ? C.tint : 'transparent' }}>
              <span style={{ flex: 1 }}>{o}</span>
              {i === chosen && <span style={{ fontSize: 12 }}>✓</span>}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// ---------------------------------------------------------------- side drawer
/** Right-side drawer (desktop `width`, phone 95vw). Content scrolls by marker: scroll=[[id,p,off]…]. */
export function SideDrawer({ open, width = 460, scroll, children }) {
  const s = useStage();
  const a = useAnchors();
  // On the phone the sheet starts under the status bar, so parts scroll to just below it.
  const y = a.y((scroll || []).map(([id, p, off = 16]) => [id, p, id === 0 ? off : off + (s.phone ? 52 : 0)]), true);
  if (!(open > 0)) return null;
  const dir = s.ar ? -1 : 1;
  return (
    <div style={{ position: 'absolute', inset: 0, zIndex: 30 }}>
      <div style={{ position: 'absolute', inset: 0, background: C.overlay, opacity: open * 0.6 }} />
      <div
        style={{
          position: 'absolute', top: 0, bottom: 0, insetInlineEnd: 0, width: s.phone ? 370 : width, background: C.elevated, overflow: 'hidden',
          transform: `translateX(${(1 - open) * 100 * dir}%)`, boxShadow: '0 0 40px -10px rgba(10,8,5,.35)',
        }}
      >
        <div ref={a.ref('@root')} style={{ padding: s.phone ? '58px 18px 30px' : '26px 24px 30px', transform: `translateY(${-y}px)` }}>
          {typeof children === 'function' ? children(a.ref) : children}
        </div>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------- dish form (New item / Edit item)
function FLabel({ children, style }) {
  const s = useStage();
  return <div style={{ ...caps(s.ar, 10.5), color: C.ink2, marginBottom: 4, ...style }}>{children}</div>;
}

/** Underlined form input. lines > 1 = textarea. */
function FInput({ label, value, placeholder, focus, tid, rtl, lines = 1, bold, style, icon }) {
  const s = useStage();
  return (
    <div style={{ marginBottom: 18, ...style }}>
      {label && <FLabel>{label}</FLabel>}
      <div
        ref={tid ? s.target(tid) : undefined}
        dir={rtl ? 'rtl' : undefined}
        style={{
          minHeight: lines > 1 ? 18 * lines + 16 : 38, display: 'flex', alignItems: lines > 1 ? 'flex-start' : 'center', padding: lines > 1 ? '8px 2px' : '0 2px',
          borderBottom: `1px solid ${focus ? C.accentSoft : C.strong}`, boxShadow: focus ? `0 1px 0 ${C.accentSoft}` : 'none',
          fontFamily: rtl ? F.ar : undefined, fontSize: 14, lineHeight: 1.45, fontWeight: bold ? 600 : 400, color: value ? C.ink : C.muted,
        }}
      >
        <span style={{ flex: 1, minWidth: 0, unicodeBidi: 'plaintext' }}>
          {value || placeholder}
          <Caret on={focus} />
        </span>
        {icon}
      </div>
    </div>
  );
}

/** Underlined select with a simple option list. */
function FSelect({ label, value, tid, open = 0, options = [], chosen, optionTid, style }) {
  const s = useStage();
  return (
    <div style={{ marginBottom: 18, position: 'relative', ...style }}>
      {label && <FLabel>{label}</FLabel>}
      <div ref={tid ? s.target(tid) : undefined} style={{ height: 38, display: 'flex', alignItems: 'center', padding: '0 2px', borderBottom: `1px solid ${open > 0.5 ? C.accentSoft : C.strong}`, fontSize: 14 }}>
        <span style={{ flex: 1 }}>{value}</span>
        <Icon name="chevron" size={12} style={{ color: C.ink2 }} />
      </div>
      {open > 0 && (
        <div style={{ position: 'absolute', zIndex: 6, insetInline: 0, top: '100%', marginTop: -16, background: C.elevated, border: `1px solid ${C.strong}`, borderRadius: 2, boxShadow: '0 12px 26px -12px rgba(10,8,5,.4)', opacity: open, transform: `translateY(${(1 - open) * -6}px)` }}>
          {options.map((o, i) => (
            <div key={i} ref={optionTid ? s.target(`${optionTid}-${i}`) : undefined} style={{ padding: '8px 10px', fontSize: 13, color: i === chosen ? C.base : C.ink, background: i === chosen ? C.ink2 : 'transparent' }}>
              {o}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

/** Crimson checkbox + label (dish form). */
export function RCheck({ checked, label, tid, style }) {
  const s = useStage();
  return (
    <span ref={tid ? s.target(tid) : undefined} style={{ display: 'inline-flex', alignItems: 'center', gap: 8, fontSize: 13, color: C.ink, ...style }}>
      <span style={{ width: 15, height: 15, flex: 'none', borderRadius: 2, border: `1.5px solid ${checked ? C.accent : C.strong}`, background: checked ? C.accent : C.elevated, display: 'grid', placeItems: 'center' }}>
        {checked && <svg width="9" height="9" viewBox="0 0 10 10" fill="none" stroke="#fff" strokeWidth="1.9"><path d="M1.5 5.2l2.2 2.2L8.5 2.6" /></svg>}
      </span>
      {label}
    </span>
  );
}

function Rule() {
  return <div style={{ height: 1, background: C.border, margin: '18px 0' }} />;
}

function Hint({ children, style, upper }) {
  const s = useStage();
  return (
    <div style={{ ...(upper ? caps(s.ar, 10) : { fontFamily: s.ar ? F.ar : F.ui, fontSize: 10.5 }), color: C.muted, lineHeight: 1.6, ...style }}>{children}</div>
  );
}

/**
 * New item / Edit item drawer.
 * st: { open, mode:'new'|'edit', name, nameAr, desc, descAr, price, cat, catOpen, course, courseOpen, prep, cal,
 *       allergens:[keys], protein, carbs, fat, chef, chefAr, photo, photoP, available, featured,
 *       hours, from, until, room, request, hide, comp, focus:'name'|…, ready, pressed:'create'|'upload'|'replace', scroll, hi }
 */
export function ItemDrawer({ st }) {
  const s = useStage();
  const edit = st.mode === 'edit';
  const f = (k) => st.focus === k;
  const hiBox = (k) => (st.hi === k ? { background: C.tint, outline: `1px solid ${C.accentBorder}`, outlineOffset: 4, borderRadius: 2 } : {});
  const catNames = CATS.map((c) => c.en);
  const clock = <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke={C.ink} strokeWidth="2"><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></svg>;
  return (
    <SideDrawer open={st.open} width={460} scroll={st.scroll}>
      {(mark) => (
        <>
          <div style={{ ...display(s.ar, 24), marginBottom: 20 }}>{s.tx(edit ? L.editItemTitle : L.newItemTitle)}</div>
          <FInput label={s.tx(L.name)} value={st.name} focus={f('name')} tid="f-name" />
          <FInput label={s.tx(L.nameAr)} value={st.nameAr} focus={f('nameAr')} tid="f-name-ar" rtl />
          <FInput label={s.tx(L.desc)} value={st.desc} focus={f('desc')} tid="f-desc" lines={2} />
          <FInput label={s.tx(L.descAr)} value={st.descAr} focus={f('descAr')} tid="f-desc-ar" lines={2} rtl />
          <div ref={mark('price')} />
          <div style={{ display: 'flex', gap: 16 }}>
            <FInput label={<>{s.tx(L.price)} (<Rial size={10} />)</>} value={st.price} focus={f('price')} tid="f-price" bold style={{ flex: 1 }} />
            {!st.room ? (
              <FSelect label={s.tx(L.category)} value={catNames[st.cat ?? 0]} tid="f-cat" open={st.catOpen} options={catNames} chosen={st.cat ?? 0} optionTid="fcat-opt" style={{ flex: 1 }} />
            ) : (
              <div style={{ flex: 1 }} />
            )}
          </div>
          {st.room ? (
            <div ref={s.target('f-room-note')} style={{ marginTop: -6, marginBottom: 18, padding: '4px 6px', marginInline: -6, borderRadius: 3, background: st.hi === 'roomNote' ? C.tint : 'transparent' }}>
              <Hint upper style={{ color: C.ink2 }}>{s.tx(L.roomAuto)} {s.tx(L.roomAutoComp)}</Hint>
            </div>
          ) : (
            <>
              <div style={{ display: 'flex', gap: 16 }}>
                <FSelect label={s.tx(L.course)} value={s.tx(courseLabel(st.course || 'other'))} tid="f-course" open={st.courseOpen} options={COURSES.map((c) => s.tx(c.label))} chosen={COURSES.findIndex((c) => c.id === (st.course || 'other'))} optionTid="fcourse-opt" style={{ flex: 1 }} />
                <FInput label={s.tx(L.prep)} value={st.prep ?? '15'} focus={f('prep')} tid="f-prep" bold style={{ flex: 1 }} />
              </div>
              <FInput label={s.tx(L.calories)} value={st.cal} focus={f('cal')} tid="f-cal" bold style={{ width: '50%' }} />
            </>
          )}
          <div ref={mark('allergens')} />
          <div style={{ border: `1px solid ${C.border}`, borderRadius: 4, padding: '14px 14px 4px', marginBottom: 14 }}>
            <FLabel style={{ marginBottom: 8 }}>{s.tx(L.allergens)}</FLabel>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 14 }}>
              {ALLERGENS.map((k) => {
                const on = (st.allergens || []).includes(k);
                return (
                  <span key={k} ref={s.target(`alg-${k}`)} style={{ height: 26, display: 'inline-flex', alignItems: 'center', padding: '0 9px', borderRadius: 8, border: `1px solid ${on ? C.accentBorder : C.strong}`, background: on ? C.tint : 'transparent', color: on ? C.accentSoft : C.ink2, fontFamily: s.ar ? F.ar : F.ui, fontSize: 11 }}>
                    {s.tx(L[k])}
                  </span>
                );
              })}
            </div>
            <div style={{ display: 'flex', gap: 14 }}>
              <FInput label={s.tx(L.protein)} value={st.protein} bold style={{ flex: 1 }} />
              <FInput label={s.tx(L.carbs)} value={st.carbs} bold style={{ flex: 1 }} />
              <FInput label={s.tx(L.fat)} value={st.fat} bold style={{ flex: 1 }} />
            </div>
          </div>
          <FInput label={s.tx(L.chefNote)} value={st.chef} lines={2} />
          <FInput label={s.tx(L.chefNoteAr)} value={st.chefAr} lines={2} rtl />
          <div ref={mark('photo')} />
          <FLabel style={{ marginTop: 6, marginBottom: 8 }}>{s.tx(L.photograph)}</FLabel>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <span style={{ position: 'relative', width: 94, height: 70, flex: 'none', borderRadius: 3, border: `1px solid ${C.border}`, background: '#f3efe8', display: 'grid', placeItems: 'center', overflow: 'hidden' }}>
              <span style={{ fontFamily: F.display, fontSize: 13, color: C.muted }}>4/3</span>
              {st.photo && (
                <span style={{ position: 'absolute', inset: 0, opacity: st.photoP ?? 1 }}>
                  <DishPhoto photo={st.photo} w={94} h={70} radius={0} />
                </span>
              )}
            </span>
            {st.photo && (st.photoP ?? 1) > 0.5 ? (
              <>
                <Btn kind="outline" tid="f-replace" pressed={st.pressed === 'replace'} style={{ height: 40, color: C.ink, padding: '0 16px' }}>{s.tx(L.replace)}</Btn>
                <span ref={s.target('f-photo-remove')} style={{ ...caps(s.ar), color: C.muted }}>{s.tx(L.removePhoto)}</span>
              </>
            ) : (
              <Btn kind="outline" tid="f-upload" pressed={st.pressed === 'upload'} style={{ height: 40, color: C.ink, padding: '0 16px' }}>{s.tx(L.upload)}</Btn>
            )}
          </div>
          <div style={{ display: 'flex', gap: 22, marginTop: 20 }}>
            <RCheck checked={st.available !== false} label={s.tx(L.available)} tid="f-available" />
            <RCheck checked={!!st.featured} label={s.tx(L.featured)} tid="f-featured" />
          </div>
          <Rule />
          <div ref={mark('hours')} />
          {!st.room && (
            <>
              <RCheck checked={!!st.hours} label={s.tx(L.serveHours)} tid="f-hours" />
              {st.hours && (
                <>
                  <div style={{ display: 'flex', gap: 16, marginTop: 18 }}>
                    <FInput label={s.tx(L.from)} value={st.from} placeholder="--:-- --" focus={f('from')} tid="f-from" icon={clock} style={{ flex: 1, marginBottom: 12 }} />
                    <FInput label={s.tx(L.until)} value={st.until} placeholder="--:-- --" focus={f('until')} tid="f-until" icon={clock} style={{ flex: 1, marginBottom: 12 }} />
                  </div>
                  {!(st.from && st.until && st.until.length >= 8) && (
                    <div style={{ ...caps(s.ar, 10), color: C.accentSoft, marginBottom: 8 }}>{s.tx(L.setBoth)}</div>
                  )}
                </>
              )}
              <div ref={s.target('f-hours-help')} style={{ marginTop: 10, ...hiBox('hours') }}>
                <Hint>{s.tx(L.hoursHelp)}</Hint>
              </div>
              <Rule />
            </>
          )}
          <div ref={mark('room')} />
          <FLabel style={{ color: C.muted, marginBottom: 14 }}>{s.tx(L.specialRoom)}</FLabel>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16, alignItems: 'flex-start' }}>
            <RCheck checked={!!st.room} label={s.tx(L.goesRoom)} tid="f-room" />
            <RCheck checked={!!st.request} label={s.tx(L.requestBtn)} tid="f-request" />
            <RCheck checked={!!st.hide} label={s.tx(L.hideMenu)} tid="f-hide" />
            <RCheck checked={!!st.comp} label={s.tx(L.complimentary)} tid="f-comp" />
          </div>
          <Hint upper style={{ marginTop: 16 }}>
            {s.tx(L.roomHelpA)} <b style={{ color: C.ink2 }}>{s.tx(L.roomHelpB)}</b> {s.tx(L.roomHelpC)}
          </Hint>
          <div ref={mark('footer')} />
          <div style={{ display: 'flex', gap: 10, marginTop: 22 }}>
            <Btn kind="outline" size="lg" style={{ flex: 1, color: C.ink }}>{s.tx(L.cancel)}</Btn>
            <Btn kind={st.ready ? 'primary' : 'disabled'} size="lg" tid="f-save" pressed={st.pressed === 'save'} style={{ flex: 1, ...(st.ready ? {} : { background: '#7d736a', borderColor: '#7d736a' }) }}>
              {s.tx(edit ? L.saveChanges : L.createItem)}
            </Btn>
          </div>
        </>
      )}
    </SideDrawer>
  );
}

// ---------------------------------------------------------------- Options & extras drawer
export const RICE_GROUP = { name: 'Rice Choice', req: true, max: 1, choices: [{ name: 'Saffron Rice', price: '+0.000' }, { name: 'Brown Rice', price: '+0.300' }] };

function PlusTile({ size = 18 }) {
  return <span style={{ width: size, height: size, flex: 'none', border: `1px dashed ${C.strong}`, borderRadius: 2, display: 'grid', placeItems: 'center', fontSize: 10, color: C.muted }}>+</span>;
}

/**
 * st: { open, title, groups:[{name, req, max, choices:[{name, price}], fresh}], inv:{group, choice},
 *       lines:[{ing, qty, qtyFocus}], ingOpen, search, pick, pressed, form, hi, scroll }
 * form: { name, nameAr, nameFocus, req, max, ownQty, choices:[{name, price, nameFocus, priceFocus}], ready, hiOwnQty }
 */
export function OptionsDrawer({ st }) {
  const s = useStage();
  return (
    <SideDrawer open={st.open} width={440} scroll={st.scroll}>
      {(mark) => (<>
      <div style={{ ...display(s.ar, 24, 400) }}>{st.title}</div>
      <div style={{ ...caps(s.ar), color: C.muted, marginTop: 4, marginBottom: 20 }}>{s.tx(L.optionsExtras)}</div>
      {!(st.groups || []).length && <div style={{ fontFamily: F.display, fontStyle: 'italic', color: C.muted, marginBottom: 16 }}>{s.tx(L.noGroups)}</div>}
      {(st.groups || []).map((g, gi) => (
        <div key={gi} ref={s.target(`group-${gi}`)} style={{ background: C.surface, border: `1px solid ${st.hi === `group-${gi}` ? C.accentBorder : C.border}`, borderRadius: 4, padding: '12px 14px 8px', marginBottom: 14, opacity: g.fresh ?? 1 }}>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 8, marginBottom: 6 }}>
            <span style={{ ...display(s.ar, 17, 400) }}>{g.name}</span>
            <span style={{ ...caps(s.ar, 10), color: C.muted, flex: 1 }}>{s.tx(g.req ? L.required : L.optional)} · {s.tx(L.max)} {g.max}</span>
            <TextBtn tone="red">{s.tx(L.edit)}</TextBtn>
            <TextBtn tone="red">{s.tx(L.remove)}</TextBtn>
          </div>
          {g.choices.map((c, ci) => {
            const open = st.inv && st.inv.group === gi && st.inv.choice === ci;
            return (
              <div key={ci} style={{ display: 'flex', alignItems: 'center', gap: 10, height: 34, borderTop: `1px solid ${C.border}` }}>
                <PlusTile />
                <span style={{ flex: 1, fontSize: 13 }}>{c.name}</span>
                <span ref={s.target(`inv-${gi}-${ci}`)} style={{ ...caps(s.ar, 10), color: open ? C.accentSoft : C.muted, padding: '4px 2px' }}>{s.tx(L.inventory)}</span>
                <span dir="ltr" style={{ ...caps(false, 10.5), color: C.ink2, minWidth: 44, textAlign: 'end' }}>{c.price}</span>
              </div>
            );
          })}
          {st.inv && st.inv.group === gi && <InventoryEditor st={st} />}
        </div>
      ))}
      <div ref={mark('form')} />
      {st.form ? <GroupForm f={st.form} mark={mark} /> : <Btn kind="outline" size="lg" full tid="og-add" pressed={st.pressed === 'add'} style={{ color: C.ink, marginBottom: 14 }}>{s.tx(L.addGroup)}</Btn>}
      <Btn kind="outline" size="lg" full tid="og-done" pressed={st.pressed === 'done'} style={{ color: C.ink }}>{s.tx(L.done)}</Btn>
      </>)}
    </SideDrawer>
  );
}

function InventoryEditor({ st }) {
  const s = useStage();
  const lines = st.lines || [];
  const q = (st.search || '').toLowerCase();
  const list = INGREDIENTS.filter((i) => i.toLowerCase().includes(q));
  return (
    <div style={{ borderTop: `1px solid ${C.border}`, paddingTop: 10, paddingBottom: 4 }}>
      {lines.map((ln, i) => (
        <div key={i} style={{ position: 'relative', display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
          <div style={{ position: 'relative', width: s.phone ? 150 : 200 }}>
            <div ref={s.target(`ing-select-${i}`)} style={{ display: 'flex', alignItems: 'center', height: 32, padding: '0 8px', border: `1px solid ${st.ingOpen > 0.5 ? C.accentSoft : C.strong}`, borderRadius: 2, background: C.elevated, ...caps(s.ar, 10), color: ln.ing ? C.ink : C.ink2 }}>
              <span style={{ flex: 1, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{ln.ing || s.tx(L.ingredientPh)}</span>
              <Icon name="chevron" size={11} style={{ color: C.muted }} />
            </div>
            {st.ingOpen > 0 && (
              <div style={{ position: 'absolute', zIndex: 6, insetInlineStart: 0, width: s.phone ? 200 : 220, top: '100%', marginTop: 3, background: C.elevated, border: `1px solid ${C.strong}`, borderRadius: 2, boxShadow: '0 12px 26px -12px rgba(10,8,5,.4)', padding: 6, opacity: st.ingOpen }}>
                <div ref={s.target('ing-search')} style={{ height: 30, display: 'flex', alignItems: 'center', padding: '0 4px', borderBottom: `1px solid ${C.accentSoft}`, ...caps(s.ar, 11), color: st.search ? C.ink : C.muted, marginBottom: 4 }}>
                  {st.search || s.tx(L.typeToSearch)}
                  <Caret on={!st.pick} />
                </div>
                {list.map((o, k) => (
                  <div key={o} ref={s.target(`ing-opt-${k}`)} style={{ padding: '7px 6px', ...caps(s.ar, 10), color: C.ink2, background: st.pick && k === 0 ? C.tint : 'transparent' }}>{o}</div>
                ))}
              </div>
            )}
          </div>
          <span ref={s.target(`ing-qty-${i}`)} dir="ltr" style={{ width: 56, height: 30, display: 'flex', alignItems: 'center', padding: '0 4px', borderBottom: `1px solid ${ln.qtyFocus ? C.accentSoft : C.strong}`, fontSize: 13, fontWeight: ln.qty ? 600 : 400, color: ln.qty ? C.ink : C.muted }}>
            {ln.qty || s.tx(L.qtyPh)}
            <Caret on={ln.qtyFocus} />
          </span>
          <span style={{ fontSize: 11, color: C.muted, flex: 1 }}>{ln.ing ? 'kg' : ''}</span>
          <span style={{ color: C.muted, fontSize: 13 }}>✕</span>
        </div>
      ))}
      <div style={{ display: 'flex', alignItems: 'center' }}>
        <span ref={s.target('ing-add')} style={{ ...caps(s.ar, 10), color: C.accentSoft, flex: 1, padding: '6px 0' }}>{s.tx(L.addIngredient)}</span>
        <span ref={s.target('ing-save')} style={{ ...caps(s.ar, 10), color: C.accentSoft, background: st.pressed === 'ing-save' ? 'rgba(139,26,26,.2)' : C.tint, border: `1px solid ${C.accentBorder}`, borderRadius: 2, padding: '6px 10px' }}>{s.tx(L.save)}</span>
      </div>
    </div>
  );
}

function GroupForm({ f, mark }) {
  const s = useStage();
  const ch = f.choices || [{}];
  return (
    <div style={{ background: C.surface, border: `1px solid ${C.border}`, borderRadius: 4, padding: '16px 14px', marginBottom: 14 }}>
      <FInput label={s.tx(L.groupName)} value={f.name} focus={f.nameFocus} tid="og-name" />
      <FInput label={s.tx(L.groupNameAr)} value={f.nameAr} focus={f.nameArFocus} tid="og-name-ar" rtl />
      <div style={{ display: 'flex', alignItems: 'center', gap: 18, marginBottom: 14 }}>
        <RCheck checked={f.req} label={s.tx(L.required)} tid="og-required" />
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8, ...caps(s.ar, 10), color: C.muted }}>
          {s.tx(L.max)}
          <span ref={s.target('og-max')} style={{ width: 40, padding: '4px 2px', borderBottom: `1px solid ${C.strong}`, fontSize: 13, fontWeight: 600, color: C.ink }}>{f.max ?? 1}</span>
        </span>
      </div>
      <div ref={s.target('og-ownqty')} style={{ padding: '4px 4px', marginInline: -4, borderRadius: 3, background: f.hiOwnQty ? `rgba(139,26,26,${0.08 * f.hiOwnQty})` : 'transparent' }}>
        <RCheck checked={f.ownQty} label={s.tx(L.ownQty)} />
        <Hint style={{ marginTop: 6 }}>{s.tx(L.ownQtyHelp)}</Hint>
      </div>
      <div ref={mark('choices')} />
      <FLabel style={{ marginTop: 14 }}>{s.tx(L.choices)}</FLabel>
      {ch.map((c, i) => (
        <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 6, opacity: c.fresh ?? 1 }}>
          <PlusTile size={22} />
          <span ref={s.target(`ch-name-${i}`)} style={{ flex: 1, height: 34, display: 'flex', alignItems: 'center', padding: '0 4px', borderBottom: `1px solid ${c.nameFocus ? C.accentSoft : C.strong}`, fontSize: 14, color: c.name ? C.ink : C.muted }}>
            {c.name || s.tx(L.choiceNamePh)}
            <Caret on={c.nameFocus} />
          </span>
          <span ref={s.target(`ch-price-${i}`)} dir="ltr" style={{ width: 74, height: 34, display: 'flex', alignItems: 'center', padding: '0 4px', borderBottom: `1px solid ${c.priceFocus ? C.accentSoft : C.strong}`, fontSize: 14, fontWeight: c.price ? 600 : 400, color: c.price ? C.ink : C.muted }}>
            {c.price || '+0.000'}
            <Caret on={c.priceFocus} />
          </span>
        </div>
      ))}
      <span ref={s.target('og-another')} style={{ display: 'inline-block', ...caps(s.ar, 10), color: C.muted, padding: '6px 0' }}>{s.tx(L.anotherChoice)}</span>
      <div style={{ display: 'flex', gap: 10, marginTop: 12 }}>
        <Btn kind="outline" size="lg" style={{ flex: 1, color: C.ink, height: 42 }}>{s.tx(L.discard)}</Btn>
        <Btn kind={f.ready ? 'primary' : 'disabled'} size="lg" tid="og-save" pressed={f.pressed} style={{ flex: 1, height: 42, ...(f.ready ? {} : { background: '#7d736a', borderColor: '#7d736a' }) }}>{s.tx(L.saveGroup)}</Btn>
      </div>
    </div>
  );
}

export { fill };
