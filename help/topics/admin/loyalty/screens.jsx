// Re-created Loyalty screens. Members are invented (no real guest data): "Member A. Salmi", 968 9000 000x, memberN@example.com.
import { AdminShell } from '../../../ui/AdminShell.jsx';
import { Btn, C, F, Tag, caps, display } from '../../../ui/kit.jsx';
import { useStage } from '../../../ui/stage.jsx';
import { BottomSheet, Dialog, DialogTitle, FLabel, Hint, RialMini, SideDrawer, UInput } from '../offers/screens.jsx';
import { L } from './labels.js';

export const MEMBERS = [
  { name: 'Member A. Salmi', email: 'member1@example.com', phone: '968 9000 0001', bal: 205, earned: 205, red: 0, joined: '1 Nov' },
  { name: 'Member B. Hosni', email: 'member2@example.com', phone: '968 9000 0002', bal: 168, earned: 168, red: 0, joined: '1 Nov' },
  { name: 'Member C. Rashdi', phone: '968 9000 0003', bal: 165, earned: 265, red: 100, joined: '2 Nov' },
  { name: 'Member D. Amri', email: 'member4@example.com', phone: '968 9000 0004', bal: 133, earned: 233, red: 100, joined: '3 Nov' },
  { name: 'Member E. Kindi', phone: '968 9000 0005', bal: 73, earned: 273, red: 200, joined: '3 Nov' },
];
export const NEW_MEMBER = { name: 'Member F. Zadjali', phone: '968 9000 0006', bal: 0, earned: 0, red: 0, joined: '2 Dec' };

const arrow = (s) => (s.ar ? '←' : '→');
const num = (v, d) => {
  const n = parseFloat(v);
  return Number.isFinite(n) ? n : d;
};

// ---------------------------------------------------------------- page

/** program = ProgramCard props · punch = PunchCard props (cafés only) · members = MembersPanel props */
export function LoyaltyPage({ program, punch, members, scroll = 0 }) {
  const s = useStage();
  const h1 = <h1 style={{ margin: '0 0 16px', ...display(s.ar, 32) }}>{s.tx(L.loyalty)}</h1>;
  if (s.phone) {
    return (
      <AdminShell active="loyalty" scroll={scroll}>
        {h1}
        {punch && <PunchCard p={punch} />}
        <ProgramCard p={program} />
        <div style={{ height: 28 }} />
        <MembersPanel m={members} />
      </AdminShell>
    );
  }
  return (
    <AdminShell active="loyalty" scroll={scroll}>
      <div style={{ display: 'flex', gap: 36, alignItems: 'flex-start' }}>
        <div style={{ width: 340, flex: 'none' }}>
          {h1}
          {punch && <PunchCard p={punch} />}
          <ProgramCard p={program} />
        </div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <MembersPanel m={members} />
        </div>
      </div>
    </AdminShell>
  );
}

function CardFrame({ running, children, tid }) {
  const s = useStage();
  return (
    <div
      ref={tid ? s.target(tid) : undefined}
      style={{
        background: C.surface, border: `1px solid ${C.border}`, borderInlineStart: `3px solid ${running ? C.accent : C.border}`, borderRadius: 4,
        padding: s.phone ? '22px 22px 24px' : '22px 24px 24px', marginBottom: 20,
      }}
    >
      {children}
    </div>
  );
}

function CardHead({ title, running, tid }) {
  const s = useStage();
  return (
    <div style={{ display: 'flex', alignItems: 'center', marginBottom: 18 }}>
      <div style={{ flex: 1, ...display(s.ar, 21, 400) }}>{title}</div>
      <span ref={tid ? s.target(tid) : undefined}><Tag tone={running ? 'green' : 'red'}>{s.tx(running ? L.running : L.paused)}</Tag></span>
    </div>
  );
}

function Section({ children }) {
  const s = useStage();
  return <div style={{ ...caps(s.ar), color: C.accentSoft, margin: '4px 0 10px' }}>{children}</div>;
}

