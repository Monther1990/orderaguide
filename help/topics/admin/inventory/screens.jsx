// Re-created Inventory screens (Saffron Table UAT demo data). Shared by the inventory topics.
import { AdminShell } from '../../../ui/AdminShell.jsx';
import { Btn, C, Checkbox, Drawer, F, Field, Label, Money, PageTabs, Select, Table, Tag, caps, display } from '../../../ui/kit.jsx';
import { useStage } from '../../../ui/stage.jsx';
import { Icon } from '../../../icons.jsx';
import { L } from './labels.js';

export const INV_TABS = [
  { id: 'stock', label: L.tabStock },
  { id: 'purchases', label: L.tabPurchases },
  { id: 'adjustments', label: L.tabAdjustments },
  { id: 'stocktake', label: L.tabStocktake },
  { id: 'transfers', label: L.tabTransfers },
  { id: 'ingredients', label: L.tabIngredients },
  { id: 'recipes', label: L.tabRecipes },
  { id: 'production', label: L.tabProduction },
  { id: 'vendors', label: L.tabVendors },
  { id: 'storage', label: L.tabStorage },
  { id: 'packaging', label: L.tabPackaging },
];

export function InventoryPage({ tab, children, scroll = 0 }) {
  const s = useStage();
  return (
    <AdminShell active="inventory" title={s.tx(L.inventory)} scroll={scroll}>
      <PageTabs tabs={INV_TABS} active={tab} />
      <div style={{ height: 1, background: C.border, margin: '-4px 0 20px' }} />
      {children}
    </AdminShell>
  );
}

/** Section heading used inside inventory tabs: Cormorant title + muted uppercase line + action. */
export function SectionHead({ title, sub, action }) {
  const s = useStage();
  return (
    <div style={{ display: 'flex', alignItems: s.phone ? 'flex-start' : 'center', flexDirection: s.phone ? 'column' : 'row', gap: 12, marginBottom: 18 }}>
      <div style={{ flex: 1 }}>
        <div style={{ ...display(s.ar, 24, 400) }}>{title}</div>
        {sub && <div style={{ ...caps(s.ar), color: C.muted, marginTop: 4 }}>{sub}</div>}
      </div>
      {action}
    </div>
  );
}

// ---------------- Stock ----------------
export const STOCK_ROWS = [
  { name: 'Chargrilled Mishkak Platter', own: true, stock: '37', min: '5', max: '—', cost: '1.650' },
  { name: 'Grilled Tiger Prawns', recipe: true, stock: '≈ 17', min: '7', max: '87', cost: '2.336' },
  { name: 'Hammour in Spinach Cream', recipe: true, stock: '≈ 13', min: '9', max: '22', cost: '2.331' },
  { name: 'Lamb Madfoon', recipe: true, stock: '≈ 22', min: '8', max: '71', cost: '2.095' },
  { name: 'Roasted Garlic Hummus', recipe: true, low: true, stock: '≈ 19', min: '19', max: '42', cost: '0.356' },
  { name: 'Saffron Karak', recipe: true, low: true, stock: '≈ 36', min: '36', max: '201', cost: '0.219' },
  { name: 'Saffron Garden Bowl', untracked: true },
  { name: 'Spanish Latte', recipe: true, stock: '≈ 152', min: '55', max: '181', cost: '0.300' },
];

