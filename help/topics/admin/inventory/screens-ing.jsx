// Ingredients and Recipes tabs.
import { Btn, C, Drawer, F, Field, Label, Rial, Table, Tag, caps, display } from '../../../ui/kit.jsx';
import { useStage } from '../../../ui/stage.jsx';
import { L, fill } from './labels.js';
import { AddBtn, BottomSheet, Card, Empty, Help, NUM, Picker, PrimaryBtn, SectionHead, StatGrid, Switch, UInput, XIcon } from './screens.jsx';

// ---------------- Ingredients ----------------
// [name, unit, cost/unit, on hand, low at, low?]
export const ING_ROWS = [
  ['Black Tea Leaves', 'kg', '3', '0.438', '0.5', true],
  ['Tahini', 'kg', '3.2', '0.76', '1', true],
  ['Basmati Rice', 'kg', '1.1857', '15.78', '5'],
  ['Chicken Breast', 'kg', '3.2', '8', '4'],
  ['Chickpeas', 'kg', '1', '7.64', '2'],
  ['Espresso Beans', 'kg', '9', '2.746', '1'],
  ['Fresh Milk', 'l', '0.6909', '36.26', '3'],
  ['Fresh Spinach', 'kg', '1.2', '1.32', '1'],
  ['Garlic Sauce Cup', 'pcs', '0.04', '298', '100'],
  ['Hammour Fillet', 'kg', '9.8', '2.88', '2'],
];
export const NEW_ING = ['Cardamom', 'kg', '8.5', '4', '1'];

/**
 * o = { lowOnly, newRow (0→1), tahini: { onHand, low, restock, restockFocus, lowFocus, added }, glowRow (name), lowBtnOn }
 */