export function RedCheck({ checked, tid, size = 15 }) {
  const s = useStage();
  return (
    <span
      ref={tid ? s.target(tid) : undefined}
      style={{ width: size, height: size, flex: 'none', borderRadius: 2, border: `1.5px solid ${checked ? C.accent : C.strong}`, background: checked ? C.accent : C.elevated, display: 'inline-grid', placeItems: 'center' }}
    >
      {checked && <svg width="10" height="10" viewBox="0 0 10 10" fill="none" stroke="#fff" strokeWidth="1.8"><path d="M1.5 5.2l2.2 2.2L8.5 2.6" /></svg>}
    </span>
  );
}

function ActiveRow({ checked, help, tid }) {
  const s = useStage();
  const helpText = { active: L.activeHelp, other: L.pauseOther, paused: L.pausedHelp }[help];
  return (
    <div style={{ margin: '18px 0 16px' }}>
      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 10, fontSize: 14 }}>
        <RedCheck checked={checked} tid={tid} size={16} />
        {s.tx(L.programActive)}
      </span>
      {helpText && <Hint style={{ marginTop: 8, color: help === 'other' ? C.accentSoft : C.muted }}><span ref={s.target(`${tid}-help`)}>{s.tx(helpText)}</span></Hint>}
    </div>
  );
}

const B = ({ children, red }) => <b style={{ fontWeight: 600, color: red ? C.accentSoft : C.ink }}>{children}</b>;

/** p = { name, rate, worth, min, active, running, help, focus, pressed, glow } */
export function ProgramCard({ p }) {
  const s = useStage();
  const f = (k) => p.focus === k;
  const earn = Math.round(25 * num(p.rate, 0));
  const off = (num(p.min, 0) * num(p.worth, 0)).toFixed(3);
  return (
    <CardFrame running={p.running} tid="program-card">
      <CardHead title={s.tx(L.pointsProgram)} running={p.running} tid="program-badge" />
      <UInput label={s.tx(L.programName)} value={p.name} focus={f('name')} tid="lp-name" />
      <Section>{s.tx(L.earning)}</Section>
      <UInput label={<>{s.tx(L.pointsPer)} <RialMini /> {s.tx(L.spent)}</>} value={p.rate} focus={f('rate')} tid="lp-rate" bold dirLtr />
      <Section>{s.tx(L.redeeming)}</Section>
      <UInput label={<>{s.tx(L.pointWorth)} (<RialMini />)</>} value={p.worth} focus={f('worth')} tid="lp-worth" bold dirLtr />
      <UInput label={s.tx(L.minRedeem)} value={p.min} focus={f('min')} tid="lp-min" bold dirLtr />
      <div ref={s.target('lp-preview')} style={{ background: C.tint, border: `1px solid ${C.accentBorder}`, borderRadius: 4, padding: '14px 16px', marginTop: 6, fontSize: 13, lineHeight: 1.8 }}>
        <div style={{ ...caps(s.ar), color: C.accentSoft, marginBottom: 4 }}>{s.tx(L.preview)}</div>
        <div>{s.tx(L.spend)} <B>25</B> <RialMini /> {arrow(s)} {s.tx(L.earn)} <B red>{earn}</B> {s.tx(L.points)}</div>
        <div>
          <B>{num(p.min, 0)}</B> {s.tx(L.points)} {arrow(s)} <B red>{off}</B> <RialMini /> {s.tx(L.off)}{' '}
          <span style={{ ...caps(s.ar, 10), color: C.muted }}>{s.tx(L.smallest)}</span>
        </div>
      </div>
      <ActiveRow checked={p.active} help={p.help} tid="lp-active" />
      <Btn kind="primary" size="lg" full tid="lp-save" pressed={p.pressed}>{s.tx(L.savePoints)}</Btn>
    </CardFrame>
  );
}

