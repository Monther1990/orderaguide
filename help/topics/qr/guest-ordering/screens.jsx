// Re-created ORDERA guest QR menu (phone, 390×844; the top 44 px sit under the device notch, so the
// guest page itself is 390×800). Measured on the live menu of Saffron Table UAT (research/qr/NOTES.md).
// Every part is a pure function of the state passed in. Shared by all qr/* areas.
import { createContext, useContext, useLayoutEffect, useRef, useState } from 'react';
import { F, Money, Rial } from '../../../ui/kit.jsx';
import { useStage } from '../../../ui/stage.jsx';
import { CATS, DISH, L, fill } from './labels.js';

// Guest-menu colours (its muted ink is lighter than the admin's).
export const G = {
  base: '#f7f4ef', el: '#ffffff', surface: '#fdfbf8', ink: '#0a0805', ink2: '#4a4540', muted: '#9a9088',
  accent: '#8b1a1a', accentSoft: '#b52626', tint: 'rgba(139,26,26,0.08)', border: 'rgba(10,8,5,0.1)',
  strong: 'rgba(10,8,5,0.22)', warning: '#b5701a', warnTint: 'rgba(181,112,26,0.14)', gold: '#c8a24a',
  star: '#C9A227', success: '#2d6a4f', overlay: 'rgba(10,8,5,0.55)',
};
export const VIEW_H = 800; // the guest page below the notch

// ---------- language (the Language topic flips it inside the composition) ----------
const LangCtx = createContext(null);
/** { s, ar, t } — t({en, ar}) picks the text in the guest page's language. */
export function useG() {
  const s = useStage();
  const o = useContext(LangCtx);
  const ar = o ? o === 'ar' : s.ar;
  return { s, ar, t: (x) => (x == null ? '' : typeof x === 'string' ? x : ar ? x.ar ?? x.en : x.en) };
}

// ---------- type helpers ----------
export function cap(ar, size = 11) {
  return ar
    ? { fontFamily: F.ar, fontSize: size + 1, fontWeight: 500, letterSpacing: 0 }
    : { fontFamily: F.ui, fontSize: size, fontWeight: 500, letterSpacing: '0.05em', textTransform: 'uppercase' };
}
export function disp(ar, size, weight = 300) {
  return ar
    ? { fontFamily: F.ar, fontSize: Math.round(size * 0.78), fontWeight: weight >= 400 ? 500 : 400, lineHeight: 1.4, letterSpacing: 0 }
    : { fontFamily: F.display, fontSize: size, fontWeight: weight, lineHeight: 1.15, letterSpacing: '-0.01em' };
}
export function prose(ar, size = 17) {
  return ar
    ? { fontFamily: F.ar, fontSize: size - 3, color: G.ink2, lineHeight: 1.7 }
    : { fontFamily: F.display, fontStyle: 'italic', fontSize: size + 1, color: G.ink2, lineHeight: 1.5 };
}
const btnText = (ar) => (ar ? { fontFamily: F.ar, fontSize: 12, fontWeight: 500 } : { fontFamily: F.ui, fontSize: 11, fontWeight: 500, letterSpacing: '0.12em', textTransform: 'uppercase' });
export const money = (v) => v.toFixed(3);

/** Soft glow ring used to point at something without tapping it. */
export const glowRing = (on) => (on ? { boxShadow: `0 0 0 3px ${G.tint}, 0 0 0 1px rgba(139,26,26,0.35)` } : {});

// ---------- scroll that follows targets (measured, so it works in EN and AR) ----------
/** plan: [[step, frame, targetId | px, dur, screenY]] — glides so the target's top sits at screenY. */
export function useScroll(plan, top = 120) {
  const s = useStage();
  const [ys, setYs] = useState({});
  const applied = useRef(0);
  let v = 0;
  for (const [st, f, id, dur = 16, at] of plan) {
    const p = s.prog(st, f, dur);
    if (p <= 0) break;
    const goal = typeof id === 'number' ? id : ys[id] != null ? Math.max(0, ys[id] - (at ?? top)) : null;
    if (goal == null) continue;
    v += (goal - v) * p;
  }
  applied.current = v;
  useLayoutEffect(() => {
    const root = s.rootRef.current;
    if (!root) return;
    const rr = root.getBoundingClientRect();
    const scale = rr.width / root.offsetWidth || 1;
    const next = { ...ys };
    let changed = false;
    for (const [, , id] of plan) {
      if (typeof id !== 'string') continue;
      const el = s.targets.current.get(id);
      if (!el) continue;
      const r = el.getBoundingClientRect();
      if (!r.width && !r.height) continue;
      const y = (r.top - rr.top) / scale + applied.current;
      if (next[id] == null || Math.abs(next[id] - y) > 0.5) { next[id] = y; changed = true; }
    }
    if (changed) setYs(next);
  });
  return v;
}

// ---------- frame ----------
/** The phone screen: status-bar space under the notch, then the guest page (390×800). */
export function GuestScreen({ lang, children }) {
  const s = useStage();
  const l = lang || s.lang;
  return (
    <LangCtx.Provider value={l}>
      <div dir={l === 'ar' ? 'rtl' : 'ltr'} lang={l} style={{ position: 'absolute', inset: 0, background: G.base, color: G.ink, fontFamily: l === 'ar' ? F.ar : F.ui, overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: 44, left: 0, right: 0, bottom: 0, overflow: 'hidden' }}>{children}</div>
      </div>
    </LangCtx.Provider>
  );
}

/** A scrolling page inside the guest screen. */
export function Page({ scroll = 0, children, opacity = 1 }) {
  return (
    <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', opacity }}>
      <div style={{ transform: `translateY(${-scroll}px)` }}>{children}</div>
    </div>
  );
}

// ---------- small parts ----------
export function PrimaryBtn({ tid, children, pressed, flash, h = 46, style, disabled }) {
  const { s, ar } = useG();
  return (
    <div
      ref={tid ? s.target(tid) : undefined}
      style={{
        display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 4, height: h, borderRadius: 2,
        background: disabled ? G.muted : flash ? G.accent : G.ink, color: G.base, ...btnText(ar),
        transform: pressed ? 'scale(0.985)' : undefined, whiteSpace: 'nowrap', ...style,
      }}
    >
      {children}
    </div>
  );
}
export function GhostBtn({ tid, children, pressed, h = 46, style, glow }) {
  const { s, ar } = useG();
  return (
    <div
      ref={tid ? s.target(tid) : undefined}
      style={{
        display: 'flex', alignItems: 'center', justifyContent: 'center', height: h, padding: '0 32px', borderRadius: 2,
        border: `1px solid ${pressed ? G.accent : G.strong}`, color: pressed ? G.accent : G.ink, ...btnText(ar),
        transform: pressed ? 'scale(0.985)' : undefined, whiteSpace: 'nowrap', ...glowRing(glow), ...style,
      }}
    >
      {children}
    </div>
  );
}
/** "4.800 ﷼" — price then glyph, Latin digits. */
function Price({ v, size = 13, color = G.ink, weight = 600 }) {
  return <Money v={v} size={size} weight={weight} color={color} />;
}
function Svg({ size = 20, children, sw = 1.6 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {children}
    </svg>
  );
}
export const BellIcon = ({ size = 24 }) => <Svg size={size}><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9" /><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0" /></Svg>;
export const ReceiptIcon = ({ size = 20 }) => <Svg size={size}><path d="M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1Z" /><path d="M16 8h-6M16 12h-6M10 16h-2" /></Svg>;
export const CheckIcon = ({ size = 20 }) => <Svg size={size}><path d="M20 6 9 17l-5-5" /></Svg>;
const CartIcon = () => <Svg size={18}><circle cx="9" cy="20" r="1.2" /><circle cx="18" cy="20" r="1.2" /><path d="M2.5 3h3l2.6 12.2a1.5 1.5 0 0 0 1.5 1.2h8.3a1.5 1.5 0 0 0 1.5-1.1L21.5 8H6.4" /></Svg>;
const SearchIcon = () => <Svg size={16}><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></Svg>;
const StarIcon = ({ size, filled }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
    <path d="M12 2.5l2.9 5.9 6.5.9-4.7 4.6 1.1 6.5L12 17.3l-5.8 3.1 1.1-6.5L2.6 9.3l6.5-.9L12 2.5z" fill={filled ? G.star : 'none'} stroke={filled ? G.star : G.strong} strokeWidth="1.2" strokeLinejoin="round" />
  </svg>
);