export function IngredientsView({ o = {} }) {
  const s = useStage();
  const t = o.tahini || {};
  let rows = ING_ROWS.map((r) => {
    if (r[0] !== 'Tahini') return r;
    const on = t.onHand ?? r[3];
    const low = t.low ?? r[4];
    return [r[0], r[1], r[2], on, low, parseFloat(on) <= parseFloat(low)];
  });
  if (o.lowOnly) rows = ING_ROWS.filter((r) => r[5]).map((r) => rows.find((x) => x[0] === r[0]));
  if (o.newRow > 0) rows = [...rows.slice(0, 3), NEW_ING, ...rows.slice(3)];
  const nameCell = (r) => (
    <span style={{ display: 'inline-flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}>
      {r[0]}
      {r[5] && <Tag tone="amber">{s.tx(L.tagLow)}</Tag>}
    </span>
  );
  const rowBg = (r) => (o.glowRow === r[0] ? 0 : -1);
  return (
    <>
      <SectionHead title={s.tx(L.ingTitle)} sub={s.tx(L.ingSub)} action={<PrimaryBtn tid="new-ing">{s.tx(L.newIng)}</PrimaryBtn>} />
      <div style={{ display: 'flex', flexDirection: s.phone ? 'column' : 'row', alignItems: s.phone ? 'flex-start' : 'center', gap: 12, marginBottom: 18 }}>
        <span style={{ width: s.phone ? '70%' : 240, padding: '10px 4px', borderBottom: `1px solid ${C.strong}`, fontSize: 15, color: C.muted }}>{s.tx(L.searchIng)}</span>
        <Btn kind="tab" tid="ing-low" active={o.lowBtnOn} style={{ color: C.warning, borderColor: 'rgba(181,112,26,.45)', background: o.lowBtnOn ? C.warningTint : 'transparent' }}>{s.tx(L.lowStock2)}</Btn>
      </div>
      {s.phone ? (
        <div style={{ background: C.surface, border: `1px solid ${C.border}`, borderRadius: 4, overflow: 'hidden' }}>
          <div style={{ display: 'flex', height: 38, alignItems: 'center', borderBottom: `1px solid ${C.border}`, ...caps(s.ar), color: C.muted, textAlign: 'center' }}>
            <span style={{ flex: 1 }}>{s.tx(L.colName)}</span>
            <span style={{ flex: '0 0 84px' }}>{s.tx(L.onHand)}</span>
            <span style={{ flex: '0 0 72px' }}>{s.tx(L.colLowAt)}</span>
          </div>
          {rows.slice(0, 7).map((r) => (
            <div key={r[0]} ref={s.target(`ingrow-${r[0]}`)} style={{ display: 'flex', alignItems: 'center', minHeight: 60, borderBottom: `1px solid ${C.border}`, background: o.glowRow === r[0] || (r === NEW_ING) ? C.tint : 'transparent', opacity: r === NEW_ING ? o.newRow : 1 }}>
              <div style={{ flex: 1, padding: '8px 12px', fontSize: 14 }}>
                {nameCell(r)}
                <div dir="ltr" style={{ fontSize: 12, color: C.muted, marginTop: 2, textAlign: s.ar ? 'right' : 'left' }}>{r[2]} / {r[1]}</div>
              </div>
              <span style={{ flex: '0 0 84px', textAlign: 'center' }}><b style={{ ...NUM, color: r[5] ? C.warning : C.ink }}>{r[3]}</b> <span style={{ fontSize: 11, color: C.muted }}>{r[1]}</span></span>
              <b style={{ flex: '0 0 72px', textAlign: 'center', ...NUM }}>{r[4]}</b>
            </div>
          ))}
        </div>
      ) : (
        <Table
          rowH={42}
          highlight={rows.findIndex((r) => o.glowRow === r[0] || (r === NEW_ING))}
          cols={[
            { h: s.tx(L.colName) }, { h: s.tx(L.colUnit), w: 56 }, { h: <>{s.tx(L.colCostUnit)} (<Rial size={10} />)</>, w: 116 },
            { h: s.tx(L.onHand), w: 96 }, { h: s.tx(L.colLowAt), w: 86 }, { h: s.tx(L.colRestock), w: 120 }, { h: '', w: 110 },
          ]}
          rows={rows.map((r) => {
            const isT = r[0] === 'Tahini';
            return {
              tid: `ingrow-${r[0]}`,
              opacity: r === NEW_ING ? o.newRow : 1,
              cells: [
                nameCell(r), r[1], <b key="c" style={NUM}>{r[2]}</b>,
                <UInput key="o" value={r[3]} width={70} size={13} color={r[5] ? C.warning : C.ink} />,
                <UInput key="l" tid={isT ? 'tahini-low' : undefined} value={r[4]} focus={isT && t.lowFocus} width={60} size={13} />,
                <span key="r" style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                  <UInput tid={isT ? 'tahini-restock' : undefined} value={isT ? t.restock : ''} ph="+" focus={isT && t.restockFocus} width={50} size={13} style={{ justifyContent: 'center' }} />
                  <span ref={isT ? s.target('tahini-add') : undefined} style={{ ...caps(s.ar), color: C.accentSoft, opacity: 0.8 }}>{s.tx(L.add)}</span>
                </span>,
                <span key="e" style={{ display: 'inline-flex', gap: 12, ...caps(s.ar) }}>
                  <span ref={isT ? s.target('tahini-edit') : undefined} style={{ color: C.accentSoft }}>{s.tx(L.edit)}</span>
                  <span ref={isT ? s.target('tahini-remove') : undefined} style={{ color: C.muted }}>{s.tx(L.remove)}</span>
                </span>,
              ],
            };
          })}
        />
      )}
    </>
  );
}

/** Phone row sheet for Tahini. t = { onHand, low, restock, restockFocus, lowFocus, dirty } */
export function IngredientSheet({ open, t = {} }) {
  const s = useStage();
  const on = t.onHand ?? '0.76';
  const low = t.low ?? '1';
  const isLow = parseFloat(on) <= parseFloat(low);
  const inp = (tid, v, focus, col) => (
    <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 6 }}>
      <UInput tid={tid} value={v} focus={focus} width="100%" size={16} color={col} />
      <span style={{ fontSize: 11, color: C.muted }}>kg</span>
    </div>
  );
  return (
    <BottomSheet
      open={open}
      footer={[
        <Btn key="e" size="lg" tid="tahini-edit" style={{ flex: 1 }}>{s.tx(L.edit)}</Btn>,
        <Btn key="s" kind={t.dirty ? 'primary' : 'disabled'} size="lg" tid="sheet-save" style={{ flex: 1 }}>{s.tx(L.save)}</Btn>,
      ]}
    >
      <div style={{ ...display(s.ar, 26, 300) }}>Tahini</div>
      <div style={{ margin: '8px 0 12px', minHeight: 22 }}>{isLow && <Tag tone="amber">{s.tx(L.tagLow)}</Tag>}</div>
      <StatGrid
        cells={[
          [L.onHand, null, inp('tahini-onhand', on, false, isLow ? C.warning : C.ink)],
          [L.colLowAt, null, inp('tahini-low', low, t.lowFocus)],
          [L.colCostUnit, '3.2 / kg'],
          [L.colUnit, 'kg'],
        ]}
      />
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '12px 0', borderBottom: `1px solid ${C.border}` }}>
        <span style={{ flex: 1, fontSize: 14 }}>{s.tx(L.colRestock)}</span>
        <UInput tid="tahini-restock" value={t.restock} ph="+" focus={t.restockFocus} width={88} style={{ justifyContent: 'center' }} />
        <Btn size="lg" tid="tahini-add" style={{ height: 44 }}>{s.tx(L.add)}</Btn>
      </div>
      <div ref={s.target('tahini-remove')} style={{ marginTop: 12, height: 42, display: 'grid', placeItems: 'center', border: `1px dashed ${C.accentBorder}`, color: C.accentSoft, fontSize: 13 }}>{s.tx(L.remove)}</div>
    </BottomSheet>
  );
}

