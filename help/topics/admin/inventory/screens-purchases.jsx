// Purchases & GRN: the list, the New goods receipt / Edit purchase drawer, the attachments viewer.
import { Btn, C, Checkbox, Drawer, F, Field, Label, Money, Select, Table, Tag, caps } from '../../../ui/kit.jsx';
import { useStage } from '../../../ui/stage.jsx';
import { L } from './labels.js';
import {
  AddBtn, AttachButtons, AttachedPhoto, CameraIcon, ClipIcon, DocLine, Help, InvoiceThumb, NUM, Picker, PrimaryBtn, SectionHead, UInput, XIcon,
} from './screens.jsx';

export const GRN_ROWS = [
  { date: '7 Nov 2026', type: 'receipt', vendor: 'Oman Dairy Fresh', ref: 'ODF-77290', items: 1, total: '36.225', vat: '1.725', by: 'Monther Alsadrani' },
  { date: '6 Nov 2026', type: 'receipt', vendor: 'Muscat Fish Market Traders', ref: 'MFM-1102', items: 2, total: '84.200', by: 'Maha Al Farsi' },
  { date: '5 Nov 2026', type: 'return', vendor: 'Muscat Fresh Foods LLC', ref: 'MFF-5512-R', items: 1, total: '6.300', by: 'Monther Alsadrani' },
  { date: '5 Nov 2026', type: 'receipt', vendor: 'Oman Dairy Fresh', ref: 'ODF-77231', items: 1, total: '36.225', vat: '1.725', by: 'Monther Alsadrani' },
  { date: '5 Nov 2026', type: 'receipt', vendor: 'Al Rawahi Poultry & Meat LLC', ref: 'ARP-21064', items: 4, total: '428.663', vat: '20.413', by: 'Monther Alsadrani' },
  { date: '4 Nov 2026', type: 'receipt', vendor: 'Gulf Spice & Tea Traders', ref: 'GST-3390', items: 4, total: '246.330', vat: '11.730', by: 'Omar Al Balushi' },
  { date: '4 Nov 2026', type: 'receipt', vendor: 'Muscat Fish Market Traders', ref: 'MFM-1077', items: 2, total: '84.200', by: 'Monther Alsadrani' },
  { date: '3 Nov 2026', type: 'receipt', vendor: 'Oman Dairy Fresh', ref: 'ODF-77188', items: 1, total: '36.225', vat: '1.725', by: 'Maha Al Farsi' },
];
export const NEW_GRN_ROW = { date: '2 Dec 2026', type: 'receipt', vendor: 'Oman Dairy Fresh', ref: 'ODF-77340', items: 1, total: '36.225', vat: '1.725', by: 'Maha Al Farsi', photo: true };
export const NEW_RETURN_ROW = { date: '2 Dec 2026', type: 'return', vendor: 'Muscat Fresh Foods LLC', ref: 'MFF-5530-R', items: 1, total: '3.600', by: 'Maha Al Farsi' };
export const VENDOR_NAMES = ['Al Rawahi Poultry & Meat LLC', 'Gulf Spice & Tea Traders', 'Muscat Fish Market Traders', 'Muscat Fresh Foods LLC', 'Oman Dairy Fresh'];

/** Picker rows as the app writes them: NAME · UNIT — RAW */
export const ING_PICK = {
  milk: 'Fresh Milk · l — Raw',
  spinach: 'Fresh Spinach · kg — Raw',
  chicken: 'Whole Chicken · kg — Raw',
  lamb: 'Lamb Shoulder · kg — Raw',
  breast: 'Chicken Breast · kg — Raw',
  basmati: 'Basmati Rice · kg — Raw',
};

function typeTag(s, t) {
  return <Tag tone={t === 'return' ? 'red' : 'green'}>{s.tx(t === 'return' ? L.typeReturn : L.typeReceipt)}</Tag>;
}

/**
 * Purchases list.
 * opts = { newRow, newOpacity, highlight (ref), attached: { [ref]: true }, totalOverride: { [ref]: {total, vat} }, attachGlow }
 */