/** Restaurant logo (stand-in for Saffron Table's own image). */
export function Logo({ size = 96 }) {
  return (
    <div style={{ width: size, height: size, borderRadius: size > 60 ? 0 : 10, background: '#fdf9ee', display: 'grid', placeItems: 'center', flex: 'none' }}>
      <svg width={size * 0.8} height={size * 0.8} viewBox="0 0 80 80" aria-hidden="true">
        <circle cx="40" cy="30" r="18" fill="none" stroke="#1f2f55" strokeWidth="2" />
        <path d="M40 16c5 6 5 14 0 22-5-8-5-16 0-22z" fill="#1f2f55" />
        <path d="M27 24c7 1 11 6 12 14-8-1-12-6-12-14zM53 24c-7 1-11 6-12 14 8-1 12-6 12-14z" fill="#1f2f55" />
        <path d="M30 44c6 3 14 3 20 0" stroke="#c8643a" strokeWidth="2" fill="none" />
        <circle cx="40" cy="10" r="2.2" fill="#1f2f55" />
        {size > 60 && <text x="40" y="66" textAnchor="middle" fontFamily="Georgia, serif" fontSize="8.5" letterSpacing="0.8" fill="#1f2f55">SAFFRON TABLE</text>}
      </svg>
    </div>
  );
}

/** Simple dish picture (placeholder art, not a photo). */
export function DishArt({ art, w = '100%', h = 200 }) {
  const P = {
    machboos: { bg: '#5c4030', rice: '#e3b64a', meat: '#8a4a22', extra: '#f2d24b' },
    shuwa: { bg: '#3e3a36', rice: '#e8c25a', meat: '#4a2c1c', extra: '#c8432b' },
    hammour: { bg: '#c9ccd0', rice: '#e9e4d6', meat: '#e8c9a8', extra: '#4e6b3a', pan: '#2a2a2a' },
    prawns: { bg: '#4a3b2f', rice: '#e8c25a', meat: '#e07a4b', extra: '#f2d24b' },
    taouk: { bg: '#5a4636', rice: '#d9c7a0', meat: '#d8a05a', extra: '#6a8f3e' },
    hummus: { bg: '#6a5442', rice: '#e8d6b0', meat: '#c9a46a', extra: '#b0283a' },
    cake: { bg: '#7a6352', rice: '#f1e3c4', meat: '#e9c46a', extra: '#7c9a52' },
    water: { bg: '#b8c4cc', rice: '#e6eef2', meat: '#cfdde6', extra: '#9fb8c8' },
  };
  if (art === 'karak') {
    return (
      <svg width={w} height={h} viewBox="0 0 360 200" preserveAspectRatio="xMidYMid slice" style={{ display: 'block' }} aria-hidden="true">
        <rect width="360" height="200" fill="#6f4a30" />
        <ellipse cx="180" cy="160" rx="120" ry="34" fill="#b68a4a" />
        <ellipse cx="180" cy="156" rx="96" ry="24" fill="#c89c58" />
        <path d="M140 60h80l-8 92c-1 8-8 12-32 12s-31-4-32-12z" fill="rgba(255,255,255,0.35)" />
        <path d="M144 82h72l-6 70c-1 6-7 9-30 9s-29-3-30-9z" fill="#d6a468" />
        <ellipse cx="180" cy="82" rx="36" ry="6" fill="#e7c08a" />
        <ellipse cx="262" cy="150" rx="14" ry="9" fill="#5a2e18" />
        <ellipse cx="276" cy="160" rx="13" ry="8" fill="#4d2714" />
      </svg>
    );
  }
  const c = P[art] || P.machboos;
  return (
    <svg width={w} height={h} viewBox="0 0 360 200" preserveAspectRatio="xMidYMid slice" style={{ display: 'block' }} aria-hidden="true">
      <rect width="360" height="200" fill={c.bg} />
      <ellipse cx="180" cy="104" rx="150" ry="92" fill={c.pan || '#b9b2a6'} />
      <ellipse cx="180" cy="102" rx="132" ry="80" fill={c.pan ? '#3a3a3a' : '#d8d1c4'} />
      <ellipse cx="176" cy="104" rx="108" ry="62" fill={c.rice} />
      {[...Array(18)].map((_, i) => (
        <circle key={i} cx={100 + ((i * 37) % 150)} cy={66 + ((i * 23) % 76)} r="2.2" fill="rgba(255,255,255,0.45)" />
      ))}
      <ellipse cx="160" cy="92" rx="44" ry="26" fill={c.meat} transform="rotate(-18 160 92)" />
      <ellipse cx="206" cy="104" rx="38" ry="22" fill={c.meat} opacity="0.92" transform="rotate(22 206 104)" />
      <circle cx="246" cy="138" r="16" fill={c.extra} />
      <circle cx="120" cy="128" r="6" fill={c.extra} opacity="0.8" />
    </svg>
  );
}

const CHIP_ART = { mains: 'machboos', small: 'hummus', desserts: 'cake', drinks: 'karak', room: 'water' };

/** The language button: shows the OTHER language's name. */
function LangBtn({ tid = 'lang', pressed }) {
  const { s, ar, t } = useG();
  return (
    <span
      ref={s.target(tid)}
      style={{
        display: 'inline-flex', alignItems: 'center', justifyContent: 'center', height: 44, padding: '0 14px', borderRadius: 2,
        border: `1px solid ${G.strong}`, fontFamily: ar ? F.ui : F.ar, fontSize: ar ? 11 : 12, fontWeight: 500,
        letterSpacing: ar ? '0.05em' : 0, textTransform: ar ? 'uppercase' : 'none', transform: pressed ? 'scale(0.96)' : undefined, flex: 'none',
      }}
    >
      {t(L.langBtn)}
    </span>
  );
}

