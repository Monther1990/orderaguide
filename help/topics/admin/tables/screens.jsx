// Re-created Tables & QR screens (Saffron Table UAT demo data). Shared by the tables topics.
import { AdminShell } from '../../../ui/AdminShell.jsx';
import { Btn, C, F, Field, Label, Toast, caps, display } from '../../../ui/kit.jsx';
import { useStage } from '../../../ui/stage.jsx';
import { L } from './labels.js';
import { DlgBtn, FakeQr, Modal, PageHead, Segmented, Switch } from './parts.jsx';

export const BASE_TABLES = ['T-1', 'T-2', 'T-3', 'T-4', 'T-5', 'T-6', 'T-7', 'T-8'].map((n, i) => ({ name: n, seats: 4, busy: i < 2 }));

/**
 * The page frame: title + toolbar, then the Grid or Map body.
 * st = { view, scroll, pressed: 'print' | 'zip' | 'bulk' | 'new', printWorking }
 */
export function TablesPage({ st = {}, children }) {
  const s = useStage();
  const view = st.view || 'grid';
  const seg = (
    <Segmented
      items={[{ id: 'grid', label: L.grid }, { id: 'map', label: L.map }]}
      active={view}
      tidPrefix="view"
      full={s.phone}
      style={{ alignSelf: s.phone ? 'stretch' : 'center' }}
    />
  );
  const btns = view === 'grid' && [
    <Btn key="p" size="lg" tid="print-all" pressed={st.pressed === 'print'} style={{ padding: '0 18px', ...(s.phone ? { width: '100%' } : null) }}>{s.tx(st.printWorking ? L.working : L.printAll)}</Btn>,
    <Btn key="z" size="lg" tid="export-zip" pressed={st.pressed === 'zip'} style={{ padding: '0 18px', ...(s.phone ? { width: '100%' } : null) }}>{s.tx(L.exportZip)}</Btn>,
    <Btn key="b" size="lg" tid="bulk-add" pressed={st.pressed === 'bulk'} style={{ padding: '0 18px', ...(s.phone ? { width: '100%' } : null) }}>{s.tx(L.bulkAdd)}</Btn>,
    <Btn key="n" size="lg" kind="primary" tid="new-table" pressed={st.pressed === 'new'} style={{ padding: '0 18px', ...(s.phone ? { width: '100%' } : null) }}>{s.tx(L.newTable)}</Btn>,
  ];
  return (
    <AdminShell active="tables" scroll={st.scroll || 0}>
      <PageHead title={s.tx(L.title)} stackPhone>
        {s.phone ? (
          <>
            {seg}
            {btns && <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>{btns}</div>}
          </>
        ) : (
          <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
            {seg}
            {btns}
          </div>
        )}
      </PageHead>
      {children}
    </AdminShell>
  );
}

/** “Count visits” box (switch saves instantly). */
export function CountVisitsBox({ on, focus, help = L.countVisitsHelp }) {
  const s = useStage();
  return (
    <div
      ref={s.target('count-visits')}
      style={{
        display: 'flex', alignItems: 'flex-start', gap: 16, maxWidth: s.phone ? undefined : 720, padding: '12px 16px',
        background: C.surface, border: `1px solid ${focus ? C.accentBorder : C.border}`, borderRadius: 2, marginBottom: 16,
        boxShadow: focus ? `0 0 0 3px ${C.tint}` : 'none',
      }}
    >
      <div style={{ flex: 1 }}>
        <div style={{ fontSize: 13, marginBottom: 4 }}>{s.tx(L.countVisits)}</div>
        <div style={{ fontSize: 12, color: C.ink2, opacity: 0.85, lineHeight: 1.55 }}>{s.tx(help)}</div>
      </div>
      <Switch on={on} tid="count-visits-switch" />
    </div>
  );
}

