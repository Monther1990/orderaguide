// Production, Vendors, Storage and Packaging tabs.
import { Btn, C, Checkbox, Drawer, F, Field, Label, Rial, Table, Tag, caps, display } from '../../../ui/kit.jsx';
import { useStage } from '../../../ui/stage.jsx';
import { L, fill } from './labels.js';
import { AddBtn, Card, Chip, Help, NUM, Picker, PrimaryBtn, SectionHead, UInput, XIcon } from './screens.jsx';

// ---------------- Production ----------------
function PrepCard({ p, tidPrefix, glow, servesGlow }) {
  const s = useStage();
  const stat = (lab, v) => (
    <div style={{ textAlign: 'center', padding: '8px 4px' }}>
      <div style={{ ...caps(s.ar, 10), color: C.muted }}>{s.tx(lab)}</div>
      <div dir="ltr" style={{ ...NUM, fontWeight: 500, fontSize: 17, marginTop: 2 }}>{v}</div>
    </div>
  );
  return (
    <Card tid={`${tidPrefix}-card`} glow={glow} style={{ width: s.phone ? '100%' : 310, boxSizing: 'border-box', opacity: p.opacity ?? 1 }}>
      <div style={{ padding: '18px 18px 12px' }}>
        <div style={{ ...display(s.ar, 24, 300), fontFamily: F.display }}>{p.name}</div>
        <div style={{ ...caps(s.ar, 10), color: C.muted, marginTop: 4 }}>{s.tx(p.batch)}</div>
        {p.note && <div style={{ fontFamily: F.display, fontStyle: 'italic', fontSize: 13, color: C.ink2, marginTop: 8, lineHeight: 1.4 }}>{p.note}</div>}
        <div dir="ltr" style={{ ...caps(s.ar, 10), color: C.ink2, marginTop: 8, textAlign: s.ar ? 'right' : 'left' }}>{p.uses}</div>
        <div ref={s.target(`${tidPrefix}-serves`)} style={{ ...caps(s.ar, 10), color: C.accentSoft, marginTop: 4, padding: '2px 0', background: servesGlow ? C.tint : 'transparent' }}>{s.tx(p.serves)}</div>
        <div style={{ border: `1px solid ${C.strong}`, borderRadius: 2, marginTop: 12 }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr' }}>{stat(L.onHand, p.onHand)}{stat(L.min, p.min)}{stat(L.max, '—')}</div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', borderTop: `1px solid ${C.strong}` }}>{stat(L.batchCost, p.cost)}{stat(L.batches, p.batches)}</div>
        </div>
        <div style={{ ...caps(s.ar, 10), fontStyle: 'italic', color: C.muted, marginTop: 10 }}>{s.tx(p.last)}</div>
      </div>
      <div style={{ display: 'flex', borderTop: `1px solid ${C.border}`, fontSize: 13, textAlign: 'center' }}>
        <span ref={s.target(`${tidPrefix}-produce`)} style={{ flex: 1, padding: '10px 0', color: C.accentSoft }}>{s.tx(L.produce)}</span>
        <span style={{ flex: 1, padding: '10px 0', borderInlineStart: `1px solid ${C.border}`, borderInlineEnd: `1px solid ${C.border}` }}>{s.tx(L.edit)}</span>
        <span style={{ flex: 1, padding: '10px 0', color: C.muted }}>{s.tx(L.remove)}</span>
      </div>
    </Card>
  );
}