export function StockView({ filter = 'all', restock = '', restockFocus, added, focusRow = -1 }) {
  const s = useStage();
  const rows = STOCK_ROWS.filter((r) => (filter === 'low' ? r.low : filter === 'untracked' ? r.untracked : true));
  const filters = [
    { id: 'all', label: L.fAll },
    { id: 'low', label: L.fLow },
    { id: 'out', label: L.fOut },
    { id: 'untracked', label: L.fUntracked },
  ];
  const numStyle = { fontFamily: F.ui, fontWeight: 600 };
  return (
    <>
      <div ref={s.target('stock-banner')} style={{ padding: '9px 14px', border: `1px solid ${C.strong}`, borderRadius: 2, ...caps(s.ar), textTransform: 'none', letterSpacing: 0, color: C.ink2, lineHeight: 1.5, marginBottom: 18 }}>
        {s.tx(L.stockBanner)}
      </div>
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 20 }}>
        {filters.map((f) => (
          <Btn key={f.id} kind="tab" active={f.id === filter} tid={`filter-${f.id}`}>{s.tx(f.label)}</Btn>
        ))}
      </div>
      {s.phone ? (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {rows.map((r, i) => (
            <div key={r.name} ref={s.target(`row-${i}`)} style={{ padding: '12px 14px', background: C.surface, border: `1px solid ${i === focusRow ? C.accentBorder : C.border}`, borderRadius: 4 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                <span style={{ fontSize: 14, flex: 1 }}>{r.name}</span>
                {r.recipe && <Tag tone="amber">{s.tx(L.tagRecipe)}</Tag>}
                {r.low && <Tag tone="red">{s.tx(L.tagLow)}</Tag>}
              </div>
              {!r.untracked && (
                <div style={{ display: 'flex', gap: 16, marginTop: 8, ...caps(s.ar), color: C.muted }}>
                  <span>{s.tx(L.colInStock)} <b style={{ ...numStyle, color: r.low ? C.warning : C.ink }}>{r.own && added ? '49' : r.stock}</b></span>
                  <span>{s.tx(L.colMin)} {r.min}</span>
                  <span>{s.tx(L.colAvgCost)} {r.cost}</span>
                </div>
              )}
              {r.own && <RestockCell value={restock} focus={restockFocus} />}
              {r.untracked && <div style={{ marginTop: 6 }}><Btn kind="link">{s.tx(L.track)}</Btn></div>}
            </div>
          ))}
        </div>
      ) : (
        <Table
          highlight={focusRow}
          cols={[
            { h: s.tx(L.colItem) }, { h: s.tx(L.colInStock), w: 90 }, { h: s.tx(L.colMin), w: 64 }, { h: s.tx(L.colMax), w: 64 },
            { h: s.tx(L.colAvgCost), w: 84 }, { h: s.tx(L.colAutoDisable), w: 104 }, { h: s.tx(L.colRestock), w: 140 }, { h: '', w: 72 },
          ]}
          rows={rows.map((r, i) => ({
            tid: `row-${i}`,
            cells: r.untracked
              ? [r.name, <Btn kind="link" key="t">{s.tx(L.track)}</Btn>, '', '', '', '', '', <Btn kind="ghost" size="sm" key="h">{s.tx(L.history)}</Btn>]
              : [
                  <span key="n" style={{ display: 'inline-flex', gap: 8, alignItems: 'center' }}>
                    {r.name}
                    {r.recipe && <Tag tone="amber">{s.tx(L.tagRecipe)}</Tag>}
                    {r.low && <Tag tone="red">{s.tx(L.tagLow)}</Tag>}
                  </span>,
                  r.own ? <Box key="s" ref={s.target('own-stock')}>{added ? '49' : r.stock}</Box> : <b style={{ ...numStyle, color: r.low ? C.warning : C.ink }}>{r.stock}</b>,
                  r.own ? <Box key="m">{r.min}</Box> : <span style={{ ...numStyle, color: C.muted }}>{r.min}</span>,
                  r.own ? <Box key="x">{r.max}</Box> : <span style={{ ...numStyle, color: C.muted }}>{r.max}</span>,
                  <span key="c" style={{ ...numStyle, color: C.muted }}>{r.cost}</span>,
                  r.own ? <Checkbox key="a" /> : <span style={{ ...caps(s.ar), color: C.muted }}>{s.tx(L.auto)}</span>,
                  r.own ? <RestockCell key="r" value={restock} focus={restockFocus} /> : <Btn kind="accent" size="sm" key="i" tid={`ing-${i}`}>{s.tx(L.ingredientsArrow)}</Btn>,
                  <Btn kind={r.own ? 'ghost' : 'outline'} size="sm" key="l" tid={`log-${i}`}>{s.tx(r.own ? L.history : L.log)}</Btn>,
                ],
          }))}
        />
      )}
    </>
  );
}