// ---------- 1. Welcome / table of contents ----------
export function TocPage({ scroll = 0, glowTable, pressView }) {
  const { s, ar, t } = useG();
  return (
    <Page scroll={scroll}>
      <div style={{ padding: '24px 24px 80px' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <span ref={s.target('toc-table')} style={{ ...cap(ar), color: G.muted, padding: '4px 6px', margin: '-4px -6px', borderRadius: 2, ...glowRing(glowTable) }}>{t(L.table)}</span>
          <LangBtn />
        </div>
        <div style={{ marginTop: 64 }}><Logo size={96} /></div>
        <div style={{ ...disp(ar, 44, 300), marginTop: 16 }}>{t(L.brand)}</div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 22, marginTop: 10 }}>
          <span style={{ width: 24, height: 1, background: G.accent }} />
          <span style={{ ...cap(ar), color: G.muted }}>{t(L.sector)}</span>
        </div>
        <div style={{ marginTop: 78 }}>
          {CATS.map((c) => (
            <div key={c.id} ref={s.target(`toc-${c.id}`)} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12, height: 72, borderBottom: `1px solid ${G.border}` }}>
              <span style={{ ...disp(ar, 28, 400) }}>{t(c.name)}</span>
              <span style={{ ...cap(ar), color: G.muted }}>{c.n === 1 ? t(L.oneItem) : t(fill(L.itemsN, { n: c.n }))}</span>
            </div>
          ))}
        </div>
        <div style={{ display: 'flex', justifyContent: 'center', marginTop: 48 }}>
          <GhostBtn tid="view-full" pressed={pressView} h={48}>{t(L.viewFullMenu)}</GhostBtn>
        </div>
      </div>
    </Page>
  );
}