/** pv = { produced (bool), cardGlow, servesGlow, newCard (0→1) } */
export function ProductionView({ pv = {} }) {
  const s = useStage();
  const lamb = {
    name: 'Spiced Lamb Filling', batch: L.oneBatch2kg, note: 'Minced lamb shoulder, onion, seven spices — cooled and portioned',
    uses: '2 kg Lamb Shoulder · 0.1 l Olive Oil', serves: L.servesSambousek,
    onHand: pv.produced ? '6.26 kg' : '2.26 kg', min: '1 kg', cost: '9.920', batches: pv.produced ? '6' : '4', last: pv.produced ? L.lastProducedToday : L.lastProduced,
  };
  const tea = { name: 'Brewed Tea', batch: L.oneBatch5000, uses: '0.05 kg Black Tea Leaves · 1.5 l Fresh Milk', serves: L.servesKarak, onHand: '0 ml', min: '1000 ml', cost: '1.186', batches: '0', last: { en: '', ar: '' }, opacity: pv.newCard };
  const hist = [
    ...(pv.produced ? [['2 Dec, 11:20 am', '2', '4 kg', '19.840', 'Maha Al Farsi']] : []),
    ['6 Nov, 10:46 am', '1', '2 kg', '9.920', 'Maha Al Farsi'],
    ['5 Nov, 10:18 am', '1', '2 kg', '9.920', 'Omar Al Balushi'],
    ['3 Nov, 10:29 am', '1', '2 kg', '9.920', 'Maha Al Farsi'],
  ];
  return (
    <>
      <SectionHead title={s.tx(L.prodTitle)} sub={s.tx(L.prodSub)} action={<PrimaryBtn tid="new-prep">{s.tx(L.newPrep)}</PrimaryBtn>} />
      <div style={{ display: 'flex', gap: 20, flexWrap: s.phone ? 'wrap' : 'nowrap', alignItems: 'flex-start' }}>
        <PrepCard p={lamb} tidPrefix="lamb" glow={pv.cardGlow} servesGlow={pv.servesGlow} />
        {pv.newCard > 0 && <PrepCard p={tea} tidPrefix="tea" glow={pv.newCard < 1 || pv.teaGlow} />}
      </div>
      <div style={{ fontSize: 20, margin: '24px 0 12px' }}>{s.tx(L.batchHistory)}</div>
      <Table
        rowH={40}
        highlight={pv.produced ? 0 : -1}
        cols={s.phone
          ? [{ h: s.tx(L.colDate), w: 90 }, { h: s.tx(L.colBatches), w: 66 }, { h: s.tx(L.colProduced) }, { h: s.tx(L.colTotalCost), w: 74 }]
          : [{ h: s.tx(L.colDate), w: 140 }, { h: s.tx(L.colPrepItem) }, { h: s.tx(L.colBatches), w: 80 }, { h: s.tx(L.colProduced), w: 90 }, { h: s.tx(L.colTotalCost), w: 100 }, { h: s.tx(L.colUnitCost), w: 90 }, { h: s.tx(L.colBy), w: 130 }]}
        rows={hist.map(([d, b, p, c, by], i) => ({
          tid: `batch-${i}`,
          cells: s.phone
            ? [<span key="d" dir="ltr" style={{ fontSize: 12, unicodeBidi: 'isolate' }}>{d}</span>, b, p, <b key="c" style={NUM}>{c}</b>]
            : [<span key="d" dir="ltr" style={{ fontSize: 12, unicodeBidi: 'isolate' }}>{d}</span>, 'Spiced Lamb Filling', b, p, <b key="c" style={NUM}>{c}</b>, '4.96', <span key="b" style={{ fontSize: 12 }}>{by}</span>],
        }))}
      />
    </>
  );
}

/** Produce drawer. d = { open, n, focus, pressed } */
export function ProduceDrawer({ d }) {
  const s = useStage();
  const n = parseInt(d.n || '0', 10) || 0;
  const row = (lab, v, col) => (
    <div style={{ display: 'flex', padding: '6px 0', ...caps(s.ar, 10), color: col || C.ink2 }}>
      <span style={{ flex: 1 }}>{lab}</span>
      <b dir="ltr" style={{ ...NUM, fontSize: 13, color: C.ink, textTransform: 'none' }}>{v}</b>
    </div>
  );
  return (
    <Drawer
      open={d.open}
      title={s.tx(L.produceTitle)}
      sub={s.tx(L.oneBatch2kg)}
      footer={<Btn kind={n ? 'primary' : 'disabled'} size="lg" full tid="prod-record" pressed={d.pressed}>{s.tx(L.recordBatch)}</Btn>}
    >
      <Field label={s.tx(L.batchesMade)} value={d.n} focus={d.focus} tid="prod-n" dirLtr />
      <div ref={s.target('prod-sum')} style={{ background: C.surface, border: `1px solid ${C.border}`, borderRadius: 2, padding: '10px 14px', marginBottom: 12 }}>
        {row(s.tx(L.willProduce), `${2 * n} kg`, C.accentSoft)}
        {row('− Lamb Shoulder', `${2 * n} kg`)}
        {row('− Olive Oil', `${(0.1 * n).toFixed(1).replace(/\.0$/, '')} l`)}
        {row(s.tx(L.estCost), <>{(9.92 * n).toFixed(3)}<Rial size={11} /></>)}
      </div>
      <Help upper style={{ fontStyle: 'italic', marginBottom: 16 }}>{s.tx(L.produceHelp)}</Help>
      <Field label={s.tx(L.notesOpt)} placeholder={s.tx(L.morningBrewPh)} />
    </Drawer>
  );
}

