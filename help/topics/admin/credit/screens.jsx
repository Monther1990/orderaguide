// Re-created Credit accounts screen (/credit) — Saffron Table UAT demo data. One list, three drawers:
// account ledger (tap a row), New credit account, Edit account.
import { AdminShell } from '../../../ui/AdminShell.jsx';
import { Btn, C, F, Field, Label, Money, Rial, Tag, caps, display } from '../../../ui/kit.jsx';
import { useStage } from '../../../ui/stage.jsx';
import { L } from './labels.js';

/** Guide highlight ring (not part of the app — marks what the sentence talks about). */
export const ring = (on) => (on ? { boxShadow: `inset 0 0 0 2px ${C.accentSoft}`, background: C.tint } : null);

export function scrollPath(s, keys, dur = 16) {
  let v = 0;
  for (const [st, f, to] of keys) v += (to - v) * s.prog(st, f, dur);
  return v;
}

export const ACCOUNTS = [
  { name: 'Al Mouj Marina Management', contact: 'Sara Thompson', limit: '300.000', owed: '11.550' },
  { name: 'Dr. Hassan Al Lawati', contact: 'Dr. Hassan Al Lawati', limit: '150.000', owed: '56.735' },
  { name: 'Ministry of Heritage & Tourism — Protocol', contact: 'Khalid Al Rawahi', limit: '800.000', owed: '31.185' },
  { name: 'Oman LNG — Muscat Office', contact: 'Huda Al Balushi', limit: '500.000', owed: '66.675' },
];

/**
 * st = { rows, outstanding, hlCol: 'owed', hlRow, x (phone sideways scroll), pressed: {} }
 */
export function CreditPage({ st = {} }) {
  const s = useStage();
  const rows = st.rows || ACCOUNTS;
  const cols = s.phone
    ? [['name', L.colAccount, 128], ['contact', L.colContact, 104], ['limit', L.colLimit, 80], ['owed', L.colBalance, 86], ['status', L.colStatus, 84], ['act', null, 86]]
    : [['name', L.colAccount, 0], ['contact', L.colContact, 168], ['limit', L.colLimit, 86], ['owed', L.colBalance, 112], ['status', L.colStatus, 96], ['act', null, 96]];
  const cell = (c, i, extra) => ({ flex: c[2] ? `0 0 ${c[2]}px` : 1, padding: '0 8px', minWidth: 0, ...extra });
  const x = st.x || 0;
  return (
    <AdminShell active="credit">
      <div style={{ display: 'flex', alignItems: 'flex-start', gap: 12, marginBottom: s.phone ? 24 : 28, maxWidth: s.phone ? undefined : 840 }}>
        <div style={{ flex: 1 }}>
          <h1 style={{ margin: 0, ...display(s.ar, s.phone ? 30 : 32) }}>{s.tx(L.title)}</h1>
          <div style={{ ...caps(s.ar, 10), color: C.muted, marginTop: 6, lineHeight: 1.6 }}>
            {s.tx(L.subHouse)} · <span dir="ltr" style={{ unicodeBidi: 'isolate' }}>{st.outstanding || '166.145'}<Rial size={10} /></span> {s.tx(L.outstanding)}
          </div>
        </div>
        <Btn kind="primary" size="lg" tid="cr-new" pressed={st.pressed?.newAcc} style={s.phone ? { height: 'auto', padding: '9px 16px', whiteSpace: 'normal', width: 108, textAlign: 'center', lineHeight: 1.5 } : { padding: '0 26px' }}>
          {s.tx(L.newAccount)}
        </Btn>
      </div>
      <div style={{ background: C.surface, border: `1px solid ${C.border}`, borderRadius: 4, overflow: 'hidden', maxWidth: s.phone ? undefined : 840, boxShadow: '0 1px 3px rgba(10,8,5,0.05)' }}>
        <div style={{ minWidth: s.phone ? 568 : undefined, transform: `translateX(${s.ar ? x : -x}px)` }}>
          <div style={{ display: 'flex', alignItems: 'center', height: s.phone ? 54 : 38, padding: '0 8px', borderBottom: `1px solid ${C.border}` }}>
            {cols.map((c, i) => <div key={c[0]} style={{ ...cell(c, i), ...caps(s.ar, 10), color: C.ink, lineHeight: 1.5 }}>{c[1] ? s.tx(c[1]) : ''}</div>)}
          </div>
          {rows.map((r, ri) => (
            <div key={r.name} ref={s.target(`acc-${ri}`)} style={{ display: 'flex', alignItems: 'center', minHeight: s.phone ? 70 : 72, padding: '0 8px', borderBottom: ri < rows.length - 1 ? `1px solid ${C.border}` : 'none', background: ri === st.hlRow ? C.tint : 'transparent', opacity: r.fade ?? 1 }}>
              <div style={{ ...cell(cols[0], 0), fontSize: 13, lineHeight: 1.45 }}>{r.name}</div>
              <div style={{ ...cell(cols[1], 1), ...caps(s.ar, 10), color: C.muted, lineHeight: 1.5 }}>{r.contact}</div>
              <div style={{ ...cell(cols[2], 2) }}><b dir="ltr" style={{ fontFamily: F.ui, fontSize: 13, fontWeight: 600 }}>{r.limit}</b></div>
              <div ref={s.target(`owed-${ri}`)} style={{ ...cell(cols[3], 3), alignSelf: 'stretch', display: 'flex', alignItems: 'center', ...ring(st.hlCol === 'owed') }}>
                <b dir="ltr" style={{ fontFamily: F.ui, fontSize: 13, fontWeight: 600 }}>{r.owed}</b>
              </div>
              <div style={cell(cols[4], 4)}><Tag tone="green">{s.tx(L.active)}</Tag></div>
              <div style={{ ...cell(cols[5], 5), display: 'flex', justifyContent: 'flex-end' }}>
                <Btn size="lg" tid={`edit-${ri}`} pressed={st.pressed?.edit === ri} style={{ width: 74, padding: 0 }}>{s.tx(L.edit)}</Btn>
              </div>
            </div>
          ))}
        </div>
      </div>
    </AdminShell>
  );
}