export function PurchasesView({ opts = {} }) {
  const s = useStage();
  const base = opts.newRow ? [opts.newRow, ...GRN_ROWS] : GRN_ROWS;
  const rows = base.map((r) => ({ ...r, ...(opts.totalOverride?.[r.ref] || {}), photo: r.photo || opts.attached?.[r.ref] }));
  const attachCell = (r, i) =>
    r.photo ? (
      <span key="a" ref={s.target(`att-${r.ref}`)} style={{ display: 'inline-flex', alignItems: 'center', gap: 6, padding: 2, borderRadius: 2, boxShadow: opts.attachGlow === r.ref ? `0 0 0 3px ${C.tint}` : 'none' }}>
        <InvoiceThumb w={22} h={28} rotate={0} />
      </span>
    ) : (
      <Btn kind="ghost" size="sm" key="a" tid={`attach-${r.ref}`} style={{ border: `1px dashed ${C.strong}`, padding: '0 8px' }}>{s.tx(L.attach)}</Btn>
    );
  return (
    <>
      <SectionHead title={s.tx(L.purchasesTitle)} sub={s.tx(L.purchasesSub)} action={<PrimaryBtn tid="new-grn">{s.tx(L.newGrn)}</PrimaryBtn>} />
      {s.phone ? (
        <>
          <div style={{ display: 'flex', gap: 12 }}>
            <Field label={s.tx(L.from)} placeholder="DD/MM/YYYY" icon="calendar" style={{ flex: 1, marginBottom: 10 }} />
            <Field label={s.tx(L.to)} placeholder="DD/MM/YYYY" icon="calendar" style={{ flex: 1, marginBottom: 10 }} />
          </div>
          <Select label={s.tx(L.type)} value={s.tx(L.allTypes)} width={170} style={{ marginBottom: 8 }} />
          <Totals />
        </>
      ) : (
        <div style={{ display: 'flex', alignItems: 'flex-end', gap: 12, marginBottom: 16 }}>
          <Field label={s.tx(L.from)} placeholder="DD/MM/YYYY" icon="calendar" style={{ width: 150, marginBottom: 0 }} />
          <Field label={s.tx(L.to)} placeholder="DD/MM/YYYY" icon="calendar" style={{ width: 150, marginBottom: 0 }} />
          <Select label={s.tx(L.type)} value={s.tx(L.allTypes)} width={160} style={{ marginBottom: 0 }} />
          <div style={{ flex: 1 }}><Totals /></div>
        </div>
      )}
      {s.phone ? (
        <div style={{ background: C.surface, border: `1px solid ${C.border}`, borderRadius: 4, overflow: 'hidden' }}>
          <div style={{ display: 'flex', height: 38, alignItems: 'center', borderBottom: `1px solid ${C.border}`, ...caps(s.ar), color: C.muted, textAlign: 'center' }}>
            <span style={{ flex: '0 0 62px' }}>{s.tx(L.colDate)}</span>
            <span style={{ flex: 1 }}>{s.tx(L.colVendor)}</span>
            <span style={{ flex: '0 0 76px' }}>{s.tx(L.colTotal)}</span>
            <span style={{ flex: '0 0 78px', display: 'grid', placeItems: 'center' }}><ClipIcon size={14} /></span>
          </div>
          {rows.slice(0, 6).map((r, i) => (
            <div key={r.ref} ref={s.target(`grn-${i}`)} style={{ display: 'flex', alignItems: 'center', minHeight: 66, padding: '8px 0', textAlign: 'center', borderBottom: `1px solid ${C.border}`, background: opts.highlight === r.ref || (i === 0 && opts.newRow) ? C.tint : 'transparent', opacity: i === 0 && opts.newRow ? opts.newOpacity ?? 1 : 1 }}>
              <span dir="ltr" style={{ flex: '0 0 62px', fontSize: 13, lineHeight: 1.3 }}>{r.date.replace(/ 2026$/, '')}<br />2026</span>
              <span style={{ flex: 1, minWidth: 0, fontSize: 13, lineHeight: 1.3 }}>
                {r.vendor}
                <div style={{ display: 'flex', gap: 6, justifyContent: 'center', alignItems: 'center', marginTop: 3 }}>
                  {r.type === 'return' && typeTag(s, r.type)}
                  <span style={{ fontSize: 11, color: C.muted }}>{r.ref}</span>
                </div>
              </span>
              <span style={{ flex: '0 0 76px', lineHeight: 1.25 }}>
                <b style={{ ...NUM, fontSize: 13 }}>{r.total}</b>
                {r.vat && <span style={{ display: 'block', fontSize: 10, color: C.muted }}>{s.tx(L.inclVatShort)} {r.vat}</span>}
              </span>
              <span style={{ flex: '0 0 78px', display: 'grid', placeItems: 'center' }}>{attachCell(r, i)}</span>
            </div>
          ))}
        </div>
      ) : (
        <Table
          rowH={46}
          highlight={rows.findIndex((r) => r.ref === opts.highlight || (opts.newRow && r === rows[0] && opts.newRow.ref === r.ref))}
          cols={[
            { h: s.tx(L.colDate), w: 92 }, { h: s.tx(L.colType), w: 84 }, { h: s.tx(L.colVendor) }, { h: s.tx(L.colReference), w: 96 },
            { h: s.tx(L.colItems), w: 50 }, { h: s.tx(L.colTotal), w: 92 }, { h: s.tx(L.attachments), w: 96 }, { h: s.tx(L.colBy), w: 120 }, { h: '', w: 58 },
          ]}
          rows={rows.map((r, i) => ({
            tid: `grn-${i}`,
            opacity: i === 0 && opts.newRow ? opts.newOpacity ?? 1 : 1,
            cells: [
              <span key="d" dir="ltr" style={{ fontSize: 12, unicodeBidi: 'isolate' }}>{r.date}</span>, typeTag(s, r.type), r.vendor, <span key="r" style={{ fontSize: 12 }}>{r.ref}</span>, r.items,
              <span key="t" style={{ lineHeight: 1.3 }}>
                <b style={{ ...NUM }}>{r.total}</b>
                {r.vat && <span style={{ display: 'block', fontSize: 10, color: C.muted }}>{s.tx(L.inclVatShort)} {r.vat}</span>}
              </span>,
              attachCell(r, i),
              <span key="b" style={{ fontSize: 12 }}>{r.by}</span>,
              <Btn size="sm" key="e" tid={`edit-${r.ref}`} style={{ color: C.accentSoft, height: 30, padding: '0 9px' }}>{s.tx(L.edit)}</Btn>,
            ],
          }))}
        />
      )}
    </>
  );
}