// ---------- 2. Browse ----------
function BrowseHeader({ count = 0, search = '', focus, chip = 'mains', cartPressed }) {
  const { s, ar, t } = useG();
  const searching = !!search;
  const blink = focus && Math.floor(s.frame / 15) % 2 === 0;
  return (
    <div style={{ background: G.base, borderBottom: `1px solid ${G.border}`, padding: '16px 19px 0' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, height: 44 }}>
        <div style={{ width: 44, height: 44, borderRadius: 10, overflow: 'hidden', flex: 'none' }}><Logo size={44} /></div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ ...disp(ar, 24, 300), whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{t(L.brand)}</div>
          <div style={{ ...cap(ar), color: G.muted, marginTop: 1 }}>{t(L.table)}</div>
        </div>
        <LangBtn />
        <span ref={s.target('cart-btn')} style={{ position: 'relative', width: 44, height: 44, border: `1px solid ${G.strong}`, borderRadius: 2, display: 'grid', placeItems: 'center', flex: 'none', transform: cartPressed ? 'scale(0.95)' : undefined }}>
          <CartIcon />
          {count > 0 && (
            <span style={{ position: 'absolute', top: -6, insetInlineEnd: -6, minWidth: 18, height: 18, borderRadius: 9, background: G.accent, color: G.base, fontFamily: F.ui, fontSize: 10, fontWeight: 600, display: 'grid', placeItems: 'center' }}>{count}</span>
          )}
        </span>
      </div>
      <div ref={s.target('search')} style={{ display: 'flex', alignItems: 'center', gap: 10, height: 51, marginTop: 11, padding: '0 12px', borderBottom: `1px solid ${focus || searching ? G.accentSoft : G.strong}` }}>
        <span style={{ color: G.muted, display: 'flex' }}><SearchIcon /></span>
        <span style={{ flex: 1, fontSize: 16, color: searching ? G.ink : G.muted, whiteSpace: 'nowrap', overflow: 'hidden' }}>
          {searching ? search : !focus ? t(L.searchMenu) : ''}
          {focus && <span style={{ display: 'inline-block', width: 1.5, height: 18, marginInlineStart: 1, verticalAlign: 'middle', background: blink ? G.ink : 'transparent' }} />}
          {focus && !searching && <span style={{ color: G.muted }}>{t(L.searchMenu)}</span>}
        </span>
        {searching && <span ref={s.target('search-clear')} style={{ color: G.muted, fontSize: 17, width: 28, textAlign: 'center' }}>✕</span>}
      </div>
      {!searching && (
        <div style={{ display: 'flex', gap: 22, height: 90, alignItems: 'stretch', overflow: 'hidden', marginInline: -19, paddingInline: 19 }}>
          {CATS.map((c) => {
            const on = c.id === chip;
            return (
              <div key={c.id} ref={s.target(`chip-${c.id}`)} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 8, flex: 'none' }}>
                <span style={{ width: 44, height: 44, borderRadius: 2, overflow: 'hidden', background: G.el }}>
                  <DishArt art={CHIP_ART[c.id]} h={44} />
                </span>
                <span style={{ ...cap(ar), color: on ? G.accent : G.ink2, whiteSpace: 'nowrap' }}>{t(c.name)}</span>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

function FeaturedCard({ dish, tid, glow }) {
  const { s, ar, t } = useG();
  return (
    <div ref={tid ? s.target(tid) : undefined} style={{ background: G.surface, border: `1px solid ${G.border}`, borderRadius: 4, overflow: 'hidden', marginBottom: 17, ...glowRing(glow) }}>
      <DishArt art={dish.art} h={200} />
      <div style={{ display: 'flex', gap: 12, padding: '17px 16px 18px' }}>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ ...cap(ar), color: G.accent, marginTop: 6 }}>{t(L.featured)}</div>
          <div style={{ ...disp(ar, 24, 400), marginTop: 6 }}>{t(dish.name)}</div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', fontFamily: F.ui, fontSize: 15, fontWeight: 600 }}>
          <span dir="ltr">{money(dish.price)}</span>
          <span style={{ marginTop: 2 }}><Rial size={15} /></span>
        </div>
      </div>
    </div>
  );
}

export function DishCard({ dish, tid, glow, catCaption, pressed }) {
  const { s, ar, t } = useG();
  return (
    <div
      ref={tid ? s.target(tid) : undefined}
      style={{ background: G.surface, border: `1px solid ${G.border}`, borderRadius: 4, overflow: 'hidden', minHeight: 252, ...glowRing(glow), transform: pressed ? 'scale(0.98)' : undefined }}
    >
      {dish.art ? (
        <DishArt art={dish.art} h={127} />
      ) : (
        <div style={{ height: 127, background: G.el, display: 'grid', placeItems: 'center', fontFamily: F.display, fontSize: 44, fontWeight: 300, color: G.muted }}>{t(dish.name).slice(0, 1)}</div>
      )}
      <div style={{ padding: '14px 16px 16px' }}>
        {catCaption && <div style={{ ...cap(ar), color: G.muted, marginBottom: 2 }}>{t(catCaption)}</div>}
        <div style={{ ...disp(ar, 20, 400), minHeight: catCaption ? 0 : 46 }}>{t(dish.name)}</div>
        {dish.desc && <div style={{ fontSize: ar ? 12 : 11, fontWeight: 500, color: G.ink2, marginTop: 4, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{t(dish.desc)}</div>}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 6 }}>
          <Price v={dish.price} />
          <span style={{ ...cap(ar), color: G.muted }} dir={ar ? 'rtl' : 'ltr'}>{dish.mins} {t(L.min)}</span>
        </div>
      </div>
    </div>
  );
}

/**
 * The full menu. st: { count, search, focus, chip, glowFeatured, glowCard, pressCard, cartPressed }.
 * Targets: search, chip-<id>, feat-0, sec-mains, sec-desserts, card-machboos, res-karak, cart-btn.
 */
export function BrowsePage({ scroll = 0, st = {} }) {
  const { s, ar, t } = useG();
  const D = DISH;
  if (st.search) {
    return (
      <Page>
        <BrowseHeader count={st.count} search={st.search} focus={st.focus} />
        <div style={{ padding: '24px 16px' }}>
          <div style={{ ...cap(ar), color: G.muted, marginBottom: 15 }}>{t(L.oneFound)}</div>
          <div style={{ width: 172 }}>
            <DishCard dish={D.karak} tid="res-karak" catCaption={CATS[3].name} glow={st.glowCard} />
          </div>
        </div>
      </Page>
    );
  }
  const Section = ({ id, name, dishes }) => (
    <div style={{ marginTop: 48 }}>
      <div ref={s.target(`sec-${id}`)} style={{ ...disp(ar, 32, 300) }}>{t(name)}</div>
      <div style={{ width: 32, height: 1, background: G.accent, margin: '10px 0 24px' }} />
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 15 }}>
        {dishes.map((d) => (
          <DishCard key={d} dish={D[d]} tid={`card-${d}`} glow={st.glowCard === d} pressed={st.pressCard === d} />
        ))}
      </div>
    </div>
  );
  return (
    <Page scroll={scroll}>
      <BrowseHeader count={st.count} focus={st.focus} chip={st.chip} cartPressed={st.cartPressed} />
      <div style={{ padding: '24px 16px 160px' }}>
        <FeaturedCard dish={D.machboos} tid="feat-0" glow={st.glowFeatured} />
        <FeaturedCard dish={D.shuwa} />
        <FeaturedCard dish={D.hammour} />
        <Section id="mains" name={CATS[0].name} dishes={['machboos', 'shuwa', 'mishkak', 'hammour', 'prawns', 'taouk']} />
      </div>
    </Page>
  );
}

// ---------- floating buttons + order bar ----------
function CooldownRing({ left, color }) {
  const r = 26;
  const c = 2 * Math.PI * r;
  return (
    <svg viewBox="0 0 60 60" style={{ position: 'absolute', inset: -2, width: 'calc(100% + 4px)', height: 'calc(100% + 4px)', transform: 'rotate(-90deg)' }} aria-hidden="true">
      <circle cx="30" cy="30" r={r} fill="none" stroke={color} strokeWidth="1.5" strokeDasharray={c} strokeDashoffset={c * (1 - left)} />
    </svg>
  );
}
/**
 * Bill (white) above bell (black), bottom inline-end. bar: order bar showing (buttons move up).
 * bell / bill: { done, left (0..1 cooldown), pressed, glow }.
 */
export function Fabs({ bar, bell = {}, bill = {}, up = 0 }) {
  const { s } = useG();
  const bottom = (bar ? 96 : 24) + up;
  return (
    <div style={{ position: 'absolute', insetInlineEnd: 20, bottom, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10, zIndex: 20 }}>
      <span
        ref={s.target('fab-bill')}
        style={{
          position: 'relative', width: 52, height: 52, borderRadius: '50%', background: G.el, border: `1px solid ${G.strong}`, color: G.ink2,
          display: 'grid', placeItems: 'center', boxShadow: '0 6px 18px -8px rgba(10,8,5,0.35)', transform: bill.pressed ? 'scale(0.92)' : undefined, ...glowRing(bill.glow),
        }}
      >
        {bill.done ? <CheckIcon /> : <ReceiptIcon />}
        {bill.left > 0 && <CooldownRing left={bill.left} color={G.accentSoft} />}
      </span>
      <span
        ref={s.target('fab-bell')}
        style={{
          position: 'relative', width: 60, height: 60, borderRadius: '50%', background: G.ink, color: G.base,
          display: 'grid', placeItems: 'center', boxShadow: '0 8px 22px -8px rgba(10,8,5,0.5)', transform: bell.pressed ? 'scale(0.92)' : undefined, ...glowRing(bell.glow),
        }}
      >
        {bell.done ? <CheckIcon size={22} /> : <BellIcon />}
        {bell.left > 0 && <CooldownRing left={bell.left} color={bell.done ? 'rgba(255,255,255,0.55)' : G.accentSoft} />}
      </span>
    </div>
  );
}

/** "YOUR ORDER · 1 ITEM   4.800 ﷼" — black bar at the bottom of the menu. */
export function OrderBar({ show = 1, count = 1, total, flash, pressed, glow }) {
  const { s, ar, t } = useG();
  if (show <= 0) return null;
  return (
    <div
      ref={s.target('order-bar')}
      style={{
        position: 'absolute', insetInline: 16, bottom: 16, height: 46, borderRadius: 2, zIndex: 21,
        background: flash ? G.accent : G.ink, color: G.base, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 32px',
        opacity: show, transform: `translateY(${(1 - show) * 30}px) ${pressed ? 'scale(0.985)' : ''}`, ...glowRing(glow),
      }}
    >
      <span style={{ ...cap(ar), color: G.base }}>
        {t(L.yourOrder)} <span style={{ opacity: 0.7 }}>· {count === 1 ? t(L.oneItem) : t(fill(L.itemsN, { n: count }))}</span>
      </span>
      <Money v={total} size={11} weight={600} color={G.base} />
    </div>
  );
}

// ---------- sheets ----------
/** Bottom sheet over a dimmed, blurred page. `top` = fixed top (tall sheets) or auto height. */
export function Sheet({ open, top, children, footer, zIndex = 40, closeX, closeTid, radius = 6 }) {
  const { s } = useG();
  if (open <= 0) return null;
  return (
    <div style={{ position: 'absolute', inset: 0, zIndex }}>
      <div style={{ position: 'absolute', inset: 0, background: G.overlay, opacity: open, backdropFilter: `blur(${4 * open}px)` }} />
      <div
        style={{
          position: 'absolute', insetInline: 0, bottom: 0, top: top ?? 'auto', background: G.el, borderRadius: `${radius}px ${radius}px 0 0`,
          transform: `translateY(${(1 - open) * 100}%)`, display: 'flex', flexDirection: 'column', overflow: 'visible',
        }}
      >
        {closeX && (
          <span ref={closeTid ? s.target(closeTid) : undefined} style={{ position: 'absolute', top: -4, insetInlineEnd: 16, zIndex: 3, width: 32, height: 32, borderRadius: '50%', background: G.surface, border: `1px solid ${G.border}`, color: G.muted, display: 'grid', placeItems: 'center', fontSize: 18 }}>×</span>
        )}
        <div style={{ flex: 1, overflow: 'hidden', borderRadius: `${radius}px ${radius}px 0 0`, position: 'relative' }}>{children}</div>
        {footer}
      </div>
    </div>
  );
}
const Handle = ({ style }) => <div style={{ width: 36, height: 4, borderRadius: 2, background: G.strong, margin: '0 auto', ...style }} />;
const Rule = ({ w = 24, style }) => <div style={{ width: w, height: 1, background: G.accent, ...style }} />;

/**
 * The dish sheet (Saffron Chicken Machboos). st: { scroll, choice (-1|0|1), warn, qty, pressed, flash, glowAllergen }.
 * Targets: dish-name, dish-allergen, dish-group, opt-0, opt-1, qty-minus, qty-plus, qty-row, dish-add.
 */
export function DishSheet({ open, st = {} }) {
  const { s, ar, t } = useG();
  const d = DISH.machboos;
  const qty = st.qty ?? 1;
  const choice = st.choice ?? -1;
  const unit = d.price + (choice >= 0 ? d.options[choice].add : 0);
  const footer = (
    <div style={{ padding: '17px 24px 16px', borderTop: `1px solid ${G.border}`, background: G.el }}>
      <PrimaryBtn tid="dish-add" pressed={st.pressed} flash={st.flash}>
        {t(L.addToOrder)} · <Money v={unit * qty} size={11} weight={500} color={G.base} />
      </PrimaryBtn>
    </div>
  );
  return (
    <Sheet open={open} top={64} footer={footer} closeX closeTid="dish-close">
      <div style={{ transform: `translateY(${-(st.scroll || 0)}px)` }}>
        <div style={{ height: 22, display: 'flex', alignItems: 'center' }}><Handle /></div>
        <DishArt art={d.art} h={293} />
        <div style={{ padding: '23px 24px 40px' }}>
          <div ref={s.target('dish-name')} style={{ display: 'flex', alignItems: 'flex-start', gap: 14 }}>
            <div style={{ flex: 1, ...disp(ar, 32, 300) }}>{t(d.name)}</div>
            <div style={{ paddingTop: 4 }}><Money v={d.price} size={17} weight={600} /></div>
          </div>
          <div style={{ fontSize: 15, lineHeight: 1.6, color: G.ink2, marginTop: 8 }}>{t(d.desc)}</div>
          <div style={{ ...cap(ar), color: G.muted, marginTop: 4 }} dir={ar ? 'rtl' : 'ltr'}>680 {t(L.kcal)}</div>
          <div ref={s.target('dish-allergen')} style={{ display: 'inline-flex', alignItems: 'center', gap: 6, marginTop: 8, padding: 2, borderRadius: 8, ...glowRing(st.glowAllergen) }}>
            <span style={{ color: G.warning, fontSize: 14 }}>⚠</span>
            <span style={{ fontFamily: F.ui, fontSize: 11, fontWeight: 500, color: G.warning, background: G.warnTint, padding: '3px 8px', borderRadius: 8 }}>{t(L.nuts)}</span>
          </div>
          <div style={{ ...cap(false), color: G.muted, marginTop: 8 }} dir="ltr">{t(L.macros)}</div>
          <Rule style={{ marginTop: 32 }} />
          <div style={{ ...prose(ar, 17), marginTop: 18 }}>{t(d.chef)}</div>
          <div ref={s.target('dish-group')} style={{ marginTop: 40 }}>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 8 }}>
              <span style={{ ...cap(ar), color: G.ink }}>{t(d.group)}</span>
              <span style={{ ...cap(ar), color: st.warn ? G.accent : G.muted }}>{t(L.required)}</span>
            </div>
            <Rule style={{ marginTop: 10, marginBottom: 8 }} />
            {d.options.map((o, i) => {
              const on = choice === i;
              return (
                <div key={i} ref={s.target(`opt-${i}`)} style={{ display: 'flex', alignItems: 'center', gap: 11, height: 49, borderBottom: `1px solid ${G.border}` }}>
                  <span style={{ width: 16, height: 16, borderRadius: '50%', border: `1px solid ${on ? G.accent : G.strong}`, background: on ? G.accent : 'transparent', boxShadow: on ? `inset 0 0 0 3px ${G.el}` : 'none', flex: 'none' }} />
                  <span style={{ flex: 1, fontSize: 15, fontWeight: on ? 600 : 400 }}>{t(o.name)}</span>
                  {o.add > 0 && <span dir="ltr" style={{ fontFamily: F.ui, fontSize: 13, fontWeight: 600 }}>+{money(o.add)}</span>}
                </div>
              );
            })}
          </div>
          <div ref={s.target('qty-row')} style={{ display: 'flex', alignItems: 'center', marginTop: 40 }}>
            <span style={{ ...cap(ar), color: G.ink, flex: 1 }}>{t(L.quantity)}</span>
            <QtyBox tid="qty-minus">−</QtyBox>
            <span style={{ width: 58, textAlign: 'center', fontFamily: F.ui, fontSize: 17, fontWeight: 600 }}>{qty}</span>
            <QtyBox tid="qty-plus" pressed={st.plusPressed}>+</QtyBox>
          </div>
        </div>
      </div>
    </Sheet>
  );
}
function QtyBox({ tid, children, size = 44, pressed }) {
  const { s } = useG();
  return (
    <span ref={tid ? s.target(tid) : undefined} style={{ width: size, height: size, border: `1px solid ${G.strong}`, borderRadius: 2, display: 'grid', placeItems: 'center', fontFamily: F.ui, fontSize: size > 40 ? 17 : 15, flex: 'none', background: pressed ? G.tint : 'transparent' }}>
      {children}
    </span>
  );
}