/**
 * New / edit ingredient drawer.
 * d = { open, edit, name, nameFocus, nameAr, unitOpen, unitKg, cost, costFocus, pack, packFocus, packQty, packUnit, onHand, onHandFocus, low, lowFocus, ready, pressed }
 */
export function IngredientDrawer({ d }) {
  const s = useStage();
  const units = ['g', 'kg', 'ml', 'l', 'pcs'];
  const kg = d.unitKg;
  return (
    <Drawer
      open={d.open}
      title={s.tx(d.edit ? L.editIngTitle : L.newIngTitle)}
      footer={<Btn kind={d.ready ? 'primary' : 'disabled'} size="lg" full tid="ing-save" pressed={d.pressed}>{s.tx(L.save)}</Btn>}
    >
      <div style={{ transform: `translateY(${-(d.scroll || 0)}px)` }}>
      <Field label={s.tx(L.name)} value={d.name} placeholder={s.tx(L.namePh)} focus={d.nameFocus} tid="ing-name" />
      <Field label={s.tx(L.nameAr)} value={d.nameAr} tid="ing-name-ar" />
      <div style={{ display: 'flex', gap: 14, alignItems: 'flex-end' }}>
        <div style={{ flex: 1, marginBottom: 16 }}>
          <Label>{s.tx(L.unit)}</Label>
          <Picker value={kg ? 'kg' : 'g'} tid="ing-unit" open={d.unitOpen || 0} options={units} chosen={kg ? 1 : 0} optionTid="unit-opt" />
        </div>
        <Field label={<>{s.tx(kg ? L.costPerKg : L.costPerG)} (<Rial size={10} />)</>} value={d.cost} placeholder={s.tx(L.costPh)} focus={d.costFocus} tid="ing-cost" style={{ flex: 1 }} dirLtr />
      </div>
      <Help upper style={{ marginTop: -8, marginBottom: 14 }}>{s.tx(L.costUnitHelp)}</Help>
      {!d.edit && (
        <>
          <div ref={s.target('ing-bought')} style={{ border: `1px solid ${C.border}`, borderRadius: 2, padding: '12px 12px 10px', marginBottom: 14 }}>
            <Label>{s.tx(L.boughtAs)}</Label>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
              <span style={{ fontSize: 13, color: C.muted }}>1</span>
              <UInput tid="ing-pack" value={d.pack} ph={s.tx(L.packPh)} focus={d.packFocus} width={s.phone ? 120 : 190} size={13} strong={false} />
              <span style={{ color: C.muted }}>=</span>
              <UInput tid="ing-packqty" value={d.packQty} ph="10" width={50} size={13} />
              <Picker value={kg ? 'kg' : 'g'} width={70} />
            </div>
            <Help>{s.tx(L.boughtAsHelp)}</Help>
          </div>
          <div style={{ display: 'flex', gap: 14 }}>
            <Field label={s.tx(kg ? L.onHandNowKg : L.onHandNowG)} value={d.onHand} placeholder={s.tx(L.eg10)} focus={d.onHandFocus} tid="ing-onhand" style={{ flex: 1, marginBottom: 8 }} dirLtr />
            <Field label={s.tx(kg ? L.lowAlertKg : L.lowAlertG)} value={d.low} placeholder={s.tx(L.optional)} focus={d.lowFocus} tid="ing-lowat" style={{ flex: 1, marginBottom: 8 }} dirLtr />
          </div>
          <Help upper>{s.tx(L.openingHelp)}</Help>
        </>
      )}
      </div>
    </Drawer>
  );
}

// ---------------- Recipes ----------------
const DISHES = ['Saffron Chicken Machboos', 'Roasted Garlic Hummus', 'Saffron Milk Cake', 'Saffron Karak', 'Premium Charcoal Service', 'Water Refill'];