/** One table card (200×128 at 1366; 5 per row). */
export function TableCard({ t, i, focus, glow, opacity = 1 }) {
  const s = useStage();
  return (
    <div
      ref={s.target(`card-${t.name}`)}
      style={{
        position: 'relative', height: 128, display: 'flex', flexDirection: 'column', background: C.surface, borderRadius: 4,
        border: `1px solid ${focus ? C.accentBorder : C.border}`, opacity,
        boxShadow: focus ? `0 0 0 3px ${C.tint}` : glow ? `0 0 0 2px ${C.accentBorder}` : 'none',
        borderInlineStart: t.busy ? `3px solid ${C.accent}` : undefined,
      }}
    >
      <div style={{ flex: 1, padding: '10px 12px 0', position: 'relative' }}>
        <div style={{ display: 'flex', alignItems: 'flex-start' }}>
          <span ref={s.target(`name-${t.name}`)} dir="ltr" style={{ fontFamily: F.display, fontSize: 28, fontWeight: 400, lineHeight: 1.1, letterSpacing: '-0.02em' }}>{t.name}</span>
          <span style={{ flex: 1 }} />
          <span ref={s.target(`seats-${t.name}`)} style={{ ...caps(s.ar, 10), color: C.muted, marginTop: 4 }}>{s.tx(t.seats === 6 ? L.seats6 : L.seats4)}</span>
        </div>
        <div ref={s.target(`status-${t.name}`)} style={{ display: 'inline-flex', alignItems: 'center', gap: 6, marginTop: 8, ...caps(s.ar, 10), color: C.muted }}>
          <span style={{ width: 7, height: 7, borderRadius: '50%', background: t.busy ? C.accent : C.success }} />
          {s.tx(t.busy ? L.occupied : L.free)}
        </div>
      </div>
      <div style={{ display: 'flex', height: 38, borderTop: `1px solid ${C.border}` }}>
        <span ref={s.target(`qr-${t.name}`)} style={{ flex: 1, display: 'grid', placeItems: 'center', fontSize: 11, color: C.ink2, fontFamily: s.ar ? F.ar : F.ui }}>{s.tx(L.qr)}</span>
        <span style={{ width: 1, background: C.border }} />
        <span ref={s.target(`remove-${t.name}`)} style={{ flex: 1, display: 'grid', placeItems: 'center', fontSize: 11, color: C.accent, fontFamily: s.ar ? F.ar : F.ui }}>{s.tx(L.remove)}</span>
      </div>
    </div>
  );
}

/** Grid view: Count visits box + table cards. tables = [{name, seats, busy, appear}] */
export function GridView({ tables = BASE_TABLES, focus, glow = [], countFocus, gone = {} }) {
  const s = useStage();
  return (
    <>
      <CountVisitsBox focus={countFocus} />
      <div style={{ display: 'grid', gridTemplateColumns: s.phone ? '1fr' : 'repeat(5, 1fr)', gap: s.phone ? 10 : 11 }}>
        {tables.map((t, i) => (
          <TableCard
            key={t.name}
            t={t}
            i={i}
            focus={focus === t.name}
            glow={glow.includes(t.name)}
            opacity={(t.appear ?? 1) * (1 - (gone[t.name] || 0))}
          />
        ))}
      </div>
    </>
  );
}

// ---------------- dialogs ----------------

/** New table (bottom dialog). st = { open, name, nameFocus, cap, capFocus, ready, pressed } */
export function NewTableDialog({ st }) {
  const s = useStage();
  return (
    <Modal open={st.open} kind="bottom">
      <div style={{ ...display(s.ar, 24, 400), marginBottom: 18 }}>{s.tx(L.newTable)}</div>
      <Field label={s.tx(L.numberName)} value={st.name} placeholder={s.tx(L.numberPh)} focus={st.nameFocus} tid="nt-name" dirLtr />
      <Field label={s.tx(L.capacity)} value={st.cap ?? '4'} focus={st.capFocus} tid="nt-cap" dirLtr />
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginTop: 6 }}>
        <DlgBtn primary={st.ready} disabled={!st.ready} tid="nt-create" pressed={st.pressed}>{s.tx(L.createShowQr)}</DlgBtn>
        <DlgBtn tid="nt-close">{s.tx(L.close)}</DlgBtn>
      </div>
    </Modal>
  );
}