/** Bill maths for the cart / review / status pages (VAT 5 %, tip on the subtotal). */
export function totals(qty = 1, tipRate = 0) {
  const sub = 4.8 * qty;
  const tax = Math.round(sub * 0.05 * 1000) / 1000;
  const tip = Math.round(sub * tipRate * 1000) / 1000;
  return { sub, tax, tip, total: sub + tax + tip };
}

function TotalRow({ label, v, strong, tid }) {
  const { s, ar } = useG();
  return (
    <div ref={tid ? s.target(tid) : undefined} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '4px 0' }}>
      <span style={strong ? { ...cap(ar), color: G.ink } : { fontSize: 13, color: G.ink2 }}>{label}</span>
      <Money v={v} size={strong ? 17 : 13} weight={600} />
    </div>
  );
}
function UnderInput({ tid, value, placeholder, focus, rows }) {
  const { s } = useG();
  const blink = focus && Math.floor(s.frame / 15) % 2 === 0;
  return (
    <div ref={tid ? s.target(tid) : undefined} style={{ minHeight: rows ? 76 : 51, padding: '12px 0', borderBottom: `1px solid ${focus ? G.accent : G.strong}`, fontSize: 16, color: value ? G.ink : G.muted, lineHeight: 1.6 }}>
      <span dir="auto">{value || (focus ? '' : placeholder)}</span>
      {focus && <span style={{ display: 'inline-block', width: 1.5, height: 18, marginInlineStart: 1, verticalAlign: 'middle', background: blink ? G.ink : 'transparent' }} />}
    </div>
  );
}

/**
 * Your order (cart sheet). st: { scroll, qty, note, noteFocus, tip (0 | 0.1 | 0.15), email, emailFocus, phone, phoneFocus,
 * pressed, glowRewards }. Targets: cart-line, cart-minus, cart-plus, cart-notes, tip-10, tip-15, tip-none, cart-rewards,
 * cart-email, cart-phone, cart-total, place-order.
 */