/** Right drawer (desktop) / sheet from below (phone). No close link in the header. */
export function SideDrawer({ open, width = 420, title, sub, children, scroll = 0 }) {
  const s = useStage();
  if (open <= 0) return null;
  const shift = (1 - open) * 100;
  return (
    <div style={{ position: 'absolute', inset: 0, zIndex: 30 }}>
      <div style={{ position: 'absolute', inset: 0, background: C.overlay, opacity: open * 0.6 }} />
      <div
        style={{
          position: 'absolute', top: s.phone ? 40 : 0, bottom: 0, insetInlineEnd: 0, width: s.phone ? '100%' : width, overflow: 'hidden',
          background: C.elevated, borderRadius: s.phone ? '14px 14px 0 0' : 0, boxShadow: '0 0 40px -10px rgba(10,8,5,.35)',
          transform: s.phone ? `translateY(${shift}%)` : `translateX(${shift * (s.ar ? -1 : 1)}%)`,
        }}
      >
        <div style={{ padding: '28px 24px 24px', transform: `translateY(${-scroll}px)` }}>
          <div style={{ ...display(s.ar, 24, 300) }}>{title}</div>
          {sub && <div style={{ ...caps(s.ar, 10), color: C.muted, marginTop: 6, lineHeight: 1.5 }}>{sub}</div>}
          <div style={{ marginTop: 22 }}>{children}</div>
        </div>
      </div>
    </div>
  );
}