/** Bulk add (bottom dialog). st = { open, many, cap, prefix, start, focus: 'many'|'cap'|'start', pressed } */
export function BulkDialog({ st }) {
  const s = useStage();
  const many = parseInt(st.many || '0', 10) || 0;
  const start = parseInt(st.start || '1', 10) || 1;
  const pre = st.prefix ?? 'T-';
  const names = [];
  for (let i = 0; i < Math.min(many, 5); i++) names.push(`${pre}${start + i}`);
  const preview = many > 5 ? `${names.join(', ')} … ${pre}${start + many - 1}` : names.join(', ');
  const create = many === 12 ? L.create12 : many === 10 ? L.create10 : { en: `Create ${many} tables`, ar: `إنشاء ${many} طاولة` };
  const half = { flex: 1, marginBottom: 12 };
  return (
    <Modal open={st.open} kind="bottom">
      <div style={{ ...display(s.ar, 24, 400), marginBottom: 18 }}>{s.tx(L.bulkTitle)}</div>
      <div style={{ display: 'flex', gap: 16 }}>
        <Field label={s.tx(L.howMany)} value={st.many} focus={st.focus === 'many'} tid="bk-many" style={half} dirLtr />
        <Field label={s.tx(L.capacityEach)} value={st.cap} focus={st.focus === 'cap'} tid="bk-cap" style={half} dirLtr />
      </div>
      <div style={{ display: 'flex', gap: 16 }}>
        <Field label={s.tx(L.prefix)} value={pre} focus={st.focus === 'prefix'} tid="bk-prefix" style={half} dirLtr />
        <Field label={s.tx(L.startFrom)} value={st.start} focus={st.focus === 'start'} tid="bk-start" style={half} dirLtr />
      </div>
      <div ref={s.target('bk-preview')} style={{ ...caps(s.ar, 10), color: C.muted, margin: '2px 0 18px', padding: st.previewFocus ? '6px 8px' : '6px 0', background: st.previewFocus ? C.tint : 'transparent', borderRadius: 2 }}>
        {s.tx(L.preview)}: <span dir="ltr">{preview}</span>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        <DlgBtn primary tid="bk-create" pressed={st.pressed}>{s.tx(create)}</DlgBtn>
        <DlgBtn tid="bk-close">{s.tx(L.close)}</DlgBtn>
      </div>
    </Modal>
  );
}

/** QR dialog for one table (bottom dialog). st = { open, name, pressed: 'png'|'print'|'close', focus } */
export function QrDialog({ st }) {
  const s = useStage();
  return (
    <Modal open={st.open} kind="bottom">
      <div style={{ ...display(s.ar, 24, 400), marginBottom: 14 }}>{s.tx({ en: `Table ${st.name}`, ar: `الطاولة ⁦${st.name}⁩` })}</div>
      <div ref={s.target('qr-code')} style={{ display: 'flex', justifyContent: 'center', padding: 6, borderRadius: 2, boxShadow: st.focus ? `0 0 0 3px ${C.tint}` : 'none' }}>
        <FakeQr size={s.phone ? 210 : 230} seed={`table-${st.name}`} pad={10} />
      </div>
      <div ref={s.target('qr-link')} dir="ltr" style={{ ...caps(false, 10), color: C.muted, textAlign: 'center', margin: '12px 0 18px', lineHeight: 1.6, wordBreak: 'break-all' }}>
        https://ordera-omcode.com/menu/0a1b2c3d4e5f60718293a4b5c6d7e8f9 0011223344556677889900aabbccddeeff00
      </div>
      <div style={{ display: 'flex', gap: 8, marginBottom: 10 }}>
        <DlgBtn primary tid="qr-png" pressed={st.pressed === 'png'}>{s.tx(L.downloadPng)}</DlgBtn>
        <DlgBtn tid="qr-print" pressed={st.pressed === 'print'}>{s.tx(L.print)}</DlgBtn>
      </div>
      <DlgBtn tid="qr-close" pressed={st.pressed === 'close'}>{s.tx(L.close)}</DlgBtn>
    </Modal>
  );
}