export function CartSheet({ open, st = {} }) {
  const { s, ar, t } = useG();
  const d = DISH.machboos;
  const qty = st.qty ?? 1;
  const tipRate = st.tip ?? 0;
  const T = totals(qty, tipRate);
  const tips = [['tip-10', '10%', 0.1], ['tip-15', '15%', 0.15], ['tip-none', t(L.noTip), 0]];
  return (
    <Sheet open={open} top={64} zIndex={42}>
      <div style={{ transform: `translateY(${-(st.scroll || 0)}px)`, padding: '24px 24px 40px' }}>
        <div style={{ ...disp(ar, 32, 300) }}>{t(L.yourOrder)}</div>
        <div ref={s.target('cart-line')} style={{ display: 'flex', alignItems: 'center', gap: 10, marginTop: 30, paddingBottom: 14, borderBottom: `1px solid ${G.border}` }}>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ ...disp(ar, 17, 400), lineHeight: 1.6 }}>{t(d.name)}</div>
            <div style={{ ...cap(ar), color: G.muted }}>{t(d.options[1].name)}</div>
          </div>
          <QtyBox tid="cart-minus" size={32}>−</QtyBox>
          <span style={{ width: 26, textAlign: 'center', fontFamily: F.ui, fontSize: 15, fontWeight: 600 }}>{qty}</span>
          <QtyBox tid="cart-plus" size={32}>+</QtyBox>
          <span style={{ width: 64, textAlign: 'end', fontFamily: F.ui, fontSize: 13, fontWeight: 600 }} dir="ltr">{money(4.8 * qty)}</span>
        </div>
        <div style={{ ...prose(ar, 17), marginTop: 24 }}>{t(L.completeWith)}</div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 11, marginTop: 8, padding: 9, background: G.surface, border: `1px solid ${G.border}`, borderRadius: 4 }}>
          <span style={{ width: 44, height: 44, borderRadius: 2, overflow: 'hidden', flex: 'none' }}><DishArt art="karak" h={44} /></span>
          <div>
            <div style={{ ...disp(ar, 15, 400) }}>{t(DISH.karak.name)}</div>
            <Money v={0.7} size={11} weight={600} color={G.muted} />
          </div>
        </div>
        <div style={{ ...cap(ar), color: G.ink, marginTop: 30 }}>{t(L.discountCode)}</div>
        <div style={{ display: 'flex', alignItems: 'flex-end', gap: 11 }}>
          <div style={{ flex: 1 }}><UnderInput value="" placeholder="" /></div>
          <GhostBtn h={44} style={{ width: 80, padding: 0 }}>{t(L.apply)}</GhostBtn>
        </div>
        <div style={{ ...cap(ar), color: G.ink, marginTop: 30 }}>{t(L.orderNotes)}</div>
        <UnderInput tid="cart-notes" rows value={st.note} placeholder={t(L.orderNotesHint)} focus={st.noteFocus} />
        <div style={{ ...cap(ar), color: G.ink, marginTop: 37 }}>{t(L.addTip)}</div>
        <div style={{ display: 'flex', gap: 19, marginTop: 12 }}>
          {tips.map(([id, label, rate]) => {
            const on = tipRate === rate;
            return (
              <span key={id} ref={s.target(id)} style={{ fontSize: 13, color: on ? G.accent : G.ink2, padding: '9px 0', borderBottom: `1px solid ${on ? G.accent : 'transparent'}` }}>{label}</span>
            );
          })}
        </div>
        <div ref={s.target('cart-rewards')} style={{ padding: '8px 10px', margin: '38px -10px 0', borderRadius: 4, ...glowRing(st.glowRewards) }}>
          <div style={{ ...cap(ar), color: G.ink }}>{t(L.rewardsName)}</div>
          <div style={{ ...cap(ar), color: G.gold, marginTop: 10, lineHeight: 1.6 }}>
            {ar ? t(L.cartLoyaltyPitch) : (
              <>Earn 2 points per <Rial size={11} color={G.gold} /> on this order — add your email to join.</>
            )}
          </div>
        </div>
        <UnderInput tid="cart-email" value={st.email} placeholder={t(L.loyaltyEmail)} focus={st.emailFocus} />
        <UnderInput tid="cart-phone" value={st.phone} placeholder={t(L.loyaltyPhone)} focus={st.phoneFocus} />
        <div style={{ marginTop: 40 }}>
          <TotalRow label={t(L.subtotal)} v={T.sub} />
          <TotalRow label={`${t(L.tax)} (5%)`} v={T.tax} />
          {T.tip > 0 && <TotalRow label={t(L.tip)} v={T.tip} />}
          <div style={{ height: 1, background: G.strong, margin: '14px 0' }} />
          <TotalRow tid="cart-total" label={t(L.total)} v={T.total} strong />
        </div>
        <PrimaryBtn tid="place-order" pressed={st.pressed} style={{ marginTop: 24 }}>
          {t(L.placeOrder)} · <Money v={T.total} size={11} weight={500} color={G.base} />
        </PrimaryBtn>
        <div style={{ ...cap(ar), color: G.muted, textAlign: 'center', marginTop: 8, lineHeight: 1.6 }}>{t(L.paymentComingSoon)}</div>
      </div>
    </Sheet>
  );
}

/** Review your order (the last check before sending). st: { qty, tip, pressed }. Targets: confirm-order, confirm-back. */
export function ReviewSheet({ open, st = {} }) {
  const { ar, t } = useG();
  const d = DISH.machboos;
  const qty = st.qty ?? 1;
  const T = totals(qty, st.tip ?? 0);
  return (
    <Sheet open={open} zIndex={46}>
      <div style={{ padding: '40px 24px 24px' }}>
        <div style={{ ...disp(ar, 24, 300) }}>{t(L.reviewOrderTitle)}</div>
        <div style={{ ...cap(ar), color: G.ink2, marginTop: 4, lineHeight: 1.6 }}>{t(L.reviewOrderBody)}</div>
        <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12, marginTop: 16, padding: '10px 0', borderBottom: `1px solid ${G.border}` }}>
          <div>
            <div style={{ fontSize: 15 }}><span style={{ color: G.ink2 }}>{qty}×</span> {t(d.name)}</div>
            <div style={{ ...cap(ar), color: G.ink2, marginTop: 2 }}>{t(d.options[1].name)}</div>
            {st.note && <div style={{ ...cap(ar), textTransform: 'none', color: G.muted, fontStyle: 'italic', marginTop: 2 }}>{st.note}</div>}
          </div>
          <Money v={4.8 * qty} size={15} weight={400} />
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', paddingTop: 16, marginTop: 4 }}>
          <span style={{ ...disp(ar, 20, 400) }}>{t(L.total)}</span>
          <span style={{ fontFamily: F.display, fontSize: 24 }} dir="ltr">{money(T.total)}<Rial size={16} /></span>
        </div>
        <div style={{ marginTop: 16, padding: '10px 12px', borderInlineStart: `2px solid ${G.accent}`, background: 'rgba(127,127,127,0.06)', borderRadius: 2, ...prose(ar, 13), fontSize: ar ? 12 : 14 }}>
          {t(L.confirmNoteFinal)}
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginTop: 24 }}>
          <PrimaryBtn tid="confirm-order" pressed={st.pressed}>
            {t(L.confirmPlace)} · <Money v={T.total} size={11} weight={500} color={G.base} />
          </PrimaryBtn>
          <GhostBtn tid="confirm-back">{t(L.confirmBack)}</GhostBtn>
        </div>
      </div>
    </Sheet>
  );
}

// ---------- 3. Order status ----------
const STEPS = ['placed', 'confirmed', 'preparing', 'ready'];
/**
 * st: { at (0..3 reached step), paid, waiter, processing, qty, tip, pressPay, pressWaiter, pressMore, pressReceipt, pressFeedback,
 * glowSteps, glowMinutes, glowItems, glowPaid, online (show Pay online, default true) }.
 * Targets: st-head, st-steps, st-minutes, st-paid, st-items, pay-online, pay-waiter, waiter-done, order-more, view-receipt, share-feedback.
 */