/** Punch card program (café business types). p = { name, stamps, active, running, help, focus, pressed } */
export function PunchCard({ p }) {
  const s = useStage();
  const f = (k) => p.focus === k;
  const n = Math.round(num(p.stamps, 5));
  return (
    <CardFrame running={p.running} tid="punch-card">
      <CardHead title={s.tx(L.punchProgram)} running={p.running} tid="punch-badge" />
      <UInput label={s.tx(L.programName)} value={p.name} focus={f('name')} tid="pc-name" />
      <UInput
        label={s.tx(L.stampsForFree)} value={p.stamps} focus={f('stamps')} tid="pc-stamps" bold dirLtr
        help={<Hint><span ref={s.target('pc-help')}>{s.tx(n === 6 ? L.stampsHelp6 : L.stampsHelp5)}</span></Hint>}
      />
      <div ref={s.target('pc-preview')} style={{ background: C.tint, border: `1px solid ${C.accentBorder}`, borderRadius: 4, padding: '14px 16px', marginTop: 6, fontSize: 13, lineHeight: 1.8 }}>
        <div style={{ ...caps(s.ar), color: C.accentSoft, marginBottom: 4 }}>{s.tx(L.preview)}</div>
        <div>
          {s.tx(L.buy)} <B>{n}</B> {s.tx(L.coffees)} {arrow(s)} {s.tx(L.coffee)} <B red>{n + 1}</B> <B red>{s.tx(L.free).toUpperCase()}</B>{' '}
          <span style={{ ...caps(s.ar, 10), color: C.muted }}>{s.tx(L.cheapest)}</span>
        </div>
      </div>
      <ActiveRow checked={p.active} help={p.help} tid="pc-active" />
      <Btn kind="primary" size="lg" full tid="pc-save" pressed={p.pressed}>{s.tx(L.savePunch)}</Btn>
    </CardFrame>
  );
}

// ---------------------------------------------------------------- members

/**
 * m = { rows, search, searchFocus, selected: [idx], fresh, freshIn, rowFade: {idx: opacity}, highlight }
 */
export function MembersPanel({ m = {} }) {
  const s = useStage();
  const rows = m.rows || MEMBERS;
  const sel = m.selected || [];
  const ph = s.phone;
  const search = (
    <UInput value={m.search} placeholder={s.tx(L.search)} focus={m.searchFocus} tid="lm-search" height={34} size={14} style={{ width: ph ? undefined : 220, flex: ph ? 1 : 'none', marginBottom: 0 }} />
  );
  const add = <Btn kind="primary" tid="lm-add" style={{ height: 40, width: 120, flex: 'none' }}>{s.tx(L.addMember)}</Btn>;
  const pill = <Btn kind="pill" tid="lm-everyone" style={{ height: 30, borderRadius: 999 }}>{s.tx(L.everyone)}</Btn>;
  return (
    <div ref={s.target('members')}>
      {ph ? (
        <>
          <div style={{ ...display(s.ar, 24, 400), marginBottom: 10 }}>{s.tx(L.members)}</div>
          <div style={{ display: 'flex', gap: 10, alignItems: 'flex-end', marginBottom: 14 }}>{search}{add}</div>
        </>
      ) : (
        <div style={{ display: 'flex', alignItems: 'flex-end', gap: 12, marginBottom: 16, paddingTop: 4 }}>
          <div style={{ flex: 1, ...display(s.ar, 24, 400) }}>{s.tx(L.members)}</div>
          {search}
          {add}
        </div>
      )}
      <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 8, marginBottom: 14 }}>
        {sel.length ? (
          <>
            <span ref={s.target('lm-selected')} style={{ ...caps(s.ar, 10), color: C.accentSoft }}>{s.tx(L.selected3).replace('3', String(sel.length))}</span>
            <span style={{ ...caps(s.ar, 10), color: C.muted, marginInlineEnd: 4 }}>{s.tx(L.clear)}</span>
            <Btn kind="primary" tid="lm-wa" style={{ height: 30 }}>{sel.length === 3 ? s.tx(L.waMembers3) : `${s.tx(L.whatsapp)} ${sel.length}`}</Btn>
          </>
        ) : (
          <span ref={s.target('lm-caption')} style={{ ...caps(s.ar, 10), color: C.muted, lineHeight: 1.5, flex: ph ? '1 1 100%' : undefined }}>{s.tx(L.tickMembers)}</span>
        )}
        {pill}
        <Btn tid="lm-outbox" style={{ height: 34, marginInlineStart: 'auto' }}>{s.tx(L.outbox)}</Btn>
        <Btn tid="lm-export" style={{ height: 34 }}>{s.tx(L.exportContacts)}</Btn>
      </div>
      <MembersTable rows={rows} m={m} sel={sel} />
    </div>
  );
}