/** The A4 sheet “Print all” opens in a new window: 3 QR cards per row. */
export function PrintSheet({ open }) {
  const s = useStage();
  if (open <= 0) return null;
  const w = s.phone ? 300 : 420;
  return (
    <div style={{ position: 'absolute', inset: 0, zIndex: 36, display: 'grid', placeItems: 'center' }}>
      <div style={{ position: 'absolute', inset: 0, background: C.overlay, opacity: open * 0.5 }} />
      <div dir="ltr" style={{ position: 'relative', width: w, aspectRatio: '210 / 297', background: '#fff', boxShadow: '0 20px 50px -20px rgba(10,8,5,.5)', padding: 18, boxSizing: 'border-box', opacity: open, transform: `translateY(${(1 - open) * 30}px)` }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: s.phone ? 8 : 12 }}>
          {BASE_TABLES.map((t) => (
            <div key={t.name} style={{ border: `1px dashed ${C.strong}`, padding: 6, textAlign: 'center' }}>
              <FakeQr size={s.phone ? 58 : 84} seed={`table-${t.name}`} />
              <div style={{ fontFamily: F.display, fontSize: s.phone ? 15 : 20, lineHeight: 1.2 }}>{t.name}</div>
              <div style={{ ...caps(false, 7), color: C.muted }}>{L.scanToOrder.en}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export { Toast };

// ---------------- floor map ----------------
const ROOM = { w: 1200, h: 800 };

/**
 * Map view. st = {
 *   adding (0|1 inline name field), areaName, areaFocus, areaReady,
 *   area (bool: Main Hall exists), placed: [{id, x, y, w, h, shape, seats}], decor: [{id, label, x, y, w, h}],
 *   selected, shape, seatsVal, seatsFocus, dirty, saving, pressedSave
 * }
 */
export function MapView({ st }) {
  const s = useStage();
  const unplaced = BASE_TABLES.filter((t) => !st.placed?.some((p) => p.id === t.name));
  const saveBtn = (
    <Btn kind={st.dirty ? 'primary' : 'disabled'} tid="save-layout" pressed={st.pressedSave} style={{ height: 46, padding: '0 18px' }}>
      {s.tx(st.dirty ? L.saveLayout : L.saved)}
    </Btn>
  );
  const addField = st.adding > 0 && (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8, opacity: st.adding }}>
      <span ref={s.target('area-name')} style={{ width: s.phone ? 130 : 160, height: 34, display: 'flex', alignItems: 'center', borderBottom: `1px solid ${st.areaFocus ? C.accentSoft : C.strong}`, fontSize: 14, color: st.areaName ? C.ink : C.muted }}>
        {st.areaName || s.tx(L.areaName)}
        {st.areaFocus && <span style={{ width: 1.5, height: 16, marginInlineStart: 1, background: Math.floor(s.frame / 15) % 2 ? 'transparent' : C.ink }} />}
      </span>
      <Btn kind={st.areaReady ? 'primary' : 'disabled'} size="sm" tid="area-add">{s.tx(L.add)}</Btn>
    </span>
  );
  return (
    <>
      <div style={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: 8, marginBottom: 16, minHeight: 46 }}>
        {st.area && (
          <Btn kind="tab" active tid="area-tab">{s.tx(L.mainHall)}</Btn>
        )}
        {st.adding > 0 && !st.area ? addField : <Btn kind="ghost" tid={st.area ? 'area-add' : 'add-area'} style={{ border: `1px solid ${C.strong}`, color: C.ink2 }}>{s.tx(L.addArea)}</Btn>}
        <span style={{ flex: 1 }} />
        {st.area && <span style={{ ...caps(s.ar), color: C.accent, padding: '0 8px' }}>{s.tx(L.deleteArea)}</span>}
        {saveBtn}
      </div>
      {!st.area ? (
        <div style={{ textAlign: 'center', paddingTop: s.phone ? 40 : 70 }}>
          <div style={{ fontFamily: s.ar ? F.ar : F.display, fontStyle: s.ar ? 'normal' : 'italic', fontSize: s.ar ? 16 : 20, color: C.muted }}>{s.tx(L.noAreas)}</div>
          <div style={{ ...caps(s.ar), color: C.muted, maxWidth: 330, margin: '10px auto 16px', lineHeight: 1.6 }}>{s.tx(L.noAreasBody)}</div>
          <Btn kind="primary" size="lg" tid="create-first" style={{ padding: '0 22px' }}>{s.tx(L.createFirstArea)}</Btn>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: s.phone ? 'column' : 'row', gap: s.phone ? 14 : 20, alignItems: 'flex-start', opacity: st.areaIn ?? 1 }}>
          <Canvas st={st} />
          <SidePanel st={st} unplaced={unplaced} />
        </div>
      )}
    </>
  );
}