function Box({ children, ref }) {
  return <span ref={ref} style={{ display: 'inline-block', minWidth: 52, padding: '5px 4px', borderBottom: `1px solid ${C.strong}`, fontWeight: 600 }}>{children}</span>;
}

function RestockCell({ value, focus }) {
  const s = useStage();
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4, marginTop: s.phone ? 8 : 0 }}>
      <span ref={s.target('restock-input')} style={{ display: 'inline-block', width: 56, padding: '5px 4px', borderBottom: `1px solid ${focus ? C.accentSoft : C.strong}`, fontWeight: 600, color: value ? C.ink : C.muted }}>
        {value || '+'}
      </span>
      <Btn kind="link" tid="restock-add" style={{ ...caps(s.ar), color: C.accentSoft }}>{s.tx(L.add)}</Btn>
    </span>
  );
}

// ---------------- Purchases ----------------
export const GRN_ROWS = [
  { date: '7 Nov 2026', type: 'receipt', vendor: 'Oman Dairy Fresh', ref: 'ODF-77290', items: 1, total: '36.225', vat: '1.725', by: 'Maha Al Farsi' },
  { date: '6 Nov 2026', type: 'receipt', vendor: 'Muscat Fish Market Traders', ref: 'MFM-1102', items: 2, total: '84.200', by: 'Maha Al Farsi' },
  { date: '5 Nov 2026', type: 'return', vendor: 'Muscat Fresh Foods LLC', ref: 'MFF-5512-R', items: 1, total: '6.300', by: 'Omar Al Balushi' },
  { date: '5 Nov 2026', type: 'receipt', vendor: 'Al Rawahi Poultry & Meat LLC', ref: 'ARP-21064', items: 4, total: '428.663', vat: '20.413', by: 'Omar Al Balushi' },
  { date: '4 Nov 2026', type: 'receipt', vendor: 'Gulf Spice & Tea Traders', ref: 'GST-3390', items: 4, total: '246.330', vat: '11.730', by: 'Omar Al Balushi' },
];
export const NEW_GRN_ROW = { date: '2 Dec 2026', type: 'receipt', vendor: 'Oman Dairy Fresh', ref: 'ODF-77340', items: 1, total: '37.800', vat: '1.800', by: 'Maha Al Farsi', photo: true };

