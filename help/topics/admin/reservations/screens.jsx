// Re-created Reservations screen (calendar + day list + "New reservation" drawer).
// Guests are invented ("Guest A. Hilal"); never copy real guest names or phones here.
import { AdminShell } from '../../../ui/AdminShell.jsx';
import { Btn, C, F, Tag, caps, display } from '../../../ui/kit.jsx';
import { useStage } from '../../../ui/stage.jsx';
import { Icon } from '../../../icons.jsx';
import { L } from './labels.js';

// ---------------- Data ----------------
export const MONTHS = {
  nov: { name: L.november, year: 2026, first: 6, len: 30 }, // 1 Nov 2026 is a Sunday (Mon = 0)
  dec: { name: L.december, year: 2026, first: 1, len: 31 }, // 1 Dec 2026 is a Tuesday
};
const WEEK = [L.mon, L.tue, L.wed, L.thu, L.fri, L.sat, L.sun];
const WEEK_LONG = [L.monday, L.tuesday, L.wednesday, L.thursday, L.friday, L.saturday, L.sunday];

const b = (name, guests, table, time, status) => ({ name, guests, table, time, status });
/** Invented November bookings (same rhythm as the demo restaurant). */
export const NOV = {
  1: [b('Guest R. Hadi', 3, 'T-4', '08:00 PM', 'completed')],
  2: [b('Guest S. Amri', 4, 'T-5', '07:00 PM', 'completed'), b('Guest H. Nasri', 4, 'T-2', '08:30 PM', 'noshow')],
  3: [b('Guest L. Rami', 5, 'T-7', '07:00 PM', 'cancelled'), b('Guest N. Saidi', 3, 'T-7', '08:00 PM', 'completed'), b('Guest D. Haddad', 3, 'T-6', '09:00 PM', 'completed')],
  4: [b('Guest F. Karim', 2, 'T-3', '08:15 PM', 'completed')],
  5: [b('Guest O. Saleh', 6, 'T-1', '07:30 PM', 'completed')],
  6: [b('Guest Y. Badr', 2, 'T-4', '09:00 PM', 'completed')],
  7: [
    b('Guest S. Mansour', 4, 'T-6', '07:15 PM', 'completed'),
    b('Guest R. Jaber', 3, 'T-4', '07:45 PM', 'completed'),
    b('Guest H. Bakri', 5, 'T-1', '09:30 PM', 'completed'),
    b('Guest L. Zaid', 4, 'T-2', '10:00 PM', 'completed'),
  ],
  8: [b('Guest A. Hilal', 4, 'T-7', '08:00 PM', 'confirmed'), b('Guest M. Zaki', 2, 'T-2', '09:15 PM', 'pending'), b('Guest K. Fares', 3, 'T-5', '09:45 PM', 'confirmed')],
  9: [b('Guest H. Sabri', 6, 'T-1', '07:30 PM', 'confirmed'), b('Guest U. Amin', 3, 'T-3', '08:45 PM', 'confirmed')],
  10: [b('Guest N. Rashed', 4, 'T-3', '08:00 PM', 'pending')],
  12: [b('Guest M. Hassan', 8, 'T-8', '08:30 PM', 'confirmed')],
  13: [b('Guest F. Nabil', 2, 'T-4', '09:00 PM', 'confirmed')],
};

const STATUS = {
  pending: { label: L.stPending, tone: 'red', edge: C.accent, actions: ['confirm', 'cancel'] },
  confirmed: { label: L.stConfirmed, tone: 'amber', edge: C.warning, actions: ['seat', 'noShow', 'cancel'] },
  seated: { label: L.stSeated, tone: 'amber', edge: C.warning, actions: ['complete'] },
  completed: { label: L.stCompleted, tone: 'green', edge: C.success, actions: [] },
  cancelled: { label: L.stCancelled, tone: 'red', edge: C.accent, actions: [], faded: true },
  noshow: { label: L.stNoShow, tone: 'red', edge: C.accent, actions: [], faded: true },
};
const active = (list = []) => list.filter((x) => !STATUS[x.status].faded).length;