function MembersTable({ rows, m, sel }) {
  const s = useStage();
  const ph = s.phone;
  const cols = ph
    ? [{ w: 32 }, { h: L.colMember, w: 78 }, { h: L.colContact }, { h: L.colBalance, w: 52 }, { w: 82 }]
    : [{ w: 32 }, { h: L.colMember, w: 88 }, { h: L.colContact }, { h: L.colBalance, w: 58 }, { h: L.colEarned, w: 52 }, { h: L.colRedeemed, w: 64 }, { h: L.colJoined, w: 50 }, { w: 80 }];
  const cellStyle = (c) => ({ flex: c.w ? `0 0 ${c.w}px` : 1, minWidth: 0, padding: '0 4px' });
  return (
    <div style={{ background: C.surface, border: `1px solid ${C.border}`, borderRadius: 4, overflow: 'hidden' }}>
      <div style={{ display: 'flex', alignItems: 'center', height: 40, padding: '0 8px', borderBottom: `1px solid ${C.border}` }}>
        {cols.map((c, i) => (
          <div key={i} style={{ ...cellStyle(c), ...caps(s.ar, 10), color: C.muted, whiteSpace: 'nowrap' }}>
            {i === 0 ? <RedCheck checked={false} tid="lm-check-page" size={14} /> : c.h ? s.tx(c.h) : ''}
          </div>
        ))}
      </div>
      {rows.map((r, i) => {
        const fresh = i === m.fresh;
        const op = (m.rowFade?.[i] ?? 1) * (fresh ? m.freshIn ?? 1 : 1);
        if (op <= 0.01 && !fresh) return null;
        const cells = [
          <RedCheck key="c" checked={sel.includes(i)} tid={`lm-check-${i}`} size={14} />,
          <span key="n" style={{ fontSize: 13, lineHeight: 1.35, display: 'block' }}>{r.name}</span>,
          <div key="ct" style={{ lineHeight: 1.45, minWidth: 0 }}>
            {r.email && <div style={{ ...caps(false, 9), color: C.muted, wordBreak: 'break-all' }}>{r.email}</div>}
            <span dir="ltr" style={{ fontFamily: F.ui, fontSize: 10, fontWeight: 600, color: C.ink2, whiteSpace: 'nowrap', marginInlineEnd: 6, display: ph ? 'block' : 'inline', textAlign: s.ar ? 'right' : 'left' }}>{r.phone}</span>
            <span style={{ ...caps(s.ar, 9), color: C.success, whiteSpace: 'nowrap' }}>{s.tx(L.whatsapp)}</span>
          </div>,
          <b key="b" ref={s.target(`lm-bal-${i}`)} style={{ fontSize: 13, fontWeight: 700, color: C.accentSoft }}>{r.bal}</b>,
        ];
        if (!ph) {
          cells.push(
            <span key="e" style={{ ...caps(false, 10), color: C.muted }}>{r.earned}</span>,
            <span key="r" style={{ ...caps(false, 10), color: C.muted }}>{r.red}</span>,
            <span key="j" style={{ ...caps(s.ar, 10), color: C.muted, whiteSpace: 'nowrap' }}>{r.joined}</span>,
          );
        }
        cells.push(
          <span key="a" style={{ display: 'inline-flex', alignItems: 'center', gap: 10 }}>
            <span ref={s.target(`lm-detail-${i}`)} style={{ ...caps(s.ar, 10), color: C.ink2 }}>{s.tx(L.detail)}</span>
            <span ref={s.target(`lm-remove-${i}`)} style={{ color: C.muted, fontSize: 15, lineHeight: 1 }}>✕</span>
          </span>,
        );
        return (
          <div
            key={r.name}
            ref={s.target(`lm-row-${i}`)}
            style={{ display: 'flex', alignItems: 'center', minHeight: ph ? 76 : 64, padding: '8px 8px', borderTop: i ? `1px solid ${C.border}` : 'none', opacity: op, background: fresh || i === m.highlight ? C.tint : 'transparent' }}
          >
            {cells.map((c, ci) => <div key={ci} style={cellStyle(cols[ci])}>{c}</div>)}
          </div>
        );
      })}
    </div>
  );
}