export function PurchasesView({ withNew = 0 }) {
  const s = useStage();
  const rows = withNew > 0 ? [NEW_GRN_ROW, ...GRN_ROWS] : GRN_ROWS;
  const typeTag = (t) => <Tag tone={t === 'return' ? 'red' : 'green'}>{s.tx(t === 'return' ? L.typeReturn : L.typeReceipt)}</Tag>;
  return (
    <>
      <SectionHead
        title={s.tx(L.purchasesTitle)}
        sub={s.tx(L.purchasesSub)}
        action={<Btn kind="primary" size="lg" tid="new-grn" style={{ padding: '0 22px' }}>{s.tx(L.newGrn)}</Btn>}
      />
      {!s.phone && (
        <div style={{ display: 'flex', alignItems: 'flex-end', gap: 12, marginBottom: 16 }}>
          <Field label={s.tx(L.from)} placeholder="DD/MM/YYYY" icon="calendar" style={{ width: 150, marginBottom: 0 }} />
          <Field label={s.tx(L.to)} placeholder="DD/MM/YYYY" icon="calendar" style={{ width: 150, marginBottom: 0 }} />
          <Select label={s.tx(L.type)} value={s.tx(L.allTypes)} width={170} style={{ marginBottom: 0 }} />
          <div style={{ flex: 1, textAlign: 'end', ...caps(s.ar, 10), color: C.muted, lineHeight: 1.6 }}>
            {s.tx(L.docCount)}<br />{s.tx(L.docTotals)}
          </div>
        </div>
      )}
      {s.phone ? (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {rows.map((r, i) => (
            <div key={r.ref} ref={s.target(`grn-${i}`)} style={{ padding: '12px 14px', background: i === 0 && withNew ? C.tint : C.surface, border: `1px solid ${C.border}`, borderRadius: 4, opacity: i === 0 && withNew ? withNew : 1 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                {typeTag(r.type)}
                <span style={{ flex: 1, fontSize: 13 }}>{r.vendor}</span>
                <Money v={r.total} size={13} />
              </div>
              <div style={{ ...caps(s.ar, 10), color: C.muted, marginTop: 6 }}>{r.date} · {r.ref} · {r.items}</div>
            </div>
          ))}
        </div>
      ) : (
        <Table
          highlight={withNew ? 0 : -1}
          cols={[
            { h: s.tx(L.colDate), w: 96 }, { h: s.tx(L.colType), w: 90 }, { h: s.tx(L.colVendor) }, { h: s.tx(L.colReference), w: 104 },
            { h: s.tx(L.colItems), w: 50 }, { h: s.tx(L.colTotal), w: 96 }, { h: s.tx(L.colAttachments), w: 104 }, { h: s.tx(L.colBy), w: 112 }, { h: '', w: 62 },
          ]}
          rows={rows.map((r, i) => ({
            tid: `grn-${i}`,
            opacity: i === 0 && withNew ? withNew : 1,
            cells: [
              r.date, typeTag(r.type), r.vendor, r.ref, r.items,
              <span key="t" style={{ lineHeight: 1.3 }}>
                <b style={{ fontWeight: 600 }}>{r.total}</b>
                {r.vat && <span style={{ display: 'block', fontSize: 10, color: C.muted }}>{s.tx(L.inclVatShort)} {r.vat}</span>}
              </span>,
              r.photo ? (
                <span key="a" style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 11, color: C.ink2 }}><Icon name="report" size={14} /> {s.tx(L.photo)}</span>
              ) : (
                <Btn kind="ghost" size="sm" key="a" style={{ border: `1px solid ${C.border}` }}>{s.tx(L.attach)}</Btn>
              ),
              <span key="b" style={{ fontSize: 12 }}>{r.by}</span>,
              <Btn kind="danger" size="sm" key="e" style={{ borderColor: C.strong, color: C.accentSoft }}>{s.tx(L.edit)}</Btn>,
            ],
          }))}
        />
      )}
    </>
  );
}

/**
 * New goods receipt drawer.
 * st = { open, type, vendorOpen, vendor, ref, refFocus, lineOpen, item, qty, qtyFocus, cost, costFocus, photo, vat, ready, pressed }
 */