/** New prep recipe drawer. d = { open, name, nameFocus, unitMl, yield, yieldFocus, min, max, ing (0..2), menu (bool), qtyFocus, scroll, ready, pressed } */
export function PrepDrawer({ d }) {
  const s = useStage();
  const ingLines = [['Black Tea Leaves (kg)', '0.05', '0.150'], ['Fresh Milk (l)', '1.5', '1.036']];
  const cost = d.ing >= 2 ? '1.186' : d.ing === 1 ? '0.150' : '0.000';
  return (
    <Drawer
      open={d.open}
      title={s.tx(L.newPrepTitle)}
      sub={s.tx(L.batchHint)}
      footer={<Btn kind={d.ready ? 'primary' : 'disabled'} size="lg" full tid="prep-save" pressed={d.pressed}>{s.tx(L.saveRecipe)}</Btn>}
    >
      <div style={{ transform: `translateY(${-(d.scroll || 0)}px)` }}>
        <div style={{ marginBottom: 14 }}>
          <Label>{s.tx(L.prepItem)}</Label>
          <Picker value={s.tx(L.createPrep)} />
        </div>
        <Field label={s.tx(L.name)} value={d.name} placeholder={s.tx(L.brewedTeaPh)} focus={d.nameFocus} tid="prep-name" />
        <div style={{ marginBottom: 14 }}>
          <Label>{s.tx(L.unit)}</Label>
          <Picker value={d.unitMl ? 'ml' : 'g'} tid="prep-unit" />
        </div>
        <Field label={s.tx(L.yieldMl)} value={d.yield} placeholder={s.tx(L.eg5000)} focus={d.yieldFocus} tid="prep-yield" dirLtr />
        <div style={{ display: 'flex', gap: 14 }}>
          <Field label={s.tx(L.minMl)} value={d.min} placeholder={s.tx(L.eg1000)} tid="prep-min" style={{ flex: 1 }} dirLtr />
          <Field label={s.tx(L.maxMl)} value={d.max} placeholder={s.tx(L.eg5000)} tid="prep-max" style={{ flex: 1 }} dirLtr />
        </div>
        <Label>{s.tx(L.ingPerBatch)}</Label>
        {[0, 1].filter((i) => i === 0 || d.ing >= 1).map((i) => {
          const has = d.ing > i;
          return (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8, opacity: i === 0 || d.ing >= 1 ? 1 : 0 }}>
              <Picker value={has ? ingLines[i][0] : s.tx(L.ingredientPh)} muted={!has} tid={`prep-ing${i}`} style={{ flex: 1, minWidth: 0 }} />
              <UInput value={has ? ingLines[i][1] : ''} ph={s.tx(L.qty)} width={56} size={13} />
              <span style={{ width: 44, fontSize: 11, ...NUM, fontWeight: 500, color: C.ink2, textAlign: 'end' }}>{has ? ingLines[i][2] : '—'}</span>
              <XIcon />
            </div>
          );
        })}
        <AddBtn tid="prep-add-ing" style={{ marginBottom: 16 }}>{s.tx(L.addIngredient)}</AddBtn>
        <Label>{s.tx(L.usedByMenu)}</Label>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
          <Picker value={d.menu ? 'Saffron Karak' : s.tx(L.menuItemPh)} muted={!d.menu} tid="prep-menu" style={{ flex: 1, minWidth: 0 }} />
          <UInput value={d.menu ? d.menuQty : ''} ph={s.tx(L.qty)} focus={d.qtyFocus} tid="prep-menu-qty" width={56} size={13} />
          <Picker value="ml" width={58} />
          <XIcon />
        </div>
        <AddBtn style={{ marginBottom: 10 }}>{s.tx(L.addMenuItem)}</AddBtn>
        <Help upper style={{ fontStyle: 'italic', marginBottom: 12 }}>{s.tx(L.linkedHelp)}</Help>
        <div ref={s.target('prep-cost')} style={{ display: 'flex', background: C.surface, border: `1px solid ${C.border}`, padding: '10px 14px', gap: 20 }}>
          <div style={{ flex: 1 }}><div style={{ ...caps(s.ar, 10), color: C.muted }}>{s.tx(L.batchCost)}</div><b style={{ ...NUM, fontSize: 17 }}>{cost}<Rial size={12} /></b></div>
          <div style={{ flex: 1 }}><div style={{ ...caps(s.ar, 10), color: C.muted }}>{s.tx(L.costPerMl)}</div><b style={{ ...NUM, fontSize: 17 }}>{d.ing >= 2 ? '0.0002' : '—'}</b></div>
        </div>
      </div>
    </Drawer>
  );
}