export function dayTitle(s, month, day) {
  const m = MONTHS[month];
  return `${s.tx(WEEK_LONG[(m.first + day - 1) % 7])} ${day} ${s.tx(m.name)}`;
}

// ---------------- Page ----------------
/**
 * st = { month, days: {day: bookings[]} of the shown month, selected, listMonth / listDays (when the list
 *        shows another month than the calendar), hiCard, scroll, pressNew, fadeIn: {cardIndex: 0→1} }
 */
export function ReservationsPage({ st }) {
  const s = useStage();
  const phone = s.phone;
  const listMonth = st.listMonth || st.month;
  const list = st.selected ? (st.listDays || st.days)[st.selected] || [] : [];
  const head = (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12, marginBottom: 24 }}>
      <h1 style={{ margin: 0, ...display(s.ar, phone ? 30 : 32) }}>{s.tx(L.reservations)}</h1>
      <Btn kind="primary" size="lg" tid="new-res" pressed={st.pressNew} style={{ padding: phone ? '0 18px' : '0 26px' }}>{s.tx(L.newRes)}</Btn>
    </div>
  );
  const dayList = (
    <div ref={s.target('day-list')}>
      <h2 style={{ margin: phone ? '0 0 16px' : '6px 0 18px', ...display(s.ar, 20, 300) }}>
        {st.selected ? dayTitle(s, listMonth, st.selected) : ''}
      </h2>
      {list.length === 0 ? (
        <div style={{ fontFamily: s.ar ? F.ar : F.display, fontStyle: 'italic', fontSize: 15, color: C.muted }}>{s.tx(L.noRes)}</div>
      ) : (
        list.map((r, i) => <ResCard key={r.name} r={r} i={i} hi={st.hiCard === i} appear={st.fadeIn?.[i] ?? 1} />)
      )}
    </div>
  );
  return (
    <AdminShell active="reservations" scroll={st.scroll || 0}>
      {phone ? (
        <>
          {head}
          <Calendar st={st} />
          <div style={{ height: 34 }} />
          {dayList}
        </>
      ) : (
        <div style={{ display: 'flex', gap: 40, alignItems: 'flex-start' }}>
          <div style={{ flex: '0 0 580px' }}>
            {head}
            <Calendar st={st} />
          </div>
          <div style={{ flex: 1, minWidth: 0 }}>{dayList}</div>
        </div>
      )}
    </AdminShell>
  );
}

function Calendar({ st }) {
  const s = useStage();
  const m = MONTHS[st.month];
  const cells = [...Array(m.first).fill(null), ...Array.from({ length: m.len }, (_, i) => i + 1)];
  const arrow = (tid, ch) => (
    <span ref={s.target(tid)} style={{ width: 41, height: 36, display: 'grid', placeItems: 'center', border: `1px solid ${C.strong}`, borderRadius: 2, fontSize: 14, color: C.ink2 }}>
      {/* arrows keep their screen direction, like the live app */}
      <span dir="ltr">{ch}</span>
    </span>
  );
  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'center', marginBottom: 16 }}>
        {arrow('month-prev', '←')}
        <h2 style={{ flex: 1, textAlign: 'center', margin: 0, ...display(s.ar, 20, 300) }}>
          {s.tx(m.name)} {m.year}
        </h2>
        {arrow('month-next', '→')}
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 4, marginBottom: 8 }}>
        {WEEK.map((w, i) => (
          <div key={i} style={{ textAlign: 'center', ...caps(s.ar, s.ar ? 10 : 11), color: C.muted }}>{s.tx(w)}</div>
        ))}
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 4 }}>
        {cells.map((d, i) => {
          if (!d) return <div key={`e${i}`} />;
          const on = d === st.selected && (st.listMonth || st.month) === st.month;
          const n = active(st.days[d]);
          return (
            <div
              key={d}
              ref={s.target(`day-${d}`)}
              style={{
                height: s.phone ? 62 : 64, padding: s.phone ? '8px 6px' : '9px 10px', borderRadius: 2,
                background: on ? C.tint : C.surface, border: `1px solid ${on ? C.accentBorder : C.border}`,
              }}
            >
              <div style={{ fontFamily: F.ui, fontSize: 13, fontWeight: 600, color: on ? C.accentSoft : C.ink2 }}>{d}</div>
              {n > 0 && <div style={{ fontFamily: F.ui, fontSize: 11, color: C.accentSoft, marginTop: 6 }}>{n} •</div>}
            </div>
          );
        })}
      </div>
    </div>
  );
}