export function GrnDrawer({ st }) {
  const s = useStage();
  const vendors = ['No vendor', 'Al Rawahi Poultry & Meat LLC', 'Gulf Spice & Tea Traders', 'Muscat Fish Market Traders', 'Muscat Fresh Foods LLC', 'Oman Dairy Fresh'];
  const items = ['Fresh milk', 'Fresh cream', 'Labneh', 'Saffron threads'];
  return (
    <Drawer
      open={st.open}
      title={s.tx(L.newGrnTitle)}
      sub={s.tx(L.newGrnSub)}
      closeTid="grn-close"
      footer={<Btn kind={st.ready ? 'primary' : 'disabled'} size="lg" full tid="grn-record" pressed={st.pressed}>{s.tx(L.record)}</Btn>}
    >
      <div style={{ transform: `translateY(${-(st.scroll || 0)}px)` }}>
        <Select label={s.tx(L.type)} value={s.tx(st.type === 'return' ? L.typeReturnLong : L.typeReceiptLong)} tid="grn-type" />
        <Field label={s.tx(L.purchaseDate)} value="02/12/2026" icon="calendar" help={s.tx(L.purchaseDateHelp)} tid="grn-date" dirLtr />
        <Select
          label={s.tx(L.vendorOpt)}
          value={st.vendor ? 'Oman Dairy Fresh' : s.tx(L.noVendor)}
          tid="grn-vendor"
          open={st.vendorOpen || 0}
          options={vendors.map((v, i) => (i === 0 ? s.tx(L.noVendor) : v))}
          chosen={st.vendor ? 5 : 0}
          optionTid="vendor-opt"
        />
        <Field label={s.tx(L.referenceOpt)} value={st.ref} placeholder={s.tx(L.referencePh)} focus={st.refFocus} tid="grn-ref" dirLtr />
        <Label>{s.tx(L.linesLabel)}</Label>
        <div style={{ display: 'flex', gap: 8, alignItems: 'flex-start' }}>
          <Select value={st.item ? 'Fresh milk' : s.tx(L.selectItem)} tid="grn-item" open={st.lineOpen || 0} options={items} chosen={st.item ? 0 : -1} optionTid="item-opt" style={{ flex: 1, marginBottom: 10 }} />
          <Field value={st.qty} placeholder={s.tx(L.qty)} focus={st.qtyFocus} tid="grn-qty" style={{ width: 80, marginBottom: 10, marginTop: -6 }} dirLtr />
          <Field value={st.cost} placeholder={s.tx(L.cost)} focus={st.costFocus} tid="grn-cost" style={{ width: 80, marginBottom: 10, marginTop: -6 }} dirLtr />
        </div>
        <Btn kind="accent" size="sm" style={{ marginBottom: 16 }}>{s.tx(L.addLine)}</Btn>
        <Checkbox boxed checked={st.vat} label={s.tx(L.inclVat)} tid="grn-vat" />
        <Label>{s.tx(L.attachments)}</Label>
        <div style={{ display: 'flex', gap: 8 }}>
          <span ref={s.target('grn-photo')} style={{ flex: 1, height: 48, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, border: `1px solid ${C.strong}`, borderRadius: 2, fontSize: 13, color: C.ink2 }}>
            <Icon name="card" size={16} /> {s.tx(L.takePhoto)}
          </span>
          <span style={{ flex: 1, height: 48, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, border: `1px solid ${C.strong}`, borderRadius: 2, fontSize: 13, color: C.ink2 }}>
            <Icon name="report" size={16} /> {s.tx(L.photoOrPdf)}
          </span>
        </div>
        {st.photo > 0 && (
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginTop: 10, opacity: st.photo, transform: `scale(${0.9 + st.photo * 0.1})` }}>
            <InvoiceThumb />
            <div style={{ fontSize: 12, color: C.ink2 }}>invoice-ODF-77340.jpg<div style={{ ...caps(s.ar, 10), color: C.muted }}>1 {s.tx(L.page)}</div></div>
          </div>
        )}
        <div style={{ ...caps(s.ar, 10), color: C.muted, marginTop: 8, lineHeight: 1.6 }}>{s.tx(L.attachHelp)}</div>
      </div>
    </Drawer>
  );
}

export function InvoiceThumb() {
  return (
    <span style={{ width: 44, height: 56, background: '#fff', border: `1px solid ${C.strong}`, borderRadius: 2, padding: '6px 6px', display: 'flex', flexDirection: 'column', gap: 4, transform: 'rotate(-3deg)' }}>
      {[22, 30, 18, 30, 26, 14].map((w, i) => (
        <span key={i} style={{ height: 2, width: w, background: i === 0 ? C.accent : 'rgba(10,8,5,.25)' }} />
      ))}
    </span>
  );
}