/** Dish picker (search + list). r = { search, searchFocus } */
export function RecipePicker({ r = {} }) {
  const s = useStage();
  const list = r.search ? DISHES.filter((d) => d.toLowerCase().includes(r.search.toLowerCase())) : DISHES;
  return (
    <>
      <SectionHead title={s.tx(L.recTitle)} sub={s.tx(L.recSub)} />
      <div style={{ width: s.phone ? '100%' : 370 }}>
        <div ref={s.target('rec-search')} dir={r.search ? 'ltr' : undefined} style={{ padding: '10px 4px', borderBottom: `1px solid ${C.accentSoft}`, fontSize: 15, color: r.search ? C.ink : C.muted, textAlign: s.ar && r.search ? 'right' : undefined }}>
          {r.search || s.tx(L.searchDish)}
          {r.searchFocus && Math.floor(s.frame / 15) % 2 === 0 && <span style={{ display: 'inline-block', width: 1.5, height: 16, background: C.ink, verticalAlign: 'middle' }} />}
        </div>
        <div style={{ background: C.elevated, border: `1px solid ${C.border}`, marginTop: 6, height: r.search ? 44 : 170, overflow: 'hidden' }}>
          {list.map((d, i) => (
            <div key={d} ref={s.target(`dish-${i}`)} style={{ padding: '9px 12px', fontSize: 13 }}>{d}</div>
          ))}
        </div>
      </div>
      <Empty style={{ padding: '50px 0' }}>{s.tx(L.pickDish)}</Empty>
    </>
  );
}

/**
 * Recipe editor for Saffron Chicken Machboos.
 * r = { withRice (0→1), riceOpen, riceQty, riceQtyFocus, on (availability), costGlow, packGlow, savePressed }
 */