// ---------------- Vendors ----------------
// Phone numbers and emails are made up on purpose (privacy).
export const VENDOR_ROWS = [
  ['Al Rawahi Poultry & Meat LLC', true, 'Saif Al Rawahi', '9000 0001', 'orders@poultry.example'],
  ['Gulf Spice & Tea Traders', true, 'Anwar Al Lawati', '9000 0002', 'orders@spice.example'],
  ['Muscat Fish Market Traders', false, 'Juma Al Mukhaini', '9000 0003', '—'],
  ['Muscat Fresh Foods LLC', false, 'Nasser Al Habsi', '9000 0004', 'orders@fresh.example'],
  ['Oman Dairy Fresh', true, 'Rashid Al Amri', '9000 0005', 'orders@dairy.example'],
];
export const NEW_VENDOR = ['Batinah Fresh Farms', true, 'Khalid Al Hinai', '9000 0000', 'orders@vendor.example'];

export function VendorsView({ newRow = 0 }) {
  const s = useStage();
  const rows = newRow > 0 ? [...VENDOR_ROWS.slice(0, 1), NEW_VENDOR, ...VENDOR_ROWS.slice(1)] : VENDOR_ROWS;
  const name = (r) => (
    <span style={{ display: 'inline-flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}>
      {r[0]}
      {r[1] && <Tag tone="green">{s.tx(L.vatBadge)}</Tag>}
    </span>
  );
  const actions = (
    <span style={{ display: 'inline-flex', flexDirection: s.phone ? 'column' : 'row', gap: s.phone ? 6 : 12, ...caps(s.ar) }}>
      <span style={{ color: C.accentSoft }}>{s.tx(L.edit)}</span>
      <span style={{ color: C.muted }}>{s.tx(L.remove)}</span>
    </span>
  );
  return (
    <>
      <SectionHead title={s.tx(L.venTitle)} sub={s.tx(L.venSub)} action={<PrimaryBtn tid="new-vendor">{s.tx(L.newVendor)}</PrimaryBtn>} />
      <Table
        rowH={s.phone ? 62 : 44}
        highlight={newRow > 0 ? 1 : -1}
        cols={s.phone
          ? [{ h: s.tx(L.colName) }, { h: s.tx(L.colPhone), w: 92 }, { h: '', w: 64 }]
          : [{ h: s.tx(L.colName) }, { h: s.tx(L.colContact), w: 170 }, { h: s.tx(L.colPhone), w: 120 }, { h: s.tx(L.colEmail), w: 200 }, { h: '', w: 110 }]}
        rows={rows.map((r) => ({
          tid: r === NEW_VENDOR ? 'ven-new' : undefined,
          opacity: r === NEW_VENDOR ? newRow : 1,
          cells: s.phone
            ? [name(r), <span key="p" dir="ltr" style={{ fontSize: 12 }}>{r[3]}</span>, actions]
            : [name(r), r[2], <span key="p" dir="ltr">{r[3]}</span>, <span key="e" style={{ fontSize: 12 }}>{r[4]}</span>, actions],
        }))}
      />
    </>
  );
}

/** d = { open, name, contact, phone, email, terms, limit, focus ('name'|...), vat, vatNo, ready, pressed } */
export function VendorDrawer({ d }) {
  const s = useStage();
  const f = (k) => d.focus === k;
  return (
    <Drawer open={d.open} title={s.tx(L.newVendorTitle)} footer={<Btn kind={d.ready ? 'primary' : 'disabled'} size="lg" full tid="ven-save" pressed={d.pressed}>{s.tx(L.save)}</Btn>}>
      <Field label={s.tx(L.name)} value={d.name} focus={f('name')} tid="ven-name" />
      <Field label={s.tx(L.contactPerson)} value={d.contact} focus={f('contact')} tid="ven-contact" />
      <div style={{ display: 'flex', gap: 14 }}>
        <Field label={s.tx(L.phone)} value={d.phone} focus={f('phone')} tid="ven-phone" style={{ flex: 1 }} dirLtr />
        <Field label={s.tx(L.email)} value={d.email} focus={f('email')} tid="ven-email" style={{ flex: 1.3 }} dirLtr />
      </div>
      <Field label={s.tx(L.address)} value="" />
      <div style={{ display: 'flex', gap: 14 }}>
        <Field label={s.tx(L.paymentTerms)} value={d.terms} placeholder={s.tx(L.net30Ph)} focus={f('terms')} tid="ven-terms" style={{ flex: 1 }} />
        <Field label={s.tx(L.creditLimit)} value={d.limit} focus={f('limit')} tid="ven-limit" style={{ flex: 1 }} dirLtr />
      </div>
      <Checkbox checked={d.vat} label={s.tx(L.vendorVat)} tid="ven-vat" />
      <Help style={{ marginTop: 8, marginBottom: 14 }}>{s.tx(L.vendorVatHelp)}</Help>
      {d.vat && <Field label={s.tx(L.vendorVatNo)} value="" />}
    </Drawer>
  );
}

// ---------------- Storage ----------------
export const AREAS = [
  { name: 'Charcoal Store', note: 'Outside store beside the special room', raw: 1, goods: 0, value: '17.100' },
  { name: 'Dry Store', raw: 9, goods: 0, value: '145.121' },
  { name: 'Prep Kitchen', raw: 1, goods: 0, value: '10.984' },
  { name: 'Walk-in Fridge', raw: 7, goods: 0, value: '175.428' },
];

/** sv = { freezer (0→1), fridgeRaw, fridgeValue, prepRaw, prepValue } */
export function StorageView({ sv = {} }) {
  const s = useStage();
  const areas = AREAS.map((a) => {
    if (a.name === 'Walk-in Fridge' && sv.moved) return { ...a, raw: 8, value: '186.412' };
    if (a.name === 'Prep Kitchen' && sv.moved) return { ...a, raw: 0, value: '0.000' };
    return a;
  });
  const list = sv.freezer > 0 ? [...areas.slice(0, 2), { name: 'Freezer', raw: 0, goods: 0, value: '0.000', isNew: true }, ...areas.slice(2)] : areas;
  return (
    <>
      <SectionHead title={s.tx(L.stoTitle)} sub={s.tx(L.stoSub)} action={<PrimaryBtn tid="new-area">{s.tx(L.newArea)}</PrimaryBtn>} />
      <div style={{ display: 'grid', gridTemplateColumns: s.phone ? '1fr' : '1fr 1fr 1fr', gap: s.phone ? 12 : 20 }}>
        {list.map((a) => {
          const slug = a.name.toLowerCase().replace(/[^a-z]+/g, '-');
          return (
            <Card key={a.name} tid={`area-${slug}`} glow={a.isNew && sv.freezer < 1} style={{ opacity: a.isNew ? sv.freezer : 1 }}>
              <div style={{ padding: s.phone ? '14px 16px 10px' : '18px 18px 12px', minHeight: s.phone ? 0 : 130 }}>
                <div style={{ ...display(s.ar, 24, 300), fontFamily: F.display }}>{a.name}</div>
                <div style={{ ...caps(s.ar, 10), color: C.muted, marginTop: 4 }}>Muscat Waterfront</div>
                {a.note && <div style={{ fontFamily: F.display, fontStyle: 'italic', fontSize: 13, color: C.ink2, marginTop: 6 }}>{a.note}</div>}
                {a.isNew && <div style={{ fontFamily: F.display, fontStyle: 'italic', fontSize: 13, color: C.muted, marginTop: 6 }}>{s.tx(L.areaEmpty)}</div>}
                <div style={{ display: 'flex', gap: 22, marginTop: 12 }}>
                  {[[a.raw, L.raw], [a.goods, L.goods], [a.value, L.value]].map(([v, lab], i) => (
                    <div key={i}><div style={{ ...NUM, fontSize: 18 }}>{v}</div><div style={{ ...caps(s.ar, 10), color: C.muted }}>{s.tx(lab)}</div></div>
                  ))}
                </div>
              </div>
              <div style={{ display: 'flex', borderTop: `1px solid ${C.border}`, fontSize: 13, textAlign: 'center' }}>
                <span ref={s.target(`contents-${slug}`)} style={{ flex: 1, padding: '9px 0', color: C.accentSoft }}>{s.tx(L.contents)}</span>
                <span style={{ flex: 1, padding: '9px 0', borderInlineStart: `1px solid ${C.border}`, borderInlineEnd: `1px solid ${C.border}` }}>{s.tx(L.edit)}</span>
                <span style={{ flex: 1, padding: '9px 0', color: C.muted }}>{s.tx(L.remove)}</span>
              </div>
            </Card>
          );
        })}
      </div>
    </>
  );
}

/** New storage area drawer. d = { open, chip ('freezer'|null), ready, pressed } */
export function AreaDrawer({ d }) {
  const s = useStage();
  const chips = [['fridge', L.chipFridge], ['freezer', L.chipFreezer], ['dry', L.chipDry], ['bar', L.chipBar], ['pantry', L.chipPantry], ['prep', L.chipPrep]];
  return (
    <Drawer open={d.open} title={s.tx(L.newAreaTitle)} footer={<Btn kind={d.ready ? 'primary' : 'disabled'} size="lg" full tid="area-save" pressed={d.pressed}>{s.tx(L.save)}</Btn>}>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 16 }}>
        {chips.map(([id, lab]) => (
          <span key={id} ref={s.target(`chip-${id}`)} style={{ display: 'inline-flex', alignItems: 'center', height: 26, padding: '0 10px', borderRadius: 999, border: `1px solid ${d.chip === id ? C.accentBorder : C.strong}`, background: d.chip === id ? C.tint : 'transparent', color: d.chip === id ? C.accentSoft : C.ink2, ...caps(s.ar, 10) }}>
            {s.tx(lab)}
          </span>
        ))}
      </div>
      <Field label={s.tx(L.name)} value={d.chip ? s.tx(L.chipFreezer) : ''} placeholder={s.tx(L.areaNamePh)} />
      <Field label={s.tx(L.descOpt)} value="" placeholder={s.tx(L.areaDescPh)} />
    </Drawer>
  );
}