function Canvas({ st }) {
  const s = useStage();
  const W = s.phone ? 358 : 690;
  const k = W / ROOM.w;
  const H = ROOM.h * k;
  return (
    <div
      dir="ltr"
      style={{
        position: 'relative', flex: 'none', width: W, height: H, border: `1px solid ${C.border}`, borderRadius: 4, overflow: 'hidden',
        background: C.elevated,
        backgroundImage: `linear-gradient(${C.border} 1px, transparent 1px), linear-gradient(90deg, ${C.border} 1px, transparent 1px)`,
        backgroundSize: `${50 * k}px ${50 * k}px`,
      }}
    >
      <span ref={s.target('map-empty')} style={{ position: 'absolute', left: 980 * k, top: 640 * k, width: 10, height: 10 }} />
      {(st.decor || []).map((d) => (
        <div key={d.id} style={{ position: 'absolute', left: d.x * k, top: d.y * k, width: d.w * k, height: d.h * k, background: 'rgba(10,8,5,0.10)', border: `1px solid ${C.strong}`, borderRadius: 3, display: 'grid', placeItems: 'center', ...caps(s.ar, s.phone ? 8 : 10), color: C.ink2, opacity: d.appear ?? 1 }}>
          {s.tx(d.label)}
        </div>
      ))}
      {(st.placed || []).map((t) => (
        <MapTable key={t.id} t={t} k={k} sel={st.selected === t.id} />
      ))}
    </div>
  );
}

function MapTable({ t, k, sel }) {
  const s = useStage();
  const w = t.w * k;
  const h = t.h * k;
  const round = t.shape === 'circle';
  const dots = [];
  const n = t.seats;
  const d = s.phone ? 4 : 6;
  if (round) {
    const r = Math.max(w, h) / 2 + d;
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2 - Math.PI / 2;
      dots.push([w / 2 + Math.cos(a) * r, h / 2 + Math.sin(a) * r]);
    }
  } else {
    const top = Math.ceil(n / 2);
    const bot = n - top;
    for (let i = 0; i < top; i++) dots.push([((i + 1) * w) / (top + 1), -d]);
    for (let i = 0; i < bot; i++) dots.push([((i + 1) * w) / (bot + 1), h + d]);
  }
  return (
    <div
      ref={s.target(`map-${t.id}`)}
      style={{
        position: 'absolute', left: t.x * k - w / 2, top: t.y * k - h / 2, width: w, height: h, opacity: t.appear ?? 1,
        transform: `scale(${0.85 + 0.15 * (t.appear ?? 1)})`,
      }}
    >
      <div
        style={{
          position: 'absolute', inset: 0, borderRadius: round ? '50%' : 6, background: 'rgba(139,26,26,0.14)',
          outline: sel ? `2.5px solid ${C.accentSoft}` : 'none', outlineOffset: 1, display: 'grid', placeItems: 'center',
          fontFamily: F.ui, fontWeight: 700, fontSize: s.phone ? 9 : 13, color: C.ink,
        }}
      >
        {t.id}
      </div>
      {dots.map(([x, y], i) => (
        <span key={i} style={{ position: 'absolute', left: x - d / 2, top: y - d / 2, width: d, height: d, borderRadius: '50%', background: 'rgba(139,26,26,0.45)' }} />
      ))}
    </div>
  );
}