function Totals() {
  const s = useStage();
  return (
    <div style={{ textAlign: 'end', ...caps(s.ar, 10), color: C.muted, lineHeight: 1.7, marginBottom: s.phone ? 12 : 0 }}>
      {s.tx(L.docCount)}
      <br />
      {s.tx(L.received)} <b style={{ color: C.ink, fontFamily: F.ui }}>1670.236</b> · {s.tx(L.returned)} <b style={{ color: C.ink, fontFamily: F.ui }}>6.300</b> · {s.tx(L.vatShort)} <b style={{ color: C.ink, fontFamily: F.ui }}>56.386</b>
    </div>
  );
}

/** Before VAT / VAT / Invoice total summary box. */
function VatSummary({ net, vat, total }) {
  const s = useStage();
  const row = (lab, v, bold) => (
    <div style={{ display: 'flex', fontSize: 13, padding: '4px 0', fontWeight: bold ? 600 : 400 }}>
      <span style={{ flex: 1 }}>{s.tx(lab)}</span>
      <b dir="ltr" style={{ ...NUM }}>{v}</b>
    </div>
  );
  return (
    <div ref={s.target('vat-sum')} style={{ borderTop: `1px solid ${C.border}`, marginTop: 10, paddingTop: 8 }}>
      {row(L.beforeVat, net)}
      {row(L.vatLine, vat)}
      {row(L.invoiceTotal, total, true)}
    </div>
  );
}

/**
 * New goods receipt / return / Edit purchase drawer.
 * st = { mode: 'new' | 'edit', open, type ('receipt'|'return'), typeOpen, typeChosen, vendorOpen, vendor (name|null),
 *        ref, refFocus, lines: [{ value, qty, qtyFocus, cost, costFocus, open, searchText, chosen, options }],
 *        vat, vatPricesOpen, vatInc, sums: {net, vat, total}, photo, scroll, ready, pressed }
 */