const FRIDGE = [['Chicken Breast', '8 kg'], ['Fresh Milk', '36.26 l'], ['Fresh Spinach', '1.32 kg'], ['Hammour Fillet', '2.88 kg'], ['Lamb Shoulder', '7.45 kg'], ['Tiger Prawns', '4.3 kg'], ['Whole Chicken', '11.8 kg']];

/** Contents drawer of the Walk-in Fridge. d = { open, pickOpen, picked, added (0→1), pressed } */
export function ContentsDrawer({ d }) {
  const s = useStage();
  const opts = [`Basmati Rice · kg ${s.tx(L.movesHere)}`, 'Garlic Sauce Cup · pcs', `Spiced Lamb Filling · kg ${s.tx(L.movesHere)}`, 'Chargrilled Mishkak Platter'];
  const list = d.added > 0 ? [...FRIDGE.slice(0, 5), ['Spiced Lamb Filling', '2.26 kg', true], ...FRIDGE.slice(5)] : FRIDGE;
  return (
    <Drawer open={d.open} title="Walk-in Fridge" sub={s.tx(L.contentsSub)} closeTid="cont-close">
      <div style={{ display: 'flex', gap: 8, marginBottom: 16 }}>
        <Picker value={d.picked ? opts[2] : s.tx(L.addIngOrTracked)} tid="cont-pick" open={d.pickOpen || 0} options={opts} chosen={d.picked ? 2 : -1} optionTid="cont-opt" search style={{ flex: 1, minWidth: 0 }} h={36} />
        <Btn kind={d.picked ? 'primary' : 'disabled'} tid="cont-add" pressed={d.pressed}>{s.tx(L.add)}</Btn>
      </div>
      <div style={{ ...caps(s.ar), color: C.muted, marginBottom: 4 }}>{s.tx(L.rawIngredients)} · {d.added > 0 ? 8 : 7}</div>
      {list.map(([n, q, isNew]) => (
        <div key={n} style={{ display: 'flex', alignItems: 'center', minHeight: 34, borderBottom: `1px solid ${C.border}`, fontSize: 13, background: isNew ? C.tint : 'transparent', opacity: isNew ? d.added : 1 }}>
          <span>{n}</span>
          <span dir="ltr" style={{ ...caps(s.ar, 10), color: C.ink2, margin: '0 8px', fontFamily: F.ui, unicodeBidi: 'isolate' }}>{q}</span>
          <span style={{ flex: 1 }} />
          <XIcon />
        </div>
      ))}
      <div style={{ ...caps(s.ar), color: C.muted, margin: '14px 0 4px' }}>{s.tx(L.trackedGoods)} · 0</div>
      <div style={{ ...caps(s.ar, 10), fontStyle: 'italic', color: C.muted }}>{s.tx(L.nothingHere)}</div>
    </Drawer>
  );
}