function ResCard({ r, i, hi, appear = 1 }) {
  const s = useStage();
  const st = STATUS[r.status];
  return (
    <div
      ref={s.target(`card-${i}`)}
      style={{
        background: hi ? '#fff' : C.surface, border: `1px solid ${hi ? C.accentBorder : C.border}`, borderInlineStart: `3px solid ${st.edge}`,
        borderRadius: 4, padding: '13px 16px 12px', marginBottom: 8, opacity: (st.faded ? 0.5 : 1) * appear,
        transform: `translateY(${(1 - appear) * 10}px)`, boxShadow: hi ? '0 6px 18px -10px rgba(10,8,5,.35)' : 'none',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'baseline', gap: 8 }}>
        <span style={{ ...display(s.ar, 17, 400), whiteSpace: 'nowrap' }}>{r.name}</span>
        <span style={{ ...caps(s.ar, 10), color: C.muted, whiteSpace: 'nowrap', flex: 1 }}>
          <bdi>{r.guests} {s.tx(L.guests)}</bdi> · <bdi>{r.table}</bdi>
        </span>
        <span dir="ltr" style={{ fontFamily: F.ui, fontSize: 13, fontWeight: 600, whiteSpace: 'nowrap' }}>{r.time}</span>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginTop: 9, minHeight: 22 }}>
        <Tag tone={st.tone}>{s.tx(st.label)}</Tag>
        <span style={{ flex: 1 }} />
        {st.actions.map((a) => (
          <span key={a} ref={s.target(`card-${i}-${a}`)} style={{ ...caps(s.ar), color: C.accentSoft, padding: '4px 0' }}>{s.tx(L[a])}</span>
        ))}
      </div>
    </div>
  );
}

// ---------------- New reservation drawer ----------------
/** Right-hand panel (400px; phone: almost full width, a dimmed strip stays visible). `open` 0→1. */
export function SideDrawer({ open, width = 400, children }) {
  const s = useStage();
  if (open <= 0) return null;
  const dir = s.ar ? -1 : 1;
  return (
    <div style={{ position: 'absolute', inset: 0, zIndex: 30 }}>
      <div style={{ position: 'absolute', inset: 0, background: C.overlay, opacity: open }} />
      <div
        style={{
          position: 'absolute', top: 0, bottom: 0, insetInlineEnd: 0, width: s.phone ? 'calc(100% - 32px)' : width,
          paddingTop: s.phone ? 44 : 0, background: C.elevated, borderInlineStart: `1px solid ${C.border}`,
          transform: `translateX(${(1 - open) * 100 * dir}%)`, boxShadow: '0 0 40px -10px rgba(10,8,5,.35)',
        }}
      >
        <div style={{ padding: s.phone ? '22px 24px' : '30px 24px' }}>{children}</div>
      </div>
    </div>
  );
}

export function DrawerLabel({ children }) {
  const s = useStage();
  return <div style={{ ...caps(s.ar), color: C.ink, marginBottom: 4 }}>{children}</div>;
}