export function GrnDrawer({ st }) {
  const s = useStage();
  const edit = st.mode === 'edit';
  const vendors = [s.tx(L.noVendor), ...VENDOR_NAMES];
  return (
    <Drawer
      open={st.open}
      title={s.tx(edit ? L.editPurchase : L.newGrnTitle)}
      sub={s.tx(edit ? L.editPurchaseSub : L.newGrnSub)}
      closeTid="grn-close"
      footer={<Btn kind={st.ready ? 'primary' : 'disabled'} size="lg" full tid="grn-record" pressed={st.pressed}>{s.tx(edit ? L.save : L.record)}</Btn>}
    >
      <div ref={s.target('grn-sub-anchor')} style={{ transform: `translateY(${-(st.scroll || 0)}px)` }}>
        {edit ? (
          <div style={{ marginBottom: 16 }}>
            <Label>{s.tx(L.type)}</Label>
            <div style={{ fontSize: 15, padding: '8px 6px', borderBottom: `1px solid ${C.border}` }}>{s.tx(L.typeReceiptLong)}</div>
          </div>
        ) : (
          <div style={{ marginBottom: 16 }}>
            <Label>{s.tx(L.type)}</Label>
            <Picker
              value={s.tx(st.type === 'return' ? L.typeReturnLong : L.typeReceiptLong)}
              tid="grn-type"
              open={st.typeOpen || 0}
              options={[s.tx(L.typeReceiptLong), s.tx(L.typeReturnLong)]}
              chosen={st.type === 'return' ? 1 : 0}
              optionTid="type-opt"
            />
          </div>
        )}
        <Field label={s.tx(L.purchaseDate)} value={edit ? '05/11/2026' : '02/12/2026'} icon="calendar" help={s.tx(L.purchaseDateHelp)} tid="grn-date" dirLtr />
        <div style={{ marginBottom: 16 }}>
          <Label>{s.tx(L.vendorOpt)}</Label>
          <Picker
            value={st.vendor || s.tx(L.noVendor)}
            tid="grn-vendor"
            open={st.vendorOpen || 0}
            options={vendors}
            chosen={st.vendor ? vendors.indexOf(st.vendor) : 0}
            optionTid="vendor-opt"
          />
        </div>
        <Field label={s.tx(L.referenceOpt)} value={st.ref} placeholder={s.tx(L.referencePh)} focus={st.refFocus} tid="grn-ref" dirLtr />
        <Label>{s.tx(L.linesLabel)}</Label>
        {(st.lines || [{}]).map((ln, i) => (
          <DocLine
            key={i}
            tidPrefix={`line${i}`}
            value={ln.value || s.tx(L.selectItem)}
            muted={!ln.value}
            qty={ln.qty}
            qtyFocus={ln.qtyFocus}
            cost={ln.cost}
            costPh={s.tx(edit ? L.unitCost : L.cost)}
            costFocus={ln.costFocus}
            open={ln.open}
            options={ln.options}
            chosen={ln.chosen}
            search
            searchText={ln.searchText}
          />
        ))}
        <AddBtn style={{ marginBottom: 16 }}>{s.tx(L.addLine)}</AddBtn>
        <div style={{ padding: '14px 14px', border: `1px solid ${C.border}`, borderRadius: 2, marginBottom: 16 }}>
          <Checkbox checked={st.vat} label={s.tx(L.inclVat)} tid="grn-vat" />
          {st.vat && (
            <div style={{ marginTop: 14 }}>
              <div style={{ display: 'flex', gap: 14 }}>
                <Field label={s.tx(L.vatRate)} value="5" style={{ width: 110, marginBottom: 10 }} dirLtr />
                <div style={{ flex: 1, position: 'relative' }}>
                  <Label>{s.tx(L.vatPrices)}</Label>
                  <Picker
                    value={s.tx(st.vatInc ? L.includingVat : L.beforeVat)}
                    tid="vat-prices"
                    open={st.vatPricesOpen || 0}
                    options={[s.tx(L.beforeVat), s.tx(L.includingVat)]}
                    chosen={st.vatInc ? 1 : 0}
                    optionTid="vatp-opt"
                  />
                </div>
              </div>
              <Field label={s.tx(L.vatAmount)} value={st.sums?.vat} help={s.tx(L.vatAmountHelp)} style={{ marginBottom: 4 }} dirLtr />
              {st.sums && <VatSummary {...st.sums} />}
            </div>
          )}
        </div>
        {edit ? (
          <Help style={{ marginBottom: 14 }}>{s.tx(L.editAttachHelp)}</Help>
        ) : (
          <>
            <Label>{s.tx(L.attachments)}</Label>
            <AttachButtons photoTid="grn-photo" />
            <AttachedPhoto show={st.photo || 0} name="invoice-ODF-77340.jpg" />
            <Help upper style={{ marginTop: 8 }}>{s.tx(L.attachHelp)}</Help>
          </>
        )}
        <Field label={s.tx(L.notesOpt)} value="" style={{ marginTop: 16 }} />
      </div>
    </Drawer>
  );
}

/**
 * Full-screen dark attachments viewer.
 * v = { open, hasPhoto, closeTid }
 */