// ---------------------------------------------------------------- member drawer

export const HISTORY = [
  { pts: 82, order: '#3899', date: '7 Nov 2026, 10:53 PM', after: 205 },
  { pts: 43, order: '#3839', date: '6 Nov 2026, 11:09 PM', after: 123 },
  { pts: 24, order: '#3779', date: '6 Nov 2026, 01:53 PM', after: 80 },
  { pts: 28, order: '#3547', date: '1 Nov 2026, 09:57 PM', after: 56 },
  { pts: 28, order: '#3525', date: '1 Nov 2026, 06:29 PM', after: 28 },
];

/** d = { adj, adjFocus, reason, reasonFocus, pressed, applied (0→1) } — shows MEMBERS[0]. */
export function MemberDrawer({ open, d = {} }) {
  const s = useStage();
  const m = MEMBERS[0];
  const applied = d.applied || 0;
  const bal = applied > 0 ? 255 : m.bal;
  const lines = applied > 0 ? [{ adj: true, pts: 50, date: '2 Dec 2026, 07:42 PM', after: 255 }, ...HISTORY] : HISTORY;
  return (
    <SideDrawer open={open} width={400}>
      <div style={{ display: 'flex', alignItems: 'flex-start', marginBottom: 6 }}>
        <div style={{ flex: 1, ...display(s.ar, 24, 400) }}>{m.name}</div>
        <span ref={s.target('md-close')} style={{ ...caps(s.ar, 10), color: C.muted, paddingTop: 8 }}>{s.tx(L.close)}</span>
      </div>
      <div style={{ ...caps(false, 10), color: C.muted, lineHeight: 1.6 }}>{m.email} · <span dir="ltr">{m.phone}</span></div>
      <div ref={s.target('md-balance')} style={{ ...caps(s.ar, 10), color: C.muted, marginBottom: 14 }}>
        {s.tx(L.balance)} <b style={{ color: C.accentSoft, fontWeight: 700 }}>{bal}</b> {s.tx(L.pts)}&nbsp;&nbsp; {s.tx(L.stamps)} <b style={{ color: C.accentSoft }}>0</b>
      </div>
      <Btn size="lg" full style={{ height: 42, marginBottom: 16 }}>{s.tx(L.sendCard)}</Btn>
      <div style={{ background: C.surface, border: `1px solid ${C.border}`, borderRadius: 4, padding: '12px 14px 14px', marginBottom: 20 }}>
        <div style={{ ...caps(s.ar, 10), color: C.ink, marginBottom: 2 }}>{s.tx(L.adjustPoints)}</div>
        <div style={{ display: 'flex', gap: 10 }}>
          <UInput value={d.adj} placeholder={s.tx(L.plusMinus)} focus={d.adjFocus} tid="md-adj" dirLtr style={{ width: 90, flex: 'none', marginBottom: 10 }} />
          <UInput value={d.reason} placeholder={s.tx(L.reasonReq)} focus={d.reasonFocus} tid="md-reason" style={{ flex: 1, marginBottom: 10 }} />
        </div>
        <Btn full tid="md-apply" pressed={d.pressed} style={{ height: 36 }}>{s.tx(L.apply)}</Btn>
      </div>
      <div ref={s.target('md-history')} style={{ ...caps(s.ar, 10), color: C.ink, marginBottom: 6 }}>{s.tx(L.history)}</div>
      {lines.map((h, i) => (
        <div key={i} style={{ display: 'flex', alignItems: 'center', padding: '9px 0', borderBottom: `1px solid ${C.border}`, background: h.adj ? C.tint : 'transparent', opacity: h.adj ? applied : 1 }}>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
              <b dir="ltr" style={{ color: C.success, fontSize: 13, marginInlineEnd: 6 }}>+{h.pts}</b>
              <span style={{ ...caps(s.ar, 9), color: C.muted }}>{h.adj ? s.tx(L.adjustLine) : `${s.tx(L.earnOnOrder)} ${h.order}`}</span>
            </div>
            <div dir="ltr" style={{ fontSize: 10, color: C.muted, marginTop: 2, textAlign: s.ar ? 'right' : 'left' }}>{h.date}</div>
          </div>
          <span style={{ fontSize: 11, color: C.muted }}>{arrow(s)} {h.after}</span>
        </div>
      ))}
    </SideDrawer>
  );
}