// ---------------- Packaging ----------------
function TypeChips({ on = ['takeaway', 'curbside', 'delivery'], tidPrefix }) {
  const s = useStage();
  const all = [['takeaway', L.takeaway], ['curbside', L.curbside], ['delivery', L.delivery], ['walk', L.walkIn], ['dine', L.dineIn]];
  return (
    <div ref={tidPrefix ? s.target(`${tidPrefix}-chips`) : undefined} style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 8 }}>
      {all.map(([id, lab]) => <Chip key={id} on={on.includes(id)}>{s.tx(lab)}</Chip>)}
    </div>
  );
}

function PkRule({ item, qty, how, cost, tid, chips = true }) {
  const s = useStage();
  const phone = s.phone;
  const howTxt = s.tx(how === 'once' ? L.pkOnce : L.pkPerDish);
  return (
    <div ref={tid ? s.target(tid) : undefined} style={{ padding: '8px 0' }}>
      {phone ? (
        <>
          <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
            <Picker value={item} style={{ flex: 1, minWidth: 0 }} />
            <XIcon />
          </div>
          <div style={{ display: 'flex', gap: 8, alignItems: 'center', marginTop: 8 }}>
            <UInput value={qty} width={54} style={{ justifyContent: 'center' }} />
            <Picker value={howTxt} style={{ flex: 1, minWidth: 0 }} />
            <span style={{ fontSize: 12, ...NUM, fontWeight: 500 }}>{cost}<Rial size={10} /></span>
          </div>
        </>
      ) : (
        <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
          <Picker value={item} width={210} />
          <UInput value={qty} width={54} style={{ justifyContent: 'center' }} />
          <Picker value={howTxt} width={170} />
          <span style={{ flex: 1, textAlign: 'end', fontSize: 12, ...NUM, fontWeight: 500 }}>{cost}<Rial size={10} /></span>
          <XIcon />
        </div>
      )}
      {chips && <TypeChips tidPrefix={tid} />}
    </div>
  );
}

