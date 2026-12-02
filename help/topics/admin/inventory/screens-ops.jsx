// Adjustments, Stocktake and Transfers tabs.
import { Btn, C, Drawer, F, Field, Label, Rial, Table, Tag, caps, display } from '../../../ui/kit.jsx';
import { useStage } from '../../../ui/stage.jsx';
import { L } from './labels.js';
import {
  AddBtn, AttachButtons, AttachedPhoto, BottomSheet, Card, DocLine, Empty, Help, NUM, Picker, PrimaryBtn, SectionHead, UInput, XIcon,
} from './screens.jsx';

// ---------------- Adjustments ----------------
export const ADJ_ROWS = [
  { date: '7 Nov, 04:05 pm', type: 'consumption', reason: 'Staff meals — week', items: 3, by: 'Omar Al Balushi' },
  { date: '5 Nov, 09:50 pm', type: 'wastage', reason: 'Two hammour fillets dropped during service', items: 1, by: 'Salim Al Rawahi' },
  { date: '3 Nov, 03:20 pm', type: 'wastage', reason: 'Jar dropped in the dry store', items: 1, by: 'Maha Al Farsi' },
  { date: '2 Nov, 10:40 pm', type: 'wastage', reason: 'Fridge door left ajar overnight — milk spoiled', items: 1, by: 'Maha Al Farsi' },
];
export const NEW_ADJ_ROW = { date: '2 Dec, 11:15 am', type: 'wastage', reason: 'Milk left out after service', items: 1, by: 'Maha Al Farsi', isNew: true };

function adjTag(s, t) {
  return t === 'consumption' ? <Tag tone="amber">{s.tx(L.consumption)}</Tag> : <Tag tone="red">{s.tx(L.wastage)}</Tag>;
}