export function AttachViewer({ v }) {
  const s = useStage();
  if (!v.open || v.open <= 0) return null;
  const btn = { display: 'inline-flex', alignItems: 'center', gap: 6, height: s.phone ? 40 : 34, padding: s.phone ? '0 10px' : '0 14px', border: '1px solid rgba(255,255,255,.22)', borderRadius: 2, color: '#f2ede6', fontSize: s.phone ? 11.5 : 12, fontFamily: s.ar ? F.ar : F.ui, whiteSpace: 'nowrap' };
  return (
    <div style={{ position: 'absolute', inset: 0, zIndex: 40, background: 'rgba(12,10,9,.97)', opacity: v.open, color: '#f2ede6' }}>
      <div style={{ position: 'absolute', top: s.phone ? 56 : 18, insetInlineStart: 18, ...caps(s.ar, 10), color: 'rgba(242,237,230,.75)' }}>
        {v.hasPhoto ? (
          <>
            <div>{s.tx(L.oneOfOne)}</div>
            <div dir="ltr" style={{ fontSize: 12, textTransform: 'none', letterSpacing: 0, marginTop: 4, color: '#f2ede6' }}>invoice-MFM-1102.jpg</div>
          </>
        ) : (
          s.tx(L.attachments)
        )}
      </div>
      <span ref={s.target(v.closeTid || 'viewer-close')} style={{ position: 'absolute', top: s.phone ? 50 : 12, insetInlineEnd: 14, width: 40, height: 40, borderRadius: '50%', border: '1px solid rgba(255,255,255,.3)', display: 'grid', placeItems: 'center' }}>
        <XIcon size={14} color="#f2ede6" />
      </span>
      <div style={{ position: 'absolute', inset: 0, display: 'grid', placeItems: 'center' }}>
        {v.hasPhoto ? (
          <div style={{ transform: `scale(${0.9 + Math.min(1, v.photo ?? 1) * 0.1})`, opacity: v.photo ?? 1 }}>
            <BigInvoice />
          </div>
        ) : (
          <div style={{ fontFamily: s.ar ? F.ar : F.display, fontStyle: s.ar ? 'normal' : 'italic', fontSize: s.ar ? 15 : 20, color: 'rgba(242,237,230,.85)' }}>{s.tx(L.noAttachments)}</div>
        )}
      </div>
      <div style={{ position: 'absolute', bottom: s.phone ? 30 : 16, left: 0, right: 0, display: 'flex', justifyContent: 'center', gap: 8, flexWrap: 'wrap', padding: '0 12px' }}>
        {v.hasPhoto && <span ref={s.target('viewer-original')} style={btn}>↗ {s.tx(L.openOriginal)}</span>}
        <span ref={s.target('viewer-photo')} style={btn}><CameraIcon size={14} /> {s.tx(L.takePhoto)}</span>
        <span style={btn}><ClipIcon size={14} /> {s.tx(L.photoOrPdf)}</span>
        {v.hasPhoto && <span ref={s.target('viewer-remove')} style={{ ...btn, borderColor: 'rgba(214,92,92,.8)', color: '#f0a3a3' }}>{s.tx(L.remove)}</span>}
      </div>
    </div>
  );
}

function BigInvoice() {
  const s = useStage();
  const w = s.phone ? 230 : 300;
  return (
    <div style={{ width: w, height: w * 1.35, background: '#fbf9f4', borderRadius: 2, padding: 22, boxSizing: 'border-box', boxShadow: '0 20px 50px rgba(0,0,0,.5)', color: '#3b352f', fontFamily: F.ui }} dir="ltr">
      <div style={{ fontSize: 15, fontWeight: 700, color: C.accent }}>MUSCAT FISH MARKET</div>
      <div style={{ fontSize: 10, marginTop: 2, color: '#8a8178' }}>TAX INVOICE · MFM-1102 · 6 Nov 2026</div>
      {[['Hammour Fillet 5 kg', '49.000'], ['Tiger Prawns 4.7 kg', '35.200']].map(([a, b]) => (
        <div key={a} style={{ display: 'flex', fontSize: 11, padding: '8px 0', borderBottom: '1px solid #e4ddd2', marginTop: 8 }}>
          <span style={{ flex: 1 }}>{a}</span><span>{b}</span>
        </div>
      ))}
      <div style={{ display: 'flex', fontSize: 12, fontWeight: 700, marginTop: 12 }}><span style={{ flex: 1 }}>TOTAL</span><span>84.200</span></div>
      {[0.8, 0.6, 0.7, 0.4].map((p, i) => <div key={i} style={{ height: 3, width: `${p * 100}%`, background: '#e4ddd2', marginTop: 12 }} />)}
    </div>
  );
}

export { Money };