const LEDGER = [
  { type: 'charge', ord: '#261107-4E11E0', meta: '7 Nov, 08:35 PM · Maha Al Farsi', amt: '+17.535', owes: '66.675' },
  { type: 'charge', ord: '#261107-C88277', meta: '7 Nov, 02:11 PM · Omar Al Balushi', amt: '+10.815', owes: '49.140' },
  { type: 'charge', ord: '#261107-4FB917', meta: '7 Nov, 02:11 PM · Omar Al Balushi', amt: '+22.890', owes: '38.325' },
  { type: 'payment', meta: '6 Nov, 01:10 PM · Monther Alsadrani · Cheque #004512 — October statement', amt: '−86.400', owes: '15.435' },
  { type: 'charge', ord: '#261105-75593C', meta: '5 Nov, 10:18 PM · Salim Al Rawahi', amt: '+6.720', owes: '101.835' },
  { type: 'charge', ord: '#261104-E179BE', meta: '4 Nov, 08:41 PM · Maha Al Farsi', amt: '+8.715', owes: '95.115' },
  { type: 'adjustment', meta: '31 Oct, 12:05 AM · Monther Alsadrani · Balance brought forward from October', amt: '−86.400', owes: '86.400' },
];
const NEW_PAYMENT = { type: 'payment', meta: '2 Dec, 05:40 PM · Maha Al Farsi · Cheque #004600', amt: '−66.675', owes: '0.000' };

/**
 * Account ledger drawer (Oman LNG — Muscat Office).
 * st = { open, scroll, hl: 'summary'|'row-N'|'owes', amount, amountFocus, note, noteFocus, received (bool), pressed }
 */
export function LedgerDrawer({ st }) {
  const s = useStage();
  const lines = st.received ? [NEW_PAYMENT, ...LEDGER] : LEDGER;
  const hl = st.hl || '';
  return (
    <SideDrawer open={st.open} width={460} scroll={st.scroll} title="Oman LNG — Muscat Office" sub={<bdi dir="ltr">Huda Al Balushi · Team lunches, invoiced monthly</bdi>}>
      <div ref={s.target('led-summary')} style={{ background: C.surface, border: `1px solid ${C.border}`, borderRadius: 4, padding: '16px 16px', marginTop: -4, ...ring(hl === 'summary') }}>
        <div style={{ display: 'flex', alignItems: 'center' }}>
          <span style={{ ...caps(s.ar, 10), color: C.muted, flex: 1 }}>{s.tx(L.balanceOwed)}</span>
          <Money v={st.received ? '0.000' : '66.675'} size={24} />
        </div>
        <div style={{ display: 'flex', alignItems: 'center', marginTop: 12 }}>
          <span style={{ ...caps(s.ar, 10), color: C.muted, flex: 1 }}>{s.tx(L.creditLimit)}</span>
          <b dir="ltr" style={{ fontFamily: F.ui, fontSize: 15, fontWeight: 600 }}>500.000</b>
        </div>
      </div>
      <div style={{ ...caps(s.ar, 10), color: C.ink, margin: '22px 0 6px' }}>{s.tx(L.recordPayment)}</div>
      <div style={{ display: 'flex', alignItems: 'flex-end', gap: 10 }}>
        <Field value={st.received ? '' : st.amount} placeholder={s.tx(L.amount)} focus={st.amountFocus} tid="led-amount" dirLtr style={{ flex: 1, marginBottom: 0 }} />
        <Btn kind={st.amount && !st.received ? 'primary' : 'disabled'} size="lg" tid="led-receive" pressed={st.pressed} style={{ width: 104 }}>{s.tx(L.receive)}</Btn>
      </div>
      <Field value={st.received ? '' : st.note} placeholder={s.tx(L.noteOpt)} focus={st.noteFocus} tid="led-note" style={{ marginTop: 8 }} />
      <div style={{ ...caps(s.ar, 10), color: C.ink, margin: '22px 0 4px' }}>{s.tx(L.ledger)}</div>
      {lines.map((l, i) => {
        const green = l.type !== 'charge';
        const on = hl === `row-${i}`;
        return (
          <div key={i} ref={s.target(`led-${i}`)} style={{ display: 'flex', gap: 12, padding: '10px 6px', borderBottom: `1px solid ${C.border}`, background: st.received && i === 0 ? C.successTint : 'transparent', ...ring(on) }}>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: 13, color: green ? C.success : C.ink }}>
                {s.tx(L[l.type])}{l.ord && <> · <bdi dir="ltr">{l.ord}</bdi></>}
              </div>
              <div dir="ltr" style={{ ...caps(s.ar, 9.5), color: C.muted, marginTop: 3, lineHeight: 1.5, textAlign: s.ar ? 'right' : 'left' }}>{l.meta}</div>
            </div>
            <div style={{ textAlign: 'end', flex: 'none' }}>
              <div dir="ltr" style={{ fontFamily: F.ui, fontSize: 13, fontWeight: 600 }}>{l.amt}</div>
              <div ref={s.target(`owes-${i}`)} style={{ ...caps(s.ar, 9.5), color: hl === 'owes' ? C.accentSoft : C.muted, marginTop: 3, fontWeight: hl === 'owes' ? 700 : 500 }}>
                {s.tx(L.owes)} <span dir="ltr">{l.owes}</span>
              </div>
            </div>
          </div>
        );
      })}
      <div ref={s.target('led-close')} style={{ ...caps(s.ar, 10), color: C.ink2, textAlign: 'center', padding: '22px 0 10px' }}>{s.tx(L.close)}</div>
    </SideDrawer>
  );
}