export function AdjustmentsView({ newRow = 0, highlight = -1 }) {
  const s = useStage();
  const rows = newRow > 0 ? [NEW_ADJ_ROW, ...ADJ_ROWS] : ADJ_ROWS;
  const attach = <Btn kind="ghost" size="sm" style={{ border: `1px dashed ${C.strong}`, padding: '0 8px' }}>{s.tx(L.attach)}</Btn>;
  return (
    <>
      <SectionHead title={s.tx(L.adjTitle)} sub={s.tx(L.adjSub)} action={<PrimaryBtn tid="new-adj">{s.tx(L.newAdj)}</PrimaryBtn>} />
      {s.phone ? (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {rows.map((r, i) => (
            <Card key={i} tid={`adj-${i}`} glow={i === highlight || (r.isNew && newRow < 1)} style={{ padding: '12px 14px', opacity: r.isNew ? newRow : 1 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <span style={{ flex: 1, fontSize: 12, color: C.muted, fontFamily: F.ui }}><span dir="ltr" style={{ unicodeBidi: 'isolate' }}>{r.date}</span></span>
                <span style={{ fontSize: 12 }}>{r.items}</span>
              </div>
              <div style={{ margin: '6px 0' }}>{adjTag(s, r.type)}</div>
              <div style={{ fontSize: 13 }}>{r.reason}</div>
            </Card>
          ))}
        </div>
      ) : (
        <Table
          rowH={44}
          highlight={highlight}
          cols={[{ h: s.tx(L.colDate), w: 130 }, { h: s.tx(L.colType), w: 230 }, { h: s.tx(L.colReason) }, { h: s.tx(L.colItems), w: 56 }, { h: s.tx(L.attachments), w: 100 }, { h: s.tx(L.colBy), w: 120 }]}
          rows={rows.map((r, i) => ({
            tid: `adj-${i}`,
            opacity: r.isNew ? newRow : 1,
            cells: [<span key="d" dir="ltr" style={{ fontSize: 12, unicodeBidi: 'isolate' }}>{r.date}</span>, adjTag(s, r.type), r.reason, r.items, attach, <span key="b" style={{ fontSize: 12 }}>{r.by}</span>],
          }))}
        />
      )}
    </>
  );
}

/** st = { open, typeOpen, reason, reasonFocus, line: {value, qty, qtyFocus, open, searchText, options, chosen}, photo, ready, pressed } */
export function AdjDrawer({ st }) {
  const s = useStage();
  const ln = st.line || {};
  return (
    <Drawer
      open={st.open}
      title={s.tx(L.newAdjTitle)}
      sub={s.tx(L.qtyToRemove)}
      footer={<Btn kind={st.ready ? 'primary' : 'disabled'} size="lg" full tid="adj-record" pressed={st.pressed}>{s.tx(L.record)}</Btn>}
    >
      <div style={{ marginBottom: 16 }}>
        <Label>{s.tx(L.type)}</Label>
        <Picker value={s.tx(L.wastage)} tid="adj-type" open={st.typeOpen || 0} options={[s.tx(L.wastage), s.tx(L.consumption), s.tx(L.correction)]} chosen={0} optionTid="adjtype-opt" />
      </div>
      <Field label={s.tx(L.reasonOpt)} value={st.reason} placeholder={s.tx(L.reasonPh)} focus={st.reasonFocus} tid="adj-reason" />
      <Label>{s.tx(L.linesLabel)}</Label>
      <DocLine tidPrefix="aline" value={ln.value || s.tx(L.selectItem)} muted={!ln.value} qty={ln.qty} qtyFocus={ln.qtyFocus} costPh={null} open={ln.open} options={ln.options} chosen={ln.chosen} search searchText={ln.searchText} />
      <AddBtn style={{ marginBottom: 16 }}>{s.tx(L.addLine)}</AddBtn>
      <Label>{s.tx(L.attachments)}</Label>
      <AttachButtons photoTid="adj-photo" dashed />
      <AttachedPhoto show={st.photo || 0} name="spoiled-milk.jpg" />
      <Help upper style={{ marginTop: 8 }}>{s.tx(L.adjAttachHelp)}</Help>
    </Drawer>
  );
}

/** Detail of the "Staff meals — week" consumption record. Desktop: centred 560px sheet; phone: bottom sheet. */
export function AdjDetail({ open }) {
  const s = useStage();
  if (open <= 0) return null;
  const lines = [['Basmati Rice', '−2.5 kg', '27.6 kg', '2.964'], ['Chicken Breast', '−1.5 kg', '9.75 kg', '4.800'], ['Fresh Milk', '−2 l', '53 l', '1.382']];
  const body = (
    <>
      <div style={{ ...display(s.ar, 24, 400) }}>{s.tx(L.consumption)}</div>
      <div style={{ margin: '6px 0 12px' }}><Tag tone="amber">{s.tx(L.threeLines)}</Tag></div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', border: `1px solid ${C.strong}`, borderRadius: 2, marginBottom: 12 }}>
        {[[L.colDate, '7 Nov, 04:05 pm'], [L.colBy, 'Omar Al Balushi'], [L.colBranch, 'Muscat Waterfront'], [null, '']].map(([lab, v], i) => (
          <div key={i} style={{ padding: '8px 10px', background: lab ? C.elevated : 'rgba(10,8,5,.1)', borderInlineEnd: i % 2 === 0 ? `1px solid ${C.strong}` : 'none', borderTop: i > 1 ? `1px solid ${C.strong}` : 'none' }}>
            {lab && <div style={{ ...caps(s.ar, 10), color: C.muted }}>{s.tx(lab)}</div>}
            <div style={{ fontSize: s.phone ? 15 : 17, fontWeight: 500, marginTop: 4 }}><span dir="ltr" style={{ unicodeBidi: 'isolate' }}>{v}</span></div>
          </div>
        ))}
      </div>
      <div style={{ fontFamily: F.display, fontStyle: 'italic', fontSize: 16, marginBottom: 8 }}>“Staff meals — week”</div>
      <div style={{ border: `1px solid ${C.border}`, borderRadius: 4, background: C.surface }}>
        {lines.map(([n, d, left, v], i) => (
          <div key={n} style={{ padding: '8px 10px', borderBottom: i < 2 ? `1px solid ${C.border}` : 'none' }}>
            <div style={{ display: 'flex' }}>
              <span style={{ flex: 1, fontSize: 13 }}>{n}</span>
              <b dir="ltr" style={{ ...NUM, color: C.accent, fontSize: 15 }}>{d}</b>
            </div>
            <div style={{ fontSize: 11, color: C.muted, marginTop: 3 }}>
              {s.tx(L.ingredientWord)} · {s.tx(L.leftAfter)} <b dir="ltr" style={{ color: C.ink, fontFamily: F.ui }}>{left}</b> · <b style={{ color: C.ink, fontFamily: F.ui }}>{v}</b>
            </div>
          </div>
        ))}
      </div>
      <div ref={s.target('value-lost')} style={{ display: 'flex', alignItems: 'center', border: `1px solid ${C.accentBorder}`, background: C.tint, borderRadius: 2, padding: '10px 12px', marginTop: 10 }}>
        <span style={{ flex: 1, fontSize: 13 }}>{s.tx(L.valueLost)}</span>
        <b style={{ ...NUM, fontSize: 20, fontWeight: 500 }}>9.146<Rial size={16} /></b>
      </div>
      <Help style={{ marginTop: 8 }}>{s.tx(L.todaysCost)}</Help>
    </>
  );
  if (s.phone) return <BottomSheet open={open}>{body}</BottomSheet>;
  return (
    <div style={{ position: 'absolute', inset: 0, zIndex: 30 }}>
      <div style={{ position: 'absolute', inset: 0, background: C.overlay, opacity: open * 0.6 }} />
      <div style={{ position: 'absolute', top: 70, bottom: 0, left: '50%', width: 560, marginLeft: -280, background: C.elevated, borderRadius: '10px 10px 0 0', padding: '14px 24px', transform: `translateY(${(1 - open) * 60}px)`, opacity: open }}>
        <div style={{ width: 40, height: 4, borderRadius: 2, background: 'rgba(10,8,5,.18)', margin: '0 auto 12px' }} />
        {body}
      </div>
    </div>
  );
}

// ---------------- Stocktake ----------------
export const FRIDGE_LINES = ['Chicken Breast · kg — Raw', 'Fresh Milk · l — Raw', 'Fresh Spinach · kg — Raw', 'Hammour Fillet · kg — Raw', 'Lamb Shoulder · kg — Raw', 'Tiger Prawns · kg — Raw', 'Whole Chicken · kg — Raw'];

export function StocktakeView({ newRow = 0 }) {
  const s = useStage();
  const rows = [
    ...(newRow > 0 ? [{ date: '2 Dec, 10:05 am', area: 'Walk-in Fridge', items: 3, var: '0.950', notes: 'Monday fridge count', by: 'Maha Al Farsi', isNew: true }] : []),
    { date: '7 Nov, 11:35 pm', area: 'Walk-in Fridge', items: 7, var: '1.200', notes: 'Weekly walk-in count after close', by: 'Maha Al Farsi' },
  ];
  return (
    <>
      <SectionHead title={s.tx(L.stTitle)} sub={s.tx(L.stSub)} action={<PrimaryBtn tid="new-st">{s.tx(L.newSt)}</PrimaryBtn>} />
      <Table
        rowH={44}
        highlight={newRow > 0 ? 0 : -1}
        cols={s.phone
          ? [{ h: s.tx(L.colDate), w: 78 }, { h: s.tx(L.colArea) }, { h: s.tx(L.colItems), w: 50 }, { h: s.tx(L.colTotalVariance), w: 80 }]
          : [{ h: s.tx(L.colDate), w: 140 }, { h: s.tx(L.colArea), w: 140 }, { h: s.tx(L.colItems), w: 76 }, { h: s.tx(L.colTotalVariance), w: 150 }, { h: s.tx(L.colNotes) }, { h: s.tx(L.colBy), w: 130 }]}
        rows={rows.map((r, i) => ({
          tid: `st-${i}`,
          opacity: r.isNew ? newRow : 1,
          cells: s.phone
            ? [<span key="d" dir="ltr" style={{ fontSize: 12, unicodeBidi: 'isolate' }}>{r.date}</span>, r.area, r.items, <b key="v" style={NUM}>{r.var}</b>]
            : [<span key="d" dir="ltr" style={{ fontSize: 12, unicodeBidi: 'isolate' }}>{r.date}</span>, r.area, r.items, <b key="v" style={NUM}>{r.var}</b>, r.notes, <span key="b" style={{ fontSize: 12 }}>{r.by}</span>],
        }))}
      />
    </>
  );
}

/** st = { open, areaOpen, area ('fridge'|null), loaded (0→1), counts: [..7 strings], focus (index), ready, pressed } */
export function StocktakeDrawer({ st }) {
  const s = useStage();
  const areas = [s.tx(L.wholeBranch), 'Charcoal Store', 'Dry Store', 'Prep Kitchen', 'Walk-in Fridge'];
  return (
    <Drawer
      open={st.open}
      title={s.tx(L.newStTitle)}
      sub={s.tx(L.varianceHint)}
      footer={<Btn kind={st.ready ? 'primary' : 'disabled'} size="lg" full tid="st-record" pressed={st.pressed}>{s.tx(L.record)}</Btn>}
    >
      <div style={{ marginBottom: 14 }}>
        <Label>{s.tx(L.countWhere)}</Label>
        <Picker value={st.area ? 'Walk-in Fridge' : s.tx(L.wholeBranch)} tid="st-area" open={st.areaOpen || 0} options={areas} chosen={st.area ? 4 : 0} optionTid="area-opt" />
      </div>
      <Btn size="lg" full tid="st-load" style={{ marginBottom: 16, height: 46, whiteSpace: 'normal', textAlign: 'center', lineHeight: 1.4 }}>
        {s.tx(st.area ? L.loadFridge : L.loadAll)}
      </Btn>
      <Label>{s.tx(L.linesLabel)}</Label>
      {st.loaded > 0 ? (
        FRIDGE_LINES.map((n, i) => (
          <div key={n} style={{ opacity: Math.min(1, Math.max(0, st.loaded * 7 - i)) }}>
            <DocLine tidPrefix={`cnt${i}`} value={n} qty={st.counts?.[i]} qtyPh={s.tx(L.counted)} qtyFocus={st.focus === i} costPh={null} />
          </div>
        ))
      ) : (
        <DocLine value={s.tx(L.selectItem)} muted qtyPh={s.tx(L.counted)} costPh={null} />
      )}
      <AddBtn>{s.tx(L.addLine)}</AddBtn>
    </Drawer>
  );
}

// ---------------- Transfers ----------------
/** mode: 'single' (the real one-branch screen) | 'multi' (with two branches, from the app's own text) */
export function TransfersView({ mode = 'single', glowEmpty, newRow = 0 }) {
  const s = useStage();
  const multi = mode === 'multi';
  return (
    <>
      <SectionHead title={s.tx(L.trTitle)} sub={s.tx(L.trSub)} action={multi ? <PrimaryBtn tid="new-tr">{s.tx(L.newTransfer)}</PrimaryBtn> : null} />
      {!multi && (
        <div ref={s.target('tr-empty')} style={{ borderRadius: 4, background: glowEmpty ? C.tint : 'transparent', transition: 'none' }}>
          <Empty style={{ padding: '70px 0' }}>{s.tx(L.needBranches)}</Empty>
        </div>
      )}
      {multi && newRow <= 0 && <Empty>{s.tx(L.noTransfers)}</Empty>}
      {multi && newRow > 0 && (
        <Table
          rowH={44}
          highlight={0}
          cols={[{ h: s.tx(L.colDate), w: s.phone ? 70 : 140 }, { h: s.tx(L.colFrom) }, { h: s.tx(L.colTo) }, { h: s.tx(L.colItems), w: 50 }, ...(s.phone ? [] : [{ h: s.tx(L.colBy), w: 130 }])]}
          rows={[{ tid: 'tr-0', opacity: newRow, cells: [<span key="d" dir="ltr" style={{ fontSize: 12, unicodeBidi: 'isolate' }}>2 Dec</span>, 'Muscat Waterfront', 'Al Mouj', 1, ...(s.phone ? [] : [<span key="b" style={{ fontSize: 12 }}>Maha Al Farsi</span>])] }]}
        />
      )}
    </>
  );
}

/** st = { open, srcOpen, dstOpen, src, dst, line: {value, qty, qtyFocus, open, options, chosen}, ready, pressed } */
export function TransferDrawer({ st }) {
  const s = useStage();
  const branches = ['Muscat Waterfront', 'Al Mouj'];
  const ln = st.line || {};
  return (
    <Drawer
      open={st.open}
      title={s.tx(L.newTransferTitle)}
      sub={s.tx(L.transferSub)}
      footer={<Btn kind={st.ready ? 'primary' : 'disabled'} size="lg" full tid="tr-record" pressed={st.pressed}>{s.tx(L.record)}</Btn>}
    >
      <div style={{ marginBottom: 16 }}>
        <Label>{s.tx(L.sourceBranch)}</Label>
        <Picker value={st.src || '—'} muted={!st.src} tid="tr-src" open={st.srcOpen || 0} options={branches} chosen={st.src ? 0 : -1} optionTid="src-opt" />
      </div>
      <div style={{ marginBottom: 16 }}>
        <Label>{s.tx(L.destBranch)}</Label>
        <Picker value={st.dst || '—'} muted={!st.dst} tid="tr-dst" open={st.dstOpen || 0} options={branches} chosen={st.dst ? 1 : -1} optionTid="dst-opt" />
      </div>
      <Label>{s.tx(L.linesLabel)}</Label>
      <DocLine tidPrefix="tline" value={ln.value || s.tx(L.selectItem)} muted={!ln.value} qty={ln.qty} qtyFocus={ln.qtyFocus} costPh={null} open={ln.open} options={ln.options} chosen={ln.chosen} search searchText={ln.searchText} />
      <AddBtn style={{ marginBottom: 16 }}>{s.tx(L.addLine)}</AddBtn>
      <Field label={s.tx(L.notesOpt)} value="" />
    </Drawer>
  );
}

export { UInput, XIcon };