/** Underline-only input as in the reservation drawer (49px tall, 15px text). */
export function UField({ label, value, placeholder, icon, focus, tid, bold, h = 49, ltr }) {
  const s = useStage();
  const blink = focus && Math.floor(s.frame / 15) % 2 === 0;
  return (
    <div style={{ marginBottom: 22 }}>
      {label && <DrawerLabel>{label}</DrawerLabel>}
      <div
        ref={tid ? s.target(tid) : undefined}
        style={{
          display: 'flex', alignItems: h > 49 ? 'flex-start' : 'center', height: h, paddingTop: h > 49 ? 12 : 0, gap: 8,
          borderBottom: `1px solid ${focus ? C.accentSoft : C.strong}`, boxShadow: focus ? `0 1px 0 ${C.accentSoft}` : 'none',
          fontFamily: F.ui, fontSize: 15, fontWeight: bold ? 600 : 400, color: value ? C.ink : C.muted,
        }}
      >
        <span dir={ltr ? 'ltr' : undefined} style={{ flex: 1, whiteSpace: 'nowrap', overflow: 'hidden', fontFamily: s.ar && !ltr ? F.ar : F.ui, textAlign: s.ar ? 'right' : 'left' }}>
          {value || placeholder}
          {focus && <span style={{ display: 'inline-block', width: 1.5, height: 18, marginInlineStart: 1, verticalAlign: 'middle', background: blink ? C.ink : 'transparent' }} />}
        </span>
        {icon && <Icon name={icon} size={16} style={{ color: C.ink2 }} />}
      </div>
    </div>
  );
}

const TABLES = ['T-1', 'T-2', 'T-3', 'T-4', 'T-5', 'T-6', 'T-7', 'T-8'];

/**
 * st = { open, name, nameFocus, phone, phoneFocus, date, time, timeFocus, party, partyFocus,
 *        tableOpen, table, notes, notesFocus, ready, pressed }
 */
export function NewReservationDrawer({ st }) {
  const s = useStage();
  const options = [s.tx(L.unassigned), ...TABLES];
  return (
    <SideDrawer open={st.open}>
      <div style={{ ...display(s.ar, 24), marginBottom: 26 }}>{s.tx(L.newRes)}</div>
      <UField label={s.tx(L.guestName)} value={st.name} focus={st.nameFocus} tid="res-name" />
      <UField label={s.tx(L.phone)} value={st.phone} focus={st.phoneFocus} tid="res-phone" ltr />
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', columnGap: 16 }}>
        <UField label={s.tx(L.date)} value={st.date} icon="calendar" tid="res-date" ltr />
        <UField label={s.tx(L.time)} value={st.time} icon="clock" focus={st.timeFocus} tid="res-time" bold ltr />
        <UField label={s.tx(L.partySize)} value={st.party} focus={st.partyFocus} tid="res-party" bold ltr />
        <div style={{ position: 'relative' }}>
          <DrawerLabel>{s.tx(L.tableOpt)}</DrawerLabel>
          <div
            ref={s.target('res-table')}
            style={{
              display: 'flex', alignItems: 'center', height: 45, padding: '0 2px', borderBottom: `1px solid ${st.tableOpen > 0.5 ? C.accentSoft : C.strong}`,
              fontSize: 15, color: C.ink,
            }}
          >
            <span style={{ flex: 1 }}>{options[st.table || 0]}</span>
            <Icon name="chevron" size={12} style={{ color: C.ink2 }} />
          </div>
          {st.tableOpen > 0 && (
            <div
              style={{
                position: 'absolute', zIndex: 5, insetInline: 0, top: '100%', marginTop: 2, background: C.elevated, border: `1px solid ${C.strong}`,
                borderRadius: 2, boxShadow: '0 10px 24px -12px rgba(10,8,5,.35)', opacity: st.tableOpen, transform: `translateY(${(1 - st.tableOpen) * -6}px)`,
              }}
            >
              {options.map((o, i) => (
                <div key={o} ref={s.target(`table-opt-${i}`)} style={{ padding: '7px 12px', fontSize: 14, color: i === (st.table || 0) ? C.accentSoft : C.ink, background: i === (st.table || 0) ? C.tint : 'transparent' }}>
                  {o}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
      <UField label={s.tx(L.notes)} value={st.notes} focus={st.notesFocus} tid="res-notes" h={73} />
      <div style={{ display: 'flex', gap: 8, marginTop: 8 }}>
        <Btn size="lg" full>{s.tx(L.cancel)}</Btn>
        <Btn kind={st.ready ? 'primary' : 'disabled'} size="lg" full tid="res-reserve" pressed={st.pressed}>{s.tx(L.reserve)}</Btn>
      </div>
    </SideDrawer>
  );
}