// ---------------------------------------------------------------- dialogs & sheets

/** d = { phone, phoneFocus, name, nameFocus, ready, pressed } */
export function AddMemberDialog({ open, d = {} }) {
  const s = useStage();
  return (
    <Dialog open={open} width={360}>
      <DialogTitle sub={s.tx(L.addMemberSub)}>{s.tx(L.addMemberTitle)}</DialogTitle>
      <UInput label={s.tx(L.email)} value="" placeholder="name@example.com" tid="am-email" />
      <UInput label={s.tx(L.phone)} value={d.phone} placeholder="9XXXXXXX" focus={d.phoneFocus} tid="am-phone" dirLtr />
      <UInput label={s.tx(L.nameOpt)} value={d.name} placeholder={s.tx(L.memberName)} focus={d.nameFocus} tid="am-name" />
      <div style={{ display: 'flex', gap: 12, marginTop: 18 }}>
        <Btn size="lg" style={{ flex: 1 }}>{s.tx(L.cancel)}</Btn>
        <Btn kind={d.ready ? 'primary' : 'disabled'} size="lg" tid="am-add" pressed={d.pressed} style={{ flex: 1 }}>{s.tx(L.add)}</Btn>
      </div>
    </Dialog>
  );
}

export function RemoveMemberDialog({ open, pressed }) {
  const s = useStage();
  return (
    <Dialog open={open} width={380}>
      <DialogTitle>{s.tx(L.removeTitle)}</DialogTitle>
      <div ref={s.target('rm-body')} style={{ fontSize: 13, color: C.ink2, lineHeight: 1.6 }}>{s.tx(L.removeBody)}</div>
      <div style={{ display: 'flex', gap: 12, marginTop: 18 }}>
        <Btn size="lg" style={{ flex: 1 }}>{s.tx(L.cancel)}</Btn>
        <Btn kind="primary" size="lg" tid="rm-ok" pressed={pressed} style={{ flex: 1 }}>{s.tx(L.removeMember)}</Btn>
      </div>
    </Dialog>
  );
}

const TEMPLATE = (name, offer) => [`Hi ${name}, it's Saffron Table UAT`, offer || '{offer}', 'See you soon!'];