export function RecipeEditor({ r = {} }) {
  const s = useStage();
  const lines = [
    ['Olive Oil (l)', '0.02', 'l', '0.064'],
    ['Saffron (g)', '0.15', 'g', '0.375'],
    ['Whole Chicken (kg)', '0.35', 'kg', '0.800'],
  ];
  const rice = r.withRice > 0;
  const riceDone = r.riceQty === '0.22';
  const cost = riceDone ? '1.499' : '1.238';
  const profit = riceDone ? '3.001' : '3.262';
  const fc = riceDone ? '33.3' : '27.5';
  const mg = riceDone ? '66.7' : '72.5';
  const packProfit = riceDone ? '2.841' : '3.102';
  const phone = s.phone;
  const lineRow = (name, q, u, c, key, extra = {}) => (
    <div key={key} style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '6px 0', opacity: extra.opacity ?? 1 }}>
      <Picker value={name} tid={extra.tid} open={extra.open || 0} options={extra.options} chosen={extra.chosen} optionTid={extra.optionTid} search={!!extra.options} style={{ flex: 1, minWidth: 0 }} />
      <UInput value={q} tid={extra.qtyTid} focus={extra.focus} width={phone ? 50 : 60} size={14} />
      <Picker value={u} width={phone ? 52 : 58} />
      {!phone && <span style={{ width: 50, textAlign: 'end', fontSize: 12, ...NUM, fontWeight: 500, color: C.ink2 }}>{c}</span>}
      <XIcon />
    </div>
  );
  return (
    <>
      <SectionHead title={s.tx(L.recTitle)} sub={s.tx(L.recSub)} />
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 14 }}>
        <span style={{ ...display(s.ar, 20, 400), fontFamily: F.display }}>Saffron Chicken Machboos</span>
        <Btn size="sm">{s.tx(L.changeDish)}</Btn>
      </div>
      <div style={{ display: 'flex', alignItems: 'flex-start', gap: 16, marginBottom: 16 }}>
        <div style={{ flex: 1, maxWidth: 520 }}>
          <div style={{ fontSize: 14 }}>{s.tx(L.availability)}</div>
          <Help style={{ marginTop: 4 }}>{s.tx(L.availabilityHelp)}</Help>
        </div>
        <Switch on={r.on} tid="rec-avail" />
      </div>
      <div style={{ display: 'flex', flexDirection: phone ? 'column' : 'row', gap: 14, alignItems: 'flex-start' }}>
        <Card style={{ flex: 1, padding: '14px 16px', width: phone ? '100%' : undefined, boxSizing: 'border-box' }}>
          <div style={{ display: 'flex', ...caps(s.ar, 10), color: C.muted, paddingBottom: 6, borderBottom: `1px solid ${C.border}` }}>
            <span style={{ flex: 1 }}>{s.tx(L.colIngredient)}</span>
            <span style={{ width: phone ? 60 : 70 }}>{s.tx(L.colQuantity)}</span>
            <span style={{ width: phone ? 70 : 64 }}>{s.tx(L.unit)}</span>
            {!phone && <span style={{ width: 64 }}>{s.tx(L.colCost)}</span>}
          </div>
          {lines.map(([n, q, u, c], i) => lineRow(n, q, u, c, i))}
          {rice && lineRow(r.riceChosen ? 'Basmati Rice (kg)' : s.tx(L.ingredientPh), r.riceQty, 'kg', riceDone ? '0.261' : '—', 'rice', {
            opacity: r.withRice, tid: 'rice-item', open: r.riceOpen, options: ['Basmati Rice (kg)', 'Black Tea Leaves (kg)', 'Chicken Breast (kg)', 'Chickpeas (kg)'], chosen: r.riceChosen ? 0 : -1, optionTid: 'rice-opt', qtyTid: 'rice-qty', focus: r.riceQtyFocus,
          })}
          <div style={{ display: 'flex', ...caps(s.ar), color: C.muted, padding: '10px 0', borderTop: `1px solid ${C.border}`, marginTop: 4 }}>
            <span style={{ flex: 1 }}>{s.tx(L.total)}</span>
            <b style={{ ...NUM, color: C.ink, fontSize: 13 }}>{cost}<Rial size={11} /></b>
          </div>
          <div style={{ display: 'flex', gap: 10 }}>
            <AddBtn tid="rec-add">{s.tx(L.addIngredient)}</AddBtn>
            <Btn kind="primary" tid="rec-save" pressed={r.savePressed} style={{ height: 40 }}>{s.tx(L.saveRecipe)}</Btn>
          </div>
        </Card>
        <Card tid="rec-profit" glow={r.costGlow} style={{ width: phone ? '100%' : 320, boxSizing: 'border-box', padding: 14, flex: 'none' }}>
          <div style={{ border: `1px solid ${C.border}`, borderRadius: 2 }}>
            {[[L.menuPrice, '4.500'], [L.ingredientCost, cost, fill(s.tx(L.foodCost), { pct: fc }), C.accentSoft], [L.netProfit, profit, fill(s.tx(L.margin), { pct: mg }), null, true]].map(([lab, v, sub, col, big], i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', minHeight: big ? 54 : 42, borderTop: i ? `1px solid ${C.border}` : 'none' }}>
                <span style={{ flex: 1, textAlign: 'center', ...caps(s.ar, 10), color: col || C.ink2 }}>{s.tx(lab)}</span>
                <span style={{ flex: 1, textAlign: 'center', borderInlineStart: `1px solid ${C.border}`, padding: '6px 0' }}>
                  <b style={{ ...NUM, fontWeight: big ? 400 : 600, fontSize: big ? 20 : 13, color: big ? C.success : C.ink }}>{v}<Rial size={big ? 14 : 11} /></b>
                  {sub && <span style={{ display: 'block', fontSize: 10, color: C.muted }}>{sub}</span>}
                </span>
              </div>
            ))}
          </div>
          <div ref={s.target('rec-pack')} style={{ marginTop: 14, borderRadius: 2, boxShadow: r.packGlow ? `0 0 0 3px ${C.tint}` : 'none', background: r.packGlow ? C.tint : 'transparent' }}>
            <Label style={{ marginBottom: 8 }}>{s.tx(L.packedToGo)}</Label>
            <div style={{ border: `1px solid ${C.border}`, borderRadius: 2, background: C.elevated }}>
              <div style={{ display: 'flex', ...caps(s.ar, 10), color: C.muted, padding: '8px 0', textAlign: 'center' }}>
                <span style={{ flex: 1 }}>{s.tx(L.colOrderType)}</span><span style={{ flex: 1 }}>{s.tx(L.colPackaging)}</span><span style={{ flex: 0.7 }}>{s.tx(L.colProfit)}</span>
              </div>
              {[L.takeaway, L.curbside, L.delivery].map((t) => (
                <div key={t.en} style={{ display: 'flex', alignItems: 'center', textAlign: 'center', borderTop: `1px solid ${C.border}`, padding: '6px 0', fontSize: 12 }}>
                  <span style={{ flex: 1 }}>{s.tx(t)}</span>
                  <span style={{ flex: 1, lineHeight: 1.3 }}><span dir="ltr">−0.160</span><span style={{ display: 'block', fontSize: 9, color: C.muted }}>{s.tx(L.perOrderPlus)}</span></span>
                  <b style={{ flex: 0.7, ...NUM, color: C.success, fontWeight: 500 }}>{packProfit}</b>
                </div>
              ))}
            </div>
          </div>
        </Card>
      </div>
    </>
  );
}

export { Rial };