/**
 * New credit account / Edit account drawer.
 * st = { open, mode: 'new'|'edit', name, contact, phone, email, limit, notes, focus: 'name'|…, active, pressed }
 */
export function AccountDrawer({ st }) {
  const s = useStage();
  const edit = st.mode === 'edit';
  const f = st.focus;
  const lab = (o) => s.tx(o);
  return (
    <SideDrawer open={st.open} width={420} title={s.tx(edit ? L.editTitle : L.newTitle)}>
      <Field label={lab(L.accountName)} value={st.name} placeholder={s.tx(L.accountPh)} focus={f === 'name'} tid="ac-name" />
      <Field label={lab(L.contactPerson)} value={st.contact} focus={f === 'contact'} tid="ac-contact" />
      <Field label={lab(L.phone)} value={st.phone} focus={f === 'phone'} tid="ac-phone" dirLtr />
      <Field label={lab(L.email)} value={st.email} focus={f === 'email'} tid="ac-email" dirLtr />
      <Label style={{ marginBottom: 2 }}>{lab(L.creditLimit)} (<Rial size={9} />)</Label>
      <div style={{ ...caps(s.ar, 9.5), color: C.muted, lineHeight: 1.5 }}>{s.tx(L.limitHelp)}</div>
      <Field value={st.limit} placeholder={s.tx(L.noLimit)} focus={f === 'limit'} tid="ac-limit" dirLtr />
      <Field label={lab(L.notes)} value={st.notes} focus={f === 'notes'} tid="ac-notes" />
      {edit && (
        <div style={{ display: 'flex', alignItems: 'flex-start', gap: 12, margin: '8px 0 18px' }}>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 13 }}>{s.tx(L.active)}</div>
            <div style={{ ...caps(s.ar, 9.5), color: C.muted, marginTop: 3, lineHeight: 1.5 }}>{s.tx(L.activeHelp)}</div>
          </div>
          <span ref={s.target('ac-active')} style={{ width: 16, height: 16, marginTop: 14, borderRadius: 3, background: st.active ? '#1a73e8' : C.elevated, border: `1.5px solid ${st.active ? '#1a73e8' : C.strong}`, display: 'grid', placeItems: 'center' }}>
            {st.active && <svg width="10" height="10" viewBox="0 0 10 10" fill="none" stroke="#fff" strokeWidth="1.8"><path d="M1.5 5.2l2.2 2.2L8.5 2.6" /></svg>}
          </span>
        </div>
      )}
      <div style={{ display: 'flex', gap: 8, marginTop: 8 }}>
        <Btn size="lg" style={{ flex: 1 }}>{s.tx(L.cancel)}</Btn>
        <Btn kind={edit || st.name ? 'primary' : 'disabled'} size="lg" tid="ac-submit" pressed={st.pressed} style={{ flex: 1.4 }}>{s.tx(edit ? L.save : L.createAccount)}</Btn>
      </div>
    </SideDrawer>
  );
}