function PkSection({ title, hint, children, tid, glow }) {
  const s = useStage();
  return (
    <Card tid={tid} glow={glow} style={{ padding: s.phone ? '16px 14px' : '20px 22px', marginBottom: 16 }}>
      <div style={{ ...display(s.ar, 22, 300), fontFamily: s.ar ? F.ar : F.display }}>{title}</div>
      <Help style={{ marginTop: 4, marginBottom: 10, maxWidth: 440 }}>{hint}</Help>
      {children}
    </Card>
  );
}

function PkGroup({ name, count, children, glow, tid, opacity = 1 }) {
  const s = useStage();
  return (
    <div ref={tid ? s.target(tid) : undefined} style={{ border: `1px solid ${glow ? C.accentBorder : C.border}`, background: glow ? C.tint : C.base, borderRadius: 2, padding: '10px 12px', marginTop: 10, opacity }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <span style={{ fontFamily: F.display, fontSize: 16 }}>{name}</span>
        <span style={{ ...caps(s.ar, 10), color: C.muted, flex: 1 }}>{count}</span>
        {!s.phone && <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 11, color: C.ink2 }}><Checkbox /> {s.tx(L.pkNoPackaging)}</span>}
        <XIcon />
      </div>
      {children}
    </div>
  );
}

/** Try-an-order card. t = { qty2 (Lamb Sambousek qty), glow } */
function TryOrder({ t = {} }) {
  const s = useStage();
  const q = t.qty2 || 1;
  const lines = [
    ['Garlic Sauce Cup', 2, '0.080'],
    ['Kraft Meal Box', 2 + q, (0.12 * (2 + q)).toFixed(3)],
    ['Napkin Pack', 1, '0.010'],
    ['Paper Carry Bag', 1, '0.060'],
    ['Wooden Cutlery Set', 1 + q, (0.03 * (1 + q)).toFixed(3)],
  ];
  const total = (0.57 + (q - 1) * 0.15).toFixed(3);
  const dish = (name, n, tid) => (
    <div style={{ display: 'flex', gap: 8, alignItems: 'center', marginTop: 8 }}>
      <Picker value={name} style={{ flex: 1, minWidth: 0 }} />
      <span style={{ display: 'inline-flex', alignItems: 'center', height: 32, border: `1px solid ${C.strong}`, borderRadius: 2, fontSize: 13 }}>
        <span style={{ width: 24, textAlign: 'center' }}>−</span>
        <b style={{ width: 22, textAlign: 'center', ...NUM }}>{n}</b>
        <span ref={tid ? s.target(tid) : undefined} style={{ width: 24, textAlign: 'center' }}>+</span>
      </span>
    </div>
  );
  return (
    <Card tid="pk-try" glow={t.glow} style={{ padding: '18px 16px' }}>
      <div style={{ ...display(s.ar, 22, 300), fontFamily: s.ar ? F.ar : F.display }}>{s.tx(L.pkTry)}</div>
      <Help style={{ marginTop: 4 }}>{s.tx(L.pkTryHint)}</Help>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, margin: '10px 0 4px' }}>
        {[L.takeaway, L.curbside, L.delivery, L.walkIn, L.dineIn].map((l, i) => <Chip key={i} on={i === 0}>{s.tx(l)}</Chip>)}
      </div>
      {dish('Chargrilled Mish…', 1)}
      {dish('Lamb Sambousek', q, 'pk-plus')}
      <div style={{ border: `1px dashed ${C.strong}`, textAlign: 'center', padding: '8px 0', marginTop: 10, ...caps(s.ar), color: C.accentSoft }}>{s.tx(L.pkAddDishOrder)}</div>
      <div style={{ marginTop: 12 }}>
        {lines.map(([n, k, c]) => (
          <div key={n} style={{ display: 'flex', fontSize: 12, padding: '4px 0' }}>
            <span style={{ flex: 1 }}>{n}</span>
            <span style={{ color: C.muted, width: 30 }}>× {k}</span>
            <b style={{ ...NUM, width: 60, textAlign: 'end' }}>{c}</b>
          </div>
        ))}
        <div ref={s.target('pk-total')} style={{ display: 'flex', fontSize: 13, fontWeight: 600, paddingTop: 8, marginTop: 6, borderTop: `1px solid ${C.border}` }}>
          <span style={{ flex: 1 }}>{fill(s.tx(L.pkTotal), { n: 1 + q })}</span>
          <b style={{ ...NUM }}>{total}<Rial size={11} /></b>
        </div>
      </div>
    </Card>
  );
}