export function StatusPage({ scroll = 0, st = {} }) {
  const { s, ar, t } = useG();
  const T = totals(st.qty ?? 1, st.tip ?? 0);
  const at = st.at ?? 0;
  const online = st.online ?? true;
  const pulse = 0.55 + 0.45 * Math.abs(Math.sin(s.frame / 12));
  return (
    <Page scroll={scroll}>
      <div style={{ padding: '24px 24px 140px' }}>
        <div ref={s.target('st-head')}>
          <div style={{ ...cap(ar), color: G.muted }}>{t(L.orderStatus)} · {t(L.table)}</div>
          <div style={{ ...disp(ar, 32, 300), marginTop: 4 }}>{t(L.orderNumber)} 1042</div>
        </div>
        <div ref={s.target('st-steps')} style={{ marginTop: 64, borderRadius: 4, ...glowRing(st.glowSteps) }}>
          {STEPS.map((k, i) => {
            const reached = i <= at;
            const cur = i === at;
            return (
              <div key={k} style={{ display: 'flex', gap: 16, position: 'relative', paddingBottom: i < 3 ? 40 : 0 }}>
                {i < 3 && <span style={{ position: 'absolute', insetInlineStart: 5, top: 14, bottom: 0, width: 1, background: i < at ? G.accent : G.border }} />}
                <span style={{ width: 11, height: 11, borderRadius: '50%', marginTop: 5, flex: 'none', background: reached ? G.accent : 'transparent', border: reached ? 'none' : `1px solid ${G.strong}`, opacity: cur && !st.paid && k !== 'ready' ? pulse : 1 }} />
                <div>
                  <div style={{ ...disp(ar, 20, 400), color: reached ? G.ink : G.muted, lineHeight: 1.2 }}>{t(L[k])}</div>
                  {cur && k !== 'ready' && (
                    <div ref={s.target('st-minutes')} style={{ ...cap(ar), color: G.muted, marginTop: 2, padding: '2px 4px', margin: '0 -4px', borderRadius: 2, ...glowRing(st.glowMinutes) }}>
                      {t(L.readyIn)} ~{k === 'placed' ? 16 : k === 'confirmed' ? 15 : 9} {t(L.min)}
                    </div>
                  )}
                </div>
              </div>
            );
          })}
          {st.paid && (
            <div ref={s.target('st-paid')} style={{ display: 'flex', gap: 16, marginTop: 40, opacity: st.paidIn ?? 1, borderRadius: 2, ...glowRing(st.glowPaid) }}>
              <span style={{ width: 11, height: 11, borderRadius: '50%', marginTop: 5, flex: 'none', background: G.success }} />
              <div>
                <div style={{ ...disp(ar, 20, 400), lineHeight: 1.2 }}>{t(L.paid)}</div>
                <div style={{ ...cap(ar), color: G.muted, marginTop: 2 }} dir="ltr"><Money v={T.total} size={11} weight={500} /> · 21:14</div>
              </div>
            </div>
          )}
        </div>
        <div ref={s.target('st-items')} style={{ marginTop: 64, borderRadius: 4, ...glowRing(st.glowItems) }}>
          <div style={{ height: 1, background: G.border, margin: '0 0 24px' }} />
          <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12, fontSize: 15 }}>
            <span>{st.qty ?? 1}× {t(DISH.machboos.name)}</span>
            <span dir="ltr" style={{ fontFamily: F.ui, fontWeight: 600 }}>{money(T.sub)}</span>
          </div>
          <div style={{ height: 1, background: G.border, margin: '24px 0' }} />
          <TotalRow label={t(L.subtotal)} v={T.sub} />
          <TotalRow label={t(L.tax)} v={T.tax} />
          {T.tip > 0 && <TotalRow label={t(L.tip)} v={T.tip} />}
          <div style={{ height: 1, background: G.border, margin: '24px 0' }} />
          <TotalRow label={t(L.total)} v={T.total} strong />
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginTop: 40 }}>
          {st.paid ? (
            <>
              <PrimaryBtn tid="view-receipt" pressed={st.pressReceipt}>{t(L.viewReceipt)}</PrimaryBtn>
              <GhostBtn tid="share-feedback" pressed={st.pressFeedback}>{t(L.shareFeedback)}</GhostBtn>
            </>
          ) : st.waiter ? (
            <div ref={s.target('waiter-done')} style={{ display: 'flex', gap: 12, alignItems: 'flex-start', padding: '14px 16px', border: `1px solid ${G.border}`, background: G.surface, borderRadius: 4, opacity: st.waiterIn ?? 1, ...glowRing(st.glowWaiter) }}>
              <span style={{ width: 24, height: 24, borderRadius: '50%', background: G.success, color: G.el, display: 'grid', placeItems: 'center', fontSize: 13, flex: 'none' }}>✓</span>
              <span style={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
                <span style={{ ...disp(ar, 18, 400) }}>{t(L.payWaiterDone)}</span>
                <span style={{ ...cap(ar), color: G.muted, lineHeight: 1.6 }}>{t(L.payWaiterDoneBody)}</span>
              </span>
            </div>
          ) : (
            <>
              {online && (
                <PrimaryBtn tid="pay-online" pressed={st.pressPay}>
                  {st.processing ? t(L.payProcessing) : <>{t(L.payOnline)} · <Money v={T.total} size={11} weight={500} color={G.base} /></>}
                </PrimaryBtn>
              )}
              {online ? (
                <GhostBtn tid="pay-waiter" pressed={st.pressWaiter}>{t(L.payWaiter)}</GhostBtn>
              ) : (
                <PrimaryBtn tid="pay-waiter" pressed={st.pressWaiter}>{t(L.payWaiter)} · <Money v={T.total} size={11} weight={500} color={G.base} /></PrimaryBtn>
              )}
            </>
          )}
          <GhostBtn tid="order-more" pressed={st.pressMore} glow={st.glowMore}>{t(L.orderMore)}</GhostBtn>
        </div>
      </div>
    </Page>
  );
}

// ---------- toasts / call sheets / reward card ----------
/** react-hot-toast style message at the top centre. show: 0→1. */
export function Toast({ show, children, italic }) {
  const { ar } = useG();
  if (show <= 0) return null;
  return (
    <div style={{ position: 'absolute', top: 16, insetInline: 16, display: 'flex', justifyContent: 'center', zIndex: 80, pointerEvents: 'none' }}>
      <div style={{ maxWidth: 340, padding: '10px 14px', background: G.el, border: `1px solid ${G.border}`, borderRadius: 4, boxShadow: '0 8px 24px -10px rgba(10,8,5,0.3)', fontSize: 13, lineHeight: 1.5, color: G.ink, textAlign: 'center', opacity: show, transform: `translateY(${(1 - show) * -14}px)`, ...(italic && !ar ? { fontFamily: F.display, fontStyle: 'italic', fontSize: 15 } : {}) }}>
        {children}
      </div>
    </div>
  );
}