/** w = { offer, offerFocus, scroll } — selected members are MEMBERS[0..2]. */
export function WaSheet({ open, w = {} }) {
  const s = useStage();
  const people = MEMBERS.slice(0, 3);
  const box = { border: `1px solid ${C.border}`, borderRadius: 2, padding: '10px 12px', fontSize: 12, lineHeight: 1.7, background: C.surface };
  return (
    <BottomSheet open={open} width={560} scroll={w.scroll || 0}>
      <DialogTitle sub={s.tx(L.waSelReach)}>{s.tx(L.waOffer)}</DialogTitle>
      <UInput label={s.tx(L.theOffer)} value={w.offer} placeholder={s.tx(L.offerPh)} focus={w.offerFocus} tid="wa-offer" size={14} />
      <div style={{ display: 'flex', ...caps(s.ar, 10), marginBottom: 4 }}>
        <span style={{ flex: 1, color: C.ink }}>{s.tx(L.message)} · {'{name} {restaurant} {offer}'}</span>
        <span style={{ color: C.muted }}>{s.tx(L.savedTemplate)}</span>
      </div>
      <div dir="ltr" style={{ ...box, background: C.elevated, height: 62, overflow: 'hidden', textAlign: 'left' }}>
        {TEMPLATE('{name}', '{offer}').map((l, i) => <div key={i}>{l.replace('Saffron Table UAT', '{restaurant}')}</div>)}
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, margin: '8px 0 12px' }}>
        <Btn kind="disabled" size="sm" style={{ background: 'transparent', color: C.muted, borderColor: C.border }}>{s.tx(L.updateTemplate)}</Btn>
        <span style={{ ...caps(s.ar, 9), color: C.muted }}>{s.tx(L.editsNote)}</span>
      </div>
      <div ref={s.target('wa-preview')} dir="ltr" style={{ ...box, borderLeft: `3px solid ${C.success}`, marginBottom: 12, textAlign: 'left' }}>
        {TEMPLATE(people[0].name, w.offer).map((l, i) => <div key={i} style={{ color: i === 1 && !w.offer ? C.muted : C.ink }}>{l}</div>)}
      </div>
      <div ref={s.target('wa-warning')} style={{ background: C.tint, borderInlineStart: `3px solid ${C.warning}`, padding: '10px 12px', fontSize: 12, lineHeight: 1.55, color: C.ink2, marginBottom: 12 }}>
        <div style={{ color: C.ink }}>{s.tx(L.noSender)}</div>
        <div style={{ marginTop: 4 }}>{s.tx(L.ownPhone)}</div>
      </div>
      <div style={{ display: 'flex', gap: 8, marginBottom: 8 }}>
        <Btn style={{ height: 38 }}>{s.tx(L.copyMessage)}</Btn>
        <Btn style={{ height: 38 }}>{s.tx(L.copyNumbers)}</Btn>
      </div>
      {people.map((p, i) => (
        <div key={p.name} style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '8px 0', borderBottom: `1px solid ${C.border}`, fontSize: 12 }}>
          <span>{p.name}</span>
          <span dir="ltr" style={{ ...caps(false, 10), color: C.muted, flex: 1 }}>{p.phone}</span>
          <span ref={s.target(`wa-chat-${i}`)} style={{ ...caps(s.ar, 10), color: C.success }}>{s.tx(L.openChat)}</span>
        </div>
      ))}
      <Btn kind="primary" size="lg" full tid="wa-done" style={{ marginTop: 14 }}>{s.tx(L.done)}</Btn>
    </BottomSheet>
  );
}

const OUTBOX = [
  { phone: '968 9000 0001', meta: 'AI_REPORT:10 · 1 Dec, 23:14' },
  { phone: '968 9000 0002', meta: 'AI_REPORT:10 · 26 Nov, 03:58' },
];

export function OutboxSheet({ open }) {
  const s = useStage();
  return (
    <BottomSheet open={open} width={620}>
      <DialogTitle>{s.tx(L.outboxTitle)}</DialogTitle>
      {OUTBOX.map((o, i) => (
        <div key={i} ref={s.target(`ob-row-${i}`)} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '10px 0', borderBottom: `1px solid ${C.border}` }}>
          <div style={{ flex: 1 }}>
            <div dir="ltr" style={{ fontSize: 13, textAlign: s.ar ? 'right' : 'left' }}>{o.phone} <span style={{ fontSize: 10, color: C.muted }}>{o.phone}</span></div>
            <div dir="ltr" style={{ ...caps(false, 9), color: C.muted, marginTop: 2, textAlign: s.ar ? 'right' : 'left' }}>{o.meta}</div>
          </div>
          <Tag tone="green">{s.tx(L.sent)}</Tag>
        </div>
      ))}
      <Btn kind="primary" size="lg" full tid="ob-close" style={{ marginTop: 16 }}>{s.tx(L.close)}</Btn>
    </BottomSheet>
  );
}

export { FLabel };

/** Page scroll (phone) that brings the Members section to the top — tuned against the re-created layout. */
export const PHONE_MEMBERS_SCROLL = 750;

export const PROGRAM = { name: 'Saffron Rewards', rate: '2.00', worth: '0.0100', min: '100', active: true, running: true, help: 'active' };