/**
 * Packaging tab. pk = { scroll, defGlow, chipsGlow, catOpen, desserts (0→1), excGlow, orderGlow, tryGlow, qty2 }
 * The "Try an order" card is sticky on desktop (stays on screen while the rules scroll).
 */
export function PackagingView({ pk = {} }) {
  const s = useStage();
  const left = (
    <div style={{ flex: 1, minWidth: 0 }}>
      <PkSection title={s.tx(L.pkAll)} hint={s.tx(L.pkAllHint)} tid="pk-default" glow={pk.defGlow}>
        <PkRule item="Kraft Meal Box · pcs — 0.120" qty="1" cost="0.120" tid="pk-def-rule" />
        <AddBtn style={{ marginTop: 10 }}>{s.tx(L.pkAddItem)}</AddBtn>
      </PkSection>
      <PkSection title={s.tx(L.pkCat)} hint={s.tx(L.pkCatHint)} tid="pk-cat" glow={pk.catGlow}>
        <Picker value={s.tx(L.pkAddCat)} tid="pk-addcat" open={pk.catOpen || 0} options={['Desserts · 3 dishes']} chosen={-1} optionTid="cat-opt" width={s.phone ? '100%' : 230} />
        {pk.desserts > 0 && (
          <PkGroup name="Desserts" count={fill(s.tx(L.pkDishes), { n: 3 })} glow={pk.desserts < 1 || pk.dessertGlow} tid="pk-desserts" opacity={pk.desserts}>
            <div style={{ fontFamily: F.display, fontStyle: 'italic', fontSize: 14, color: C.muted, padding: '8px 0' }}>{s.tx(L.pkNoneLine)}</div>
            <AddBtn tid="pk-dess-add">{s.tx(L.pkAddItem)}</AddBtn>
          </PkGroup>
        )}
        <PkGroup name="Signature Mains" count={fill(s.tx(L.pkDishes), { n: 9 })}>
          <PkRule item="Rice Container 750ml · pcs — 0.090" qty="1" cost="0.090" chips={false} />
          <PkRule item="Wooden Cutlery Set · pcs — 0.030" qty="1" cost="0.030" chips={false} />
        </PkGroup>
        <PkGroup name="Beverages" count={fill(s.tx(L.pkDishes), { n: 3 })}>
          <PkRule item="Paper Cup 12oz + Lid · pcs — 0.055" qty="1" cost="0.055" chips={false} />
        </PkGroup>
      </PkSection>
      <PkSection title={s.tx(L.pkItem)} hint={s.tx(L.pkItemHint)} tid="pk-exc" glow={pk.excGlow}>
        <Picker value={s.tx(L.pkAddDish)} width={s.phone ? '100%' : 230} />
        <PkGroup name="Chargrilled Mishkak Platter" count="Signature Mains">
          <PkRule item="Kraft Meal Box · pcs — 0.120" qty="2" cost="0.240" chips={false} />
          <PkRule item="Garlic Sauce Cup · pcs — 0.040" qty="2" cost="0.080" chips={false} />
        </PkGroup>
      </PkSection>
      <PkSection title={s.tx(L.pkOrder)} hint={s.tx(L.pkOrderHint)} tid="pk-order" glow={pk.orderGlow}>
        <PkRule item="Napkin Pack · pcs — 0.010" qty="1" how="once" cost="0.010" />
      </PkSection>
      {s.phone && <TryOrder t={{ qty2: pk.qty2, glow: pk.tryGlow }} />}
    </div>
  );
  return (
    <>
      <div ref={s.target('sec-head')} style={{ marginBottom: 16 }}>
        <div style={{ ...display(s.ar, 24, 300) }}>{s.tx(L.pkTitle)}</div>
        <Help style={{ marginTop: 4, fontSize: 11.5, maxWidth: 620 }}>{s.tx(L.pkIntro)}</Help>
      </div>
      {s.phone ? left : (
        <div style={{ display: 'flex', gap: 16, alignItems: 'flex-start' }}>
          {left}
          <div style={{ width: 280, flex: 'none', transform: `translateY(${Math.max(0, (pk.scroll || 0) - 270)}px)` }}>
            <TryOrder t={{ qty2: pk.qty2, glow: pk.tryGlow }} />
          </div>
        </div>
      )}
    </>
  );
}