/** Call waiter sheet. st: { note, focus, pressed }. Targets: bell-note, ring-bell, bell-close. */
export function BellSheet({ open, st = {} }) {
  const { s, ar, t } = useG();
  const blink = st.focus && Math.floor(s.frame / 15) % 2 === 0;
  return (
    <Sheet open={open} zIndex={50}>
      <div style={{ padding: '24px 24px 40px' }}>
        <Handle />
        <div style={{ display: 'flex', alignItems: 'center', gap: 11, marginTop: 26 }}>
          <span style={{ width: 44, height: 44, borderRadius: '50%', background: G.tint, display: 'grid', placeItems: 'center' }}><BellIcon size={20} /></span>
          <div>
            <div style={{ ...disp(ar, 24, 400) }}>{t(L.callWaiter)}</div>
            <div style={{ ...cap(ar), color: G.muted }}>{t(L.staffOnTheWay)}</div>
          </div>
        </div>
        <div ref={s.target('bell-note')} style={{ marginTop: 16, height: 107, padding: '10px 0', borderBottom: `1px solid ${st.focus ? G.accent : G.accent}`, ...(st.note ? { fontSize: 17, color: G.ink } : { ...prose(ar, 16), color: G.muted }) }}>
          {st.note || (st.focus ? '' : t(L.bellNotePlaceholder))}
          {st.focus && <span style={{ display: 'inline-block', width: 1.5, height: 18, marginInlineStart: 1, verticalAlign: 'middle', background: blink ? G.ink : 'transparent' }} />}
        </div>
        <PrimaryBtn tid="ring-bell" h={52} pressed={st.pressed} style={{ marginTop: 23 }}>{t(L.ringBell)}</PrimaryBtn>
        <GhostBtn tid="bell-close" h={48} style={{ marginTop: 7 }}>{t(L.closeSheet)}</GhostBtn>
      </div>
    </Sheet>
  );
}

/** Request the bill sheet. st: { pressed }. Targets: confirm-bill, bill-close. */
export function BillSheet({ open, st = {} }) {
  const { ar, t } = useG();
  return (
    <Sheet open={open} zIndex={50}>
      <div style={{ padding: '24px 24px 40px' }}>
        <Handle />
        <div style={{ display: 'flex', alignItems: 'center', gap: 11, marginTop: 26 }}>
          <span style={{ width: 44, height: 44, borderRadius: '50%', background: G.tint, display: 'grid', placeItems: 'center' }}><ReceiptIcon /></span>
          <div>
            <div style={{ ...disp(ar, 24, 400) }}>{t(L.requestBill)}</div>
            <div style={{ ...cap(ar), color: G.muted }}>{t(L.billConfirmQuestion)}</div>
          </div>
        </div>
        <PrimaryBtn tid="confirm-bill" h={52} pressed={st.pressed} style={{ marginTop: 19 }}>{t(L.confirmBill)}</PrimaryBtn>
        <GhostBtn tid="bill-close" h={48} style={{ marginTop: 7 }}>{t(L.closeSheet)}</GhostBtn>
      </div>
    </Sheet>
  );
}

/** Points earned card (after paying, for loyalty members). count: the animated number. */
export function RewardCard({ open, count = 10 }) {
  const { ar, t } = useG();
  if (open <= 0) return null;
  return (
    <div style={{ position: 'absolute', inset: 0, zIndex: 70, display: 'grid', placeItems: 'center', padding: 24 }}>
      <div style={{ position: 'absolute', inset: 0, background: G.overlay, opacity: open }} />
      <div style={{ position: 'relative', width: '100%', maxWidth: 342, textAlign: 'center', background: G.el, border: `1px solid ${G.gold}`, borderRadius: 6, padding: '56px 32px', boxShadow: '0 24px 64px rgba(0,0,0,0.35)', opacity: open, transform: `scale(${0.92 + 0.08 * open})` }}>
        <div style={{ width: 64, height: 64, margin: '0 auto 24px', borderRadius: '50%', background: G.gold, color: G.el, display: 'grid', placeItems: 'center' }}>
          <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round" aria-hidden="true"><polygon points="12 2 15 8.5 22 9.3 17 14 18.2 21 12 17.6 5.8 21 7 14 2 9.3 9 8.5 12 2" /></svg>
        </div>
        <div style={ar ? { fontFamily: F.ar, fontSize: 13, color: G.gold } : { fontFamily: F.display, fontStyle: 'italic', fontSize: 13, letterSpacing: '0.08em', textTransform: 'uppercase', color: G.gold }}>{t(L.pointsEarnedKicker)}</div>
        <div style={{ margin: '8px 0' }}>
          <div style={{ fontFamily: F.display, fontSize: 64, lineHeight: 1 }} dir="ltr">+{count}</div>
          <div style={{ fontSize: 13, color: G.ink2, marginTop: 4 }}>{t(L.pointsEarnedUnit)} · {t(L.pointsEarnedAdded)}</div>
        </div>
        <div style={{ marginTop: 24, paddingTop: 16, borderTop: `1px solid ${G.border}`, fontSize: 13, color: G.ink2 }}>{t(L.pointsBalanceNow)}</div>
      </div>
    </div>
  );
}

// ---------- 4. Feedback ----------
function Stars({ value, size, tid }) {
  const { s } = useG();
  return (
    <div style={{ display: 'flex' }}>
      {[1, 2, 3, 4, 5].map((n) => (
        <span key={n} ref={tid ? s.target(`${tid}-${n}`) : undefined} style={{ minWidth: 44, minHeight: 44, padding: 4, display: 'grid', placeItems: 'center' }}>
          <StarIcon size={size} filled={n <= value} />
        </span>
      ))}
    </div>
  );
}
/** st: { overall, food, service, comment, focus, pressed, thanks }. Targets: star-<n>, food-<n>, service-<n>, fb-comment, fb-send, fb-back. */
export function FeedbackPage({ st = {} }) {
  const { s, ar, t } = useG();
  if (st.thanks) {
    return (
      <Page opacity={st.thanks}>
        <div style={{ height: VIEW_H, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 16, textAlign: 'center', padding: 24 }}>
          <div style={{ ...disp(ar, 44, 300) }}>{t(L.thankYou)}</div>
          <div style={{ ...prose(ar, 17) }}>{t(L.feedbackReceived)}</div>
          <GhostBtn tid="fb-back" style={{ marginTop: 16 }}>{t(L.backToMenu)}</GhostBtn>
        </div>
      </Page>
    );
  }
  return (
    <Page>
      <div style={{ padding: 24 }}>
        <div style={{ ...disp(ar, 32, 300), marginBottom: 40, marginTop: 16 }}>{t(L.howWasIt)}</div>
        <div style={{ marginInline: -4 }}><Stars value={st.overall || 0} size={40} tid="star" /></div>
        <div style={{ marginTop: 40 }}>
          <div style={{ ...cap(ar), color: G.ink, marginBottom: 4 }}>{t(L.foodRating)}</div>
          <div style={{ marginInline: -4 }}><Stars value={st.food || 0} size={26} tid="food" /></div>
        </div>
        <div style={{ marginTop: 16 }}>
          <div style={{ ...cap(ar), color: G.ink, marginBottom: 4 }}>{t(L.serviceRating)}</div>
          <div style={{ marginInline: -4 }}><Stars value={st.service || 0} size={26} tid="service" /></div>
        </div>
        <div style={{ marginTop: 40 }}>
          <UnderInput tid="fb-comment" rows value={st.comment} placeholder={t(L.commentHint)} focus={st.focus} />
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginTop: 40 }}>
          <PrimaryBtn tid="fb-send" pressed={st.pressed} disabled={!st.overall}>{t(L.submitFeedback)}</PrimaryBtn>
          <GhostBtn tid="fb-skip">{t(L.skip)}</GhostBtn>
        </div>
      </div>
    </Page>
  );
}

/** Brief glow helper: true during [from, to) frames of a step. */
export function during(s, step, from, to) {
  return s.after(step, from) && !s.after(step, to);
}