function Chip({ children, tid }) {
  const s = useStage();
  return (
    <span ref={tid ? s.target(tid) : undefined} style={{ display: 'inline-flex', alignItems: 'center', height: 26, padding: '0 9px', borderRadius: 8, border: `1px solid ${C.strong}`, background: C.elevated, ...caps(s.ar, 10), color: C.ink2, whiteSpace: 'nowrap' }}>
      {children}
    </span>
  );
}

function SidePanel({ st, unplaced }) {
  const s = useStage();
  const sel = st.selected && st.placed?.find((p) => p.id === st.selected);
  const box = { width: s.phone ? '100%' : 250, flex: 'none', boxSizing: 'border-box' };
  if (sel) {
    const shapes = [{ id: 'rect', label: L.rectangle }, { id: 'circle', label: L.circle }, { id: 'square', label: L.square }];
    return (
      <div style={{ ...box, padding: 14, background: C.surface, border: `1px solid ${C.border}`, borderRadius: 4 }}>
        <div style={{ ...display(s.ar, 20, 400), marginBottom: 12 }}>{s.tx({ en: `Table ${sel.id}`, ar: `الطاولة ⁦${sel.id}⁩` })}</div>
        <Field label={s.tx(L.seats)} value={String(st.seatsVal ?? sel.seats)} focus={st.seatsFocus} tid="tbl-seats" style={{ marginBottom: 10 }} dirLtr />
        <Label>{s.tx(L.shape)}</Label>
        <Segmented items={shapes} active={sel.shape === 'circle' ? 'circle' : 'rect'} tidPrefix="shape" full height={32} style={{ marginBottom: 12 }} />
        <div style={{ display: 'flex', gap: 10 }}>
          <Field label={s.tx(L.width)} value={String(sel.w)} style={{ flex: 1, marginBottom: 10 }} dirLtr />
          <Field label={s.tx(L.height)} value={String(sel.h)} style={{ flex: 1, marginBottom: 10 }} dirLtr />
          <Field label={s.tx(L.rotation)} value="0" style={{ flex: 1, marginBottom: 10 }} dirLtr />
        </div>
        <span style={{ ...caps(s.ar), color: C.accent }}>{s.tx(L.removeFromMap)}</span>
      </div>
    );
  }
  return (
    <div style={box}>
      <div style={{ fontSize: 12, color: C.ink2, lineHeight: 1.55, marginBottom: 14 }}>{s.tx(L.selectHint)}</div>
      <Label>{s.tx(L.tablesToPlace)} ({unplaced.length})</Label>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 16 }}>
        {unplaced.map((t) => (
          <Chip key={t.name} tid={`chip-${t.name}`}><span dir="ltr">+ {t.name}</span></Chip>
        ))}
      </div>
      <Label>{s.tx(L.addDecor)}</Label>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
        {L.decor.map((d) => (
          <Chip key={d.en} tid={`decor-${d.en}`}>{s.tx(d)}</Chip>
        ))}
      </div>
    </div>
  );
}
