// Re-created Team screens (/staff, Saffron Table UAT demo data). Shared by the team topics.
import { AdminShell } from '../../../ui/AdminShell.jsx';
import { Btn, C, F, PageTabs, Tag, caps, display } from '../../../ui/kit.jsx';
import { useStage } from '../../../ui/stage.jsx';
import { Icon } from '../../../icons.jsx';
import { L } from './labels.js';

const TEAM_TABS = [
  { id: 'members', label: L.tabMembers },
  { id: 'roles', label: L.tabRoles },
];

export function TeamPage({ tab, children, scroll = 0, menuOpen = 0 }) {
  const s = useStage();
  const addBtn = tab === 'members' && (
    <Btn kind="primary" size="lg" tid="add-member" style={{ padding: '0 22px', marginTop: s.phone ? 0 : 34, marginBottom: s.phone ? 22 : 0 }}>
      {s.tx(L.addMember)}
    </Btn>
  );
  return (
    <AdminShell active="team" scroll={scroll} menuOpen={menuOpen}>
      <div style={{ display: 'flex', alignItems: 'flex-start', gap: 16 }}>
        <div style={{ flex: 1, minWidth: 0 }}>
          <h1 style={{ margin: '0 0 14px', ...display(s.ar, s.phone ? 30 : 32) }}>{s.tx(L.team)}</h1>
          <PageTabs tabs={TEAM_TABS} active={tab} />
        </div>
        {!s.phone && addBtn}
      </div>
      {s.phone && addBtn}
      {children}
    </AdminShell>
  );
}

// ---------------- Team members table ----------------
const B = L.branchName;
export const MEMBERS = [
  { id: 'aisha', name: 'Aisha Al Harthi', role: 'manager', branch: B, apps: 'all', seen: ['2 Sept, 11:13', 'PM'], status: 'disabled' },
  { id: 'almundhar', name: 'ALMUNDHAR AL SADRANI', role: 'owner', branch: L.allBranches, mobile: '+968 7000 0000', apps: 'all', seen: ['2 Dec, 05:06', 'PM'], status: 'active', ownerEdit: true },
  { id: 'maha', name: 'Maha Al Farsi', role: 'employee', branch: B, apps: ['room'], seen: ['2 Aug, 08:49', 'AM'], status: 'active' },
  { id: 'monther', name: 'Monther Alsadrani', role: 'owner', branch: L.allBranches, apps: 'all', seen: ['9 Nov, 01:41', 'AM'], status: 'active', self: true },
  { id: 'omar', name: 'Omar Al Balushi', role: 'employee', branch: B, apps: ['pos', 'waiter'], seen: ['8 Aug, 09:17', 'PM'], status: 'active' },
  { id: 'salim', name: 'Salim Al Rawahi', role: 'employee', branch: B, apps: ['kitchen'], seen: ['2 Aug, 08:49', 'AM'], status: 'active' },
];
export const NEW_MEMBER = { id: 'fatma', name: 'Fatma Al Hinai', role: 'employee', branch: B, mobile: '+968 9123 4567', unverified: true, apps: ['waiter', 'room'], seen: ['—', ''], status: 'active' };

const APP_LABEL = { pos: L.appPos, kitchen: L.appKitchen, waiter: L.appWaiter, room: L.appRoom };
const ROLE_LABEL = { owner: L.roleOwner, manager: L.roleManager, employee: L.roleEmployee };

/**
 * st = { focus: rowId, roleMenu: 0..1 (Omar), omarRole, salimDisabled, aishaEnabled, omarApps, newRow: 0..1 }
 */
export function MembersView({ st = {} }) {
  const s = useStage();
  let rows = MEMBERS.map((m) => {
    const r = { ...m };
    if (m.id === 'omar') {
      if (st.omarRole) r.role = st.omarRole;
      if (st.omarApps) r.apps = st.omarApps;
    }
    if (m.id === 'salim' && st.salimDisabled) r.status = 'disabled';
    if (m.id === 'aisha' && st.aishaEnabled) r.status = 'active';
    return r;
  });
  if (st.newRow > 0) rows = [rows[0], rows[1], { ...NEW_MEMBER, fade: st.newRow }, ...rows.slice(2)];
  return s.phone ? <PhoneMembers rows={rows} st={st} /> : <DesktopMembers rows={rows} st={st} />;
}

const muted = (s, size = 11) => ({ ...caps(s.ar, size), color: C.muted });

function StatusTag({ status }) {
  const s = useStage();
  return <Tag tone={status === 'disabled' ? 'red' : 'green'}>{s.tx(status === 'disabled' ? L.disabled : L.active)}</Tag>;
}

function AppsCell({ apps }) {
  const s = useStage();
  if (apps === 'all') return <span style={muted(s)}>{s.tx(L.allApps)}</span>;
  return (
    <span style={{ display: 'inline-flex', flexDirection: 'column', alignItems: 'flex-start', gap: 4 }}>
      {apps.map((a) => (
        <span key={a} style={{ padding: '3px 6px', border: `1px solid ${C.strong}`, borderRadius: 2, ...caps(s.ar, 10), color: C.ink, background: C.elevated }}>{s.tx(APP_LABEL[a])}</span>
      ))}
    </span>
  );
}

/** The role dropdown box on a member row (and its small option menu). */
function RoleBox({ role, open = 0, tid, dim }) {
  const s = useStage();
  const opts = [
    { id: 'employee', label: L.roleEmployee },
    { id: 'owner', label: L.roleOwner, off: true },
    { id: 'manager', label: L.roleManager },
  ];
  return (
    <span style={{ position: 'relative', display: 'inline-block', width: 150, opacity: dim ? 0.55 : 1 }}>
      <span
        ref={tid ? s.target(tid) : undefined}
        style={{ display: 'flex', alignItems: 'center', height: 34, padding: '0 10px', background: C.elevated, border: `1px solid ${open > 0.5 ? C.accentBorder : C.strong}`, borderRadius: 2, ...caps(s.ar), color: C.ink }}
      >
        <span style={{ flex: 1, overflow: 'hidden', whiteSpace: 'nowrap', textOverflow: 'ellipsis' }}>{s.tx(ROLE_LABEL[role])}</span>
        <Icon name="chevron" size={11} style={{ color: C.muted, transform: open > 0.5 ? 'rotate(180deg)' : undefined }} />
      </span>
      {open > 0 && (
        <span style={{ position: 'absolute', zIndex: 20, insetInline: 0, top: '100%', marginTop: 2, background: C.elevated, border: `1px solid ${C.border}`, borderRadius: 2, boxShadow: '0 10px 24px -12px rgba(10,8,5,.35)', padding: 4, opacity: open, transform: `translateY(${(1 - open) * -6}px)` }}>
          {opts.map((o) => {
            const on = o.id === role;
            return (
              <span key={o.id} ref={s.target(`role-opt-${o.id}`)} style={{ display: 'flex', alignItems: 'center', padding: '7px 8px', ...caps(s.ar, 10), color: on ? C.accentSoft : o.off ? 'rgba(10,8,5,.3)' : C.ink2, background: on ? C.tint : 'transparent' }}>
                <span style={{ flex: 1 }}>{s.tx(o.label)}</span>
                {on && <Check color={C.accentSoft} />}
              </span>
            );
          })}
        </span>
      )}
    </span>
  );
}

export function Check({ color = '#fff', size = 10 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 10 10" fill="none" stroke={color} strokeWidth="1.6"><path d="M1.5 5.2l2.2 2.2L8.5 2.6" /></svg>
  );
}

const COLS = [132, 162, 116, 122, 104, 96, 92, 0];

function DesktopMembers({ rows, st }) {
  const s = useStage();
  const heads = [L.colName, L.colRole, L.colBranch, L.colMobile, L.colApps, L.colLastSeen, L.colStatus, null];
  const cell = (i, content, extra) => (
    <div key={i} style={{ flex: COLS[i] ? `0 0 ${COLS[i]}px` : 1, padding: '0 6px', minWidth: 0, ...extra }}>{content}</div>
  );
  return (
    <div style={{ background: C.surface, border: `1px solid ${C.border}`, borderRadius: 4 }}>
      <div style={{ display: 'flex', alignItems: 'center', height: 38, padding: '0 12px', borderBottom: `1px solid ${C.border}` }}>
        {heads.map((h, i) => cell(i, h ? <span style={muted(s)}>{s.tx(h)}</span> : null))}
      </div>
      {rows.map((r, i) => {
        const off = r.status === 'disabled';
        const isEmployee = r.role !== 'owner';
        const actions = r.self ? (
          <span style={{ color: C.muted }}>—</span>
        ) : (
          <span style={{ display: 'inline-flex', gap: 14, alignItems: 'center' }}>
            <span ref={s.target(`edit-${r.id}`)} style={muted(s)}>{s.tx(L.edit)}</span>
            {!r.ownerEdit && (
              <span ref={s.target(`${off ? 'enable' : 'disable'}-${r.id}`)} style={{ ...caps(s.ar), color: off ? C.success : C.accentSoft }}>
                {s.tx(off ? L.enable : L.disable)}
              </span>
            )}
          </span>
        );
        return (
          <div
            key={r.id}
            ref={s.target(`row-${r.id}`)}
            style={{
              position: 'relative', zIndex: st.roleMenu > 0 && r.id === 'omar' ? 5 : undefined,
              display: 'flex', alignItems: 'center', minHeight: 58, padding: '6px 12px',
              borderBottom: i < rows.length - 1 ? `1px solid ${C.border}` : 'none',
              background: st.focus === r.id || r.fade ? C.tint : 'transparent', opacity: r.fade ?? 1,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', flex: 1, opacity: off ? 0.5 : 1 }}>
              {cell(0, <span style={{ fontSize: 13 }}>{r.name}</span>)}
              {cell(1, isEmployee ? <RoleBox role={r.role} open={r.id === 'omar' ? st.roleMenu || 0 : 0} tid={`role-${r.id}`} /> : <Tag tone="green">{s.tx(L.roleOwner)}</Tag>)}
              {cell(2, <span style={{ ...muted(s, 10), lineHeight: 1.5 }}>{s.tx(r.branch)}</span>)}
              {cell(3, r.mobile ? (
                <span style={{ lineHeight: 1.4 }}>
                  <b dir="ltr" style={{ fontSize: 12, fontWeight: 600, unicodeBidi: 'isolate' }}>{r.mobile}</b>
                  <span style={{ display: 'block', ...caps(s.ar, 10), color: r.unverified ? C.muted : C.success }}>{s.tx(r.unverified ? L.notVerified : L.verified)}</span>
                </span>
              ) : <span style={{ color: C.muted }}>—</span>)}
              {cell(4, <AppsCell apps={r.apps} />)}
              {cell(5, <span dir="ltr" style={{ ...muted(s, 10), display: 'inline-block', lineHeight: 1.5, unicodeBidi: 'isolate', fontFamily: F.ui }}>{r.seen[0]}<br />{r.seen[1]}</span>)}
              {cell(6, <StatusTag status={r.status} />)}
            </div>
            {cell(7, actions, { textAlign: 'end', opacity: off ? 0.75 : 1 })}
          </div>
        );
      })}
    </div>
  );
}

function PhoneMembers({ rows, st }) {
  const s = useStage();
  const w = [112, 0, 90];
  const line = `1px solid ${C.border}`;
  const cellBox = (i, content, extra) => (
    <div key={i} style={{ flex: w[i] ? `0 0 ${w[i]}px` : 1, minWidth: 0, padding: '10px 8px', borderInlineStart: i ? line : 'none', display: 'flex', alignItems: 'center', justifyContent: i ? 'center' : 'flex-start', ...extra }}>{content}</div>
  );
  const roleTone = { owner: 'green', manager: 'amber', employee: 'red' };
  return (
    <div style={{ background: C.surface, border: line, borderRadius: 4 }}>
      <div style={{ display: 'flex', borderBottom: line }}>
        {[L.colName, L.colRole, L.colStatus].map((h, i) => cellBox(i, <span style={muted(s)}>{s.tx(h)}</span>, { justifyContent: 'center' }))}
      </div>
      {rows.map((r, i) => {
        const off = r.status === 'disabled';
        return (
          <div key={r.id} ref={s.target(`row-${r.id}`)} style={{ display: 'flex', borderBottom: i < rows.length - 1 ? line : 'none', background: st.focus === r.id || r.fade ? C.tint : 'transparent', opacity: (r.fade ?? 1) * (off ? 0.55 : 1) }}>
            {cellBox(0, (
              <span style={{ lineHeight: 1.35 }}>
                <span style={{ fontSize: 13, display: 'block' }}>{r.name}</span>
                <span style={muted(s, 10)}>{s.tx(r.branch)}</span>
              </span>
            ))}
            {cellBox(1, <span style={{ whiteSpace: 'nowrap', display: 'inline-flex', letterSpacing: 0 }}><Tag tone={roleTone[r.role]}><span style={{ letterSpacing: s.ar ? 0 : '0.06em' }}>{s.tx(ROLE_LABEL[r.role])}</span></Tag></span>)}
            {cellBox(2, <StatusTag status={r.status} />)}
          </div>
        );
      })}
    </div>
  );
}

// ---------------- Drawer + dialog ----------------
/** Team / shift side drawer: 400 px from the inline end on desktop, a sheet from the bottom on phone. */
export function SideSheet({ open, title, sub, closeLabel, closeTid, width = 400, scroll = 0, children }) {
  const s = useStage();
  if (open <= 0) return null;
  const shift = (1 - open) * 100;
  return (
    <div style={{ position: 'absolute', inset: 0, zIndex: 30 }}>
      <div style={{ position: 'absolute', inset: 0, background: C.overlay, opacity: open * 0.6 }} />
      <div
        style={{
          position: 'absolute', top: s.phone ? 40 : 0, bottom: 0, insetInlineEnd: 0, width: s.phone ? '100%' : width,
          background: C.elevated, display: 'flex', flexDirection: 'column', overflow: 'hidden',
          borderRadius: s.phone ? '14px 14px 0 0' : 0, boxShadow: '0 0 40px -10px rgba(10,8,5,.35)',
          transform: s.phone ? `translateY(${shift}%)` : `translateX(${shift * (s.ar ? -1 : 1)}%)`,
        }}
      >
        <div style={{ position: 'relative', zIndex: 2, background: C.elevated, display: 'flex', alignItems: 'flex-start', padding: '22px 24px 10px' }}>
          <div style={{ flex: 1 }}>
            <div style={{ ...display(s.ar, 24) }}>{title}</div>
            {sub && <div style={{ ...caps(s.ar), color: C.muted, marginTop: 10 }}>{sub}</div>}
          </div>
          {closeLabel && <span ref={closeTid ? s.target(closeTid) : undefined} style={{ ...caps(s.ar), color: C.muted, paddingTop: 8 }}>{closeLabel}</span>}
        </div>
        <div style={{ flex: 1, overflow: 'hidden', padding: '8px 24px 0' }}>
          <div style={{ transform: `translateY(${-scroll}px)`, paddingBottom: 30 }}>{children}</div>
        </div>
      </div>
    </div>
  );
}

/** Centred confirmation dialog. `open` is 0→1. */
export function Dialog({ open, title, children, buttons }) {
  const s = useStage();
  if (open <= 0) return null;
  return (
    <div style={{ position: 'absolute', inset: 0, zIndex: 40, display: 'grid', placeItems: 'center' }}>
      <div style={{ position: 'absolute', inset: 0, background: C.overlay, opacity: open * 0.6 }} />
      <div style={{ position: 'relative', width: s.phone ? 342 : 440, background: C.elevated, borderRadius: 4, padding: '24px 24px 20px', boxShadow: '0 20px 50px -20px rgba(10,8,5,.45)', opacity: open, transform: `translateY(${(1 - open) * 14}px)` }}>
        <div style={{ ...display(s.ar, 24, 400), marginBottom: 10 }}>{title}</div>
        {children}
        <div style={{ display: 'flex', gap: 10, marginTop: 20 }}>{buttons}</div>
      </div>
    </div>
  );
}

const fLabel = (s) => ({ ...caps(s.ar), color: C.ink, marginBottom: 2 });
const fHelp = (s, upper = true) =>
  upper ? { ...caps(s.ar), color: C.muted, lineHeight: 1.55, marginTop: 6 } : { fontFamily: s.ar ? F.ar : F.ui, fontSize: 11, color: C.muted, lineHeight: 1.55, marginTop: 6 };

function Caret({ on }) {
  const s = useStage();
  if (!on) return null;
  const blink = Math.floor(s.frame / 15) % 2 === 0;
  return <span style={{ display: 'inline-block', width: 1.5, height: 18, marginInlineStart: 1, verticalAlign: 'middle', background: blink ? C.ink : 'transparent' }} />;
}

function DInput({ value, placeholder, focus, tid, ltr, spaced, style }) {
  const s = useStage();
  return (
    <div ref={tid ? s.target(tid) : undefined} style={{ display: 'flex', alignItems: 'center', height: 46, padding: '0 2px', borderBottom: `1px solid ${focus ? C.accentSoft : C.strong}`, fontSize: 15, color: value ? C.ink : 'rgba(10,8,5,.35)', letterSpacing: spaced && !value ? '0.3em' : spaced ? '0.2em' : 0, ...style }}>
      <span dir={ltr ? 'ltr' : undefined} style={{ whiteSpace: 'nowrap', overflow: 'hidden', unicodeBidi: 'isolate' }}>{value || placeholder}<Caret on={focus} /></span>
    </div>
  );
}

function DSelect({ value, tid, open = 0, options = [], chosen = -1, optionTid }) {
  const s = useStage();
  return (
    <div style={{ position: 'relative' }}>
      <div ref={tid ? s.target(tid) : undefined} style={{ display: 'flex', alignItems: 'center', height: 44, padding: '0 4px', background: C.elevated, borderBottom: `1px solid ${open > 0.5 ? C.accentSoft : C.strong}`, fontSize: 15 }}>
        <span style={{ flex: 1 }}>{value}</span>
        <Icon name="chevron" size={12} style={{ color: C.ink2 }} />
      </div>
      {open > 0 && (
        <div style={{ position: 'absolute', zIndex: 20, insetInline: 0, top: '100%', marginTop: 2, background: C.elevated, border: `1px solid ${C.strong}`, borderRadius: 2, boxShadow: '0 10px 24px -12px rgba(10,8,5,.35)', opacity: open }}>
          {options.map((o, i) => (
            <div key={i} ref={optionTid ? s.target(`${optionTid}-${i}`) : undefined} style={{ padding: '10px 12px', fontSize: 14, color: i === chosen ? C.accentSoft : C.ink, background: i === chosen ? C.tint : 'transparent' }}>{o}</div>
          ))}
        </div>
      )}
    </div>
  );
}

function Group({ label, extra, help, helpUpper = true, children, mb = 22 }) {
  const s = useStage();
  return (
    <div style={{ marginBottom: mb }}>
      <div style={fLabel(s)}>{label}{extra && <span style={{ color: C.muted, textTransform: 'uppercase' }}> · {extra}</span>}</div>
      {children}
      {help && <div style={fHelp(s, helpUpper)}>{help}</div>}
    </div>
  );
}

function AppRow({ label, on, tid }) {
  const s = useStage();
  return (
    <div ref={tid ? s.target(tid) : undefined} style={{ display: 'flex', alignItems: 'center', gap: 12, height: 44, padding: '0 12px', marginBottom: 8, borderRadius: 4, border: `1px solid ${on ? C.accentSoft : C.border}`, background: on ? 'rgba(181,38,38,0.08)' : 'transparent', fontSize: 14 }}>
      <span style={{ width: 18, height: 18, borderRadius: 3, display: 'grid', placeItems: 'center', background: on ? C.accent : C.elevated, border: on ? 'none' : `1.5px solid ${C.strong}` }}>
        {on && <Check />}
      </span>
      {label}
    </div>
  );
}

/**
 * Add / edit member drawer content.
 * st = { mode, open, scroll, name, nameFocus, email, emailFocus, roleOpen, role, mobile, mobileFocus, password,
 *        copied, passcode, passcodeFocus, apps:{pos,kitchen,waiter,room}, scopeOpen, scope, hourly, hourlyFocus,
 *        salary, salaryFocus, ready, pressed }
 */
export function MemberDrawer({ st }) {
  const s = useStage();
  const edit = st.mode === 'edit';
  const apps = st.apps || { pos: true, kitchen: true, waiter: true, room: true };
  const scopes = [L.scopeBoth, L.scopeTables, L.scopeCurbside];
  return (
    <SideSheet open={st.open} title={s.tx(edit ? L.editTitle : L.addMember)} scroll={st.scroll}>
      <Group label={s.tx(L.fName)}>
        <DInput value={st.name} focus={st.nameFocus} tid="m-name" />
      </Group>
      {!edit && (
        <Group label={s.tx(L.fEmail)}>
          <DInput value={st.email} focus={st.emailFocus} tid="m-email" ltr />
        </Group>
      )}
      {!edit && (
        <Group label={s.tx(L.fRole)}>
          <DSelect value={s.tx(st.role === 'manager' ? L.roleManager : L.roleEmployee)} tid="m-role" open={st.roleOpen} options={[s.tx(L.roleManager), s.tx(L.roleEmployee)]} chosen={st.role === 'manager' ? 0 : 1} optionTid="m-role-opt" />
        </Group>
      )}
      <Group label={s.tx(L.fMobile)} extra={s.tx(L.fMobileOpt)} help={s.tx(L.mobileHint)}>
        <div dir="ltr" style={{ display: 'flex', gap: 8 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, width: 96, height: 46, borderBottom: `1px solid ${C.strong}`, fontSize: 15 }}>
            <span style={{ color: C.muted, paddingInlineStart: 6 }}>+</span><b style={{ fontWeight: 600 }}>968</b>
          </div>
          <DInput value={st.mobile} placeholder="9300 0120" focus={st.mobileFocus} tid="m-mobile" ltr style={{ flex: 1 }} />
        </div>
      </Group>
      <Group label={s.tx(edit ? L.fNewPassword : L.fPassword)} help={s.tx(L.pwHint)}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <DInput value={st.password} tid="m-password" ltr style={{ flex: s.phone ? 1 : '0 0 192px', minWidth: 0 }} />
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={C.ink2} strokeWidth="1.5" style={{ flex: 'none' }}><path d="M2 12s3.6-6.5 10-6.5S22 12 22 12s-3.6 6.5-10 6.5S2 12 2 12z" /><circle cx="12" cy="12" r="3" /></svg>
          <span ref={s.target('m-generate')} style={{ fontSize: 13, color: C.ink2 }}>{s.tx(L.generate)}</span>
          <span ref={s.target('m-copy')} style={{ fontSize: 13, color: st.copied ? C.success : st.password ? C.ink2 : 'rgba(10,8,5,.3)' }}>{s.tx(st.copied ? L.copied : L.copy)}</span>
        </div>
      </Group>
      <Group label={s.tx(edit ? L.fNewPasscode : L.fPasscode)} help={s.tx(L.pinHint)}>
        <DInput value={st.passcode} placeholder={s.tx(L.passcodePh)} focus={st.passcodeFocus} tid="m-passcode" spaced ltr />
        {edit && (
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8, height: 32, padding: '0 12px', marginTop: 12, border: `1px solid ${C.success}`, borderRadius: 2, ...caps(s.ar, 10), color: C.success }}>
            <span style={{ width: 6, height: 6, borderRadius: '50%', background: C.success }} />{s.tx(L.passcodeActive)}
          </span>
        )}
      </Group>
      <Group label={<>{s.tx(L.fBranch)} <span style={{ color: C.accentSoft }}>*</span></>} help={s.tx(L.branchHint)} helpUpper={false}>
        <DSelect value={s.tx(L.branchName)} tid="m-branch" />
      </Group>
      <Group label={s.tx(L.fAppAccess)}>
        <div style={{ ...fHelp(s), marginTop: 0, marginBottom: 8 }}>{s.tx(L.appAccessHint)}</div>
        <AppRow label={s.tx(L.appPos)} on={apps.pos} tid="m-app-pos" />
        <AppRow label={s.tx(L.appKitchen)} on={apps.kitchen} tid="m-app-kitchen" />
        <AppRow label={s.tx(L.appWaiter)} on={apps.waiter} tid="m-app-waiter" />
        <AppRow label={s.tx(L.appRoom)} on={apps.room} tid="m-app-room" />
      </Group>
      {apps.waiter && (
        <Group label={s.tx(L.fWaiterScope)}>
          <div style={{ ...fHelp(s), marginTop: 0, marginBottom: 4 }}>{s.tx(L.waiterScopeHint)}</div>
          <DSelect value={s.tx(scopes[st.scope || 0])} tid="m-scope" open={st.scopeOpen} options={scopes.map((o) => s.tx(o))} chosen={st.scope || 0} optionTid="m-scope-opt" />
        </Group>
      )}
      <Group label={s.tx(L.fCommission)}>
        <div style={{ ...fHelp(s), marginTop: 0 }}>{s.tx(L.commissionHint)}</div>
        <DInput placeholder="0" />
      </Group>
      <div style={{ display: 'flex', gap: 16 }}>
        <div style={{ flex: 1 }}><div style={fLabel(s)}>{s.tx(L.fHourly)}</div><DInput value={st.hourly} placeholder="0.000" focus={st.hourlyFocus} tid="m-hourly" ltr /></div>
        <div style={{ flex: 1 }}><div style={fLabel(s)}>{s.tx(L.fSalary)}</div><DInput value={st.salary} placeholder="0.000" focus={st.salaryFocus} tid="m-salary" ltr /></div>
      </div>
      <div style={{ ...fHelp(s, false), marginBottom: 22 }}>{s.tx(L.payHint)}</div>
      <div style={{ display: 'flex', gap: 14 }}>
        <Btn kind="outline" size="lg" style={{ flex: 1, color: C.ink }}>{s.tx(L.cancel)}</Btn>
        <Btn kind={st.ready ? 'primary' : 'disabled'} size="lg" tid="m-submit" pressed={st.pressed} style={{ flex: 1 }}>{s.tx(edit ? L.save : L.add)}</Btn>
      </div>
    </SideSheet>
  );
}

/** "Sign-in details saved" dialog shown after a member is added. */
export function SavedDialog({ open, copied }) {
  const s = useStage();
  const line = (label, value) => (
    <div style={{ display: 'flex', alignItems: 'baseline', gap: 12, padding: '8px 0', borderBottom: `1px solid ${C.border}` }}>
      <span style={{ ...caps(s.ar), color: C.muted, width: s.ar ? 110 : 90 }}>{label}</span>
      <b dir="ltr" style={{ fontSize: 14, fontWeight: 600, unicodeBidi: 'isolate' }}>{value}</b>
    </div>
  );
  return (
    <Dialog
      open={open}
      title={s.tx(L.savedTitle)}
      buttons={[
        <Btn key="c" kind="outline" size="lg" tid="d-copy" style={{ flex: 1.4, color: copied ? C.success : C.ink }}>{s.tx(copied ? L.copied : L.copyBoth)}</Btn>,
        <Btn key="d" kind="primary" size="lg" tid="d-done" style={{ flex: 1 }}>{s.tx(L.done)}</Btn>,
      ]}
    >
      <div style={{ fontSize: 13, color: C.ink2, lineHeight: 1.6, marginBottom: 10 }}>{s.tx(L.savedBody)}</div>
      {line(s.tx(L.fEmail), 'fatma@saffrontable.om')}
      {line(s.tx(L.password), PASSWORD)}
    </Dialog>
  );
}
export const PASSWORD = 'Kt7m-Rq42-Xa';

/** Role change confirmation (Omar → Branch manager). */
export function RoleDialog({ open }) {
  const s = useStage();
  return (
    <Dialog
      open={open}
      title={s.tx(L.changeRoleTitle)}
      buttons={[
        <Btn key="c" kind="outline" size="lg" style={{ flex: 1, color: C.ink }}>{s.tx(L.cancel)}</Btn>,
        <Btn key="o" kind="primary" size="lg" tid="d-change-role" style={{ flex: 1 }}>{s.tx(L.changeRole)}</Btn>,
      ]}
    >
      <div style={{ fontSize: 13, color: C.ink2, lineHeight: 1.6 }}>{s.tx(L.changeRoleBody)}</div>
    </Dialog>
  );
}

// ---------------- Roles & permissions ----------------
export const MODULES = [
  { group: 'money', id: 'dashboard', icon: 'dashboard', label: L.modDashboard, takings: true, levels: ['none', 'shown'], hints: { none: L.hDashboardNone, shown: L.hDashboardView } },
  { group: 'money', id: 'reports', icon: 'report', label: L.modReports, takings: true, levels: ['none', 'shown'], hints: { none: L.hReportsNone, shown: L.hReportsView } },
  { group: 'money', id: 'shifts', icon: 'clock', label: L.modShifts, takings: true, levels: ['none', 'view', 'full'], hints: { none: L.hShiftsNone, view: L.hShiftsView, full: L.hShiftsFull } },
  { group: 'money', id: 'refunds', icon: 'refund', label: L.modRefunds, levels: ['none', 'view', 'full'], hints: { none: L.hRefundsNone, full: L.hRefundsFull } },
  { group: 'money', id: 'credit', icon: 'card', label: L.modCredit, levels: ['view', 'full'], hints: { full: L.hCreditFull } },
  { group: 'ops', id: 'inventory', icon: 'box', label: L.modInventory, levels: ['none', 'view', 'full'], hints: { full: L.hInventoryFull } },
  { group: 'ops', id: 'menu', icon: 'dish', label: L.modMenu, levels: ['view', 'full'], hints: { full: L.hMenuFull } },
  { group: 'ops', id: 'tables', icon: 'table', label: L.modTables, levels: ['view', 'full'], hints: { full: L.hTablesFull } },
  { group: 'ops', id: 'reservations', icon: 'calendar', label: L.modReservations, levels: ['none', 'view', 'full'], hints: { full: L.hReservationsFull } },
  { group: 'people', id: 'team', icon: 'team', label: L.modTeam, levels: ['none', 'full'], hints: { full: L.hTeamFull } },
  { group: 'people', id: 'feedback', icon: 'star', label: L.modFeedback, levels: ['none', 'shown'], hints: { shown: L.hFeedbackView } },
];
const GROUPS = [['money', L.groupMoney], ['ops', L.groupOps], ['people', L.groupPeople]];
const LVL = { none: L.lvlNone, view: L.lvlView, full: L.lvlFull, shown: L.lvlShown };
const DOT = { none: '#d98a8a', view: '#d9a55e', full: C.success, shown: C.success };

/** Levels for a preset ('full' | 'ops'), with optional per-module overrides. */
export function levelsFor(preset, over = {}) {
  const out = {};
  for (const m of MODULES) out[m.id] = m.levels[m.levels.length - 1];
  if (preset === 'ops') Object.assign(out, { dashboard: 'none', reports: 'none', shifts: 'none', refunds: 'none' });
  return { ...out, ...over };
}

function Segmented({ mod, value, focus }) {
  const s = useStage();
  return (
    <span style={{ display: 'inline-flex', padding: 3, gap: 2, background: C.base, border: `1px solid ${focus ? C.accentBorder : C.border}`, borderRadius: 999, flex: 'none' }}>
      {mod.levels.map((l) => {
        const on = l === value;
        return (
          <span key={l} ref={s.target(`lvl-${mod.id}-${l}`)} style={{ display: 'inline-flex', alignItems: 'center', gap: 6, height: 26, padding: '0 10px', borderRadius: 999, fontSize: 11, fontFamily: s.ar ? F.ar : F.ui, color: on ? C.ink : C.ink2, background: on ? 'rgba(45,106,79,0.18)' : 'transparent', border: `1px solid ${on ? 'rgba(45,106,79,0.45)' : 'transparent'}`, whiteSpace: 'nowrap' }}>
            <span style={{ width: 5, height: 5, borderRadius: '50%', background: DOT[l] }} />
            {s.tx(LVL[l])}
          </span>
        );
      })}
    </span>
  );
}

function Card({ children, style, tid }) {
  const s = useStage();
  return <div ref={tid ? s.target(tid) : undefined} style={{ background: C.surface, border: `1px solid ${C.border}`, borderRadius: 4, ...style }}>{children}</div>;
}

/** st = { preset, levels, focusMod, focusLegend, focusPresets } */
export function RolesView({ st }) {
  const s = useStage();
  const lv = st.levels;
  const n = { full: 0, view: 0, none: 0 };
  for (const m of MODULES) n[lv[m.id] === 'shown' ? 'full' : lv[m.id]]++;
  const legend = (
    <span ref={s.target('legend')} style={{ display: 'inline-flex', gap: 10, fontSize: 10, color: C.ink2, fontFamily: s.ar ? F.ar : F.ui, padding: '2px 4px', borderRadius: 2, background: st.focusLegend ? C.tint : 'transparent' }}>
      {[['full', L.sumFull], ['view', L.sumView], ['none', L.sumNone]].map(([k, lab]) => (
        <span key={k} style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
          <span style={{ width: 6, height: 6, borderRadius: '50%', background: k === 'full' ? C.success : k === 'view' ? C.warning : C.accent }} />
          {n[k]} {s.tx(lab)}
        </span>
      ))}
    </span>
  );
  const presets = [['full', L.presetFull, L.presetFullHint], ['ops', L.presetOps, L.presetOpsHint], ['inv', L.presetInv, L.presetInvHint]];
  const groupHead = (t) => <div style={{ ...caps(s.ar), color: C.muted, margin: '22px 0 10px' }}>{t}</div>;
  return (
    <div style={{ maxWidth: s.phone ? undefined : 920 }}>
      <Card style={{ borderInlineStart: `3px solid ${C.accent}`, padding: s.phone ? '14px 16px' : '16px 22px' }}>
        <div style={{ display: 'flex', alignItems: s.phone ? 'flex-start' : 'center', flexDirection: s.phone ? 'column' : 'row', gap: 8, marginBottom: 10 }}>
          <span style={{ flex: 1 }}><Tag tone="amber">{s.tx(L.managerTag)}</Tag></span>
          {legend}
        </div>
        <div style={{ fontSize: 13, color: C.ink2, lineHeight: 1.6 }}>{s.tx(L.accIntro)}</div>
      </Card>
      <div style={{ ...caps(s.ar), color: C.muted, margin: '24px 0 10px' }}>{s.tx(L.presets)}</div>
      <div ref={s.target('presets')} style={{ display: 'grid', gridTemplateColumns: s.phone ? '1fr' : 'repeat(3, 1fr)', gap: s.phone ? 8 : 11 }}>
        {presets.map(([id, t, h]) => {
          const on = st.preset === id;
          return (
            <div key={id} ref={s.target(`preset-${id}`)} style={{ padding: s.phone ? '12px 14px' : '16px 16px', minHeight: s.phone ? 0 : 98, borderRadius: 4, border: `1px solid ${on ? C.accentSoft : C.border}`, background: on ? 'rgba(181,38,38,0.08)' : C.surface }}>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: 8 }}>
                <span style={{ flex: 1, ...display(s.ar, 20, 400), color: on ? C.accentSoft : C.ink }}>{s.tx(t)}</span>
                {on && <span style={{ ...caps(s.ar, 10), color: C.accentSoft }}>{s.tx(L.current)}</span>}
              </div>
              <div style={{ fontSize: 11, color: C.ink2, lineHeight: 1.5, marginTop: 6 }}>{s.tx(h)}</div>
            </div>
          );
        })}
      </div>
      {GROUPS.map(([g, title]) => (
        <div key={g}>
          {groupHead(s.tx(title))}
          <Card>
            {MODULES.filter((m) => m.group === g).map((m, i, arr) => {
              const v = lv[m.id];
              const hint = m.hints[v] || m.hints.full || m.hints.shown;
              return (
                <div key={m.id} ref={s.target(`mod-${m.id}`)} style={{ display: 'flex', flexDirection: s.phone ? 'column' : 'row', alignItems: s.phone ? 'flex-start' : 'center', gap: s.phone ? 10 : 14, padding: s.phone ? '14px 14px' : '0 16px', minHeight: s.phone ? 0 : 76, borderBottom: i < arr.length - 1 ? `1px solid ${C.border}` : 'none', background: st.focusMod === m.id ? C.tint : 'transparent' }}>
                  <div style={{ display: 'flex', gap: 14, flex: 1, minWidth: 0 }}>
                    <Icon name={m.icon} size={20} style={{ color: C.accentSoft, flex: 'none', marginTop: 2 }} />
                    <div style={{ minWidth: 0 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                        <span style={{ fontSize: 15 }}>{s.tx(m.label)}</span>
                        {m.takings && <span style={{ fontSize: 10, color: C.accentSoft, border: `1px solid ${C.accentBorder}`, borderRadius: 999, padding: '2px 8px' }}>{s.tx(L.showsTakings)}</span>}
                      </div>
                      <div style={{ fontSize: 11, color: C.muted, marginTop: 4, lineHeight: 1.45 }}>{s.tx(hint)}</div>
                    </div>
                  </div>
                  <Segmented mod={m} value={v} focus={st.focusMod === m.id} />
                </div>
              );
            })}
          </Card>
        </div>
      ))}
      <div style={{ display: 'grid', gridTemplateColumns: s.phone ? '1fr' : '1fr 1fr', gap: 12, marginTop: 24 }}>
        <Card tid="owner-only" style={{ padding: '18px 20px', background: st.focusOwner ? 'rgba(139,26,26,0.04)' : C.surface, borderColor: st.focusOwner ? C.accentBorder : C.border }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, ...caps(s.ar), color: C.ink2 }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="5" y="10" width="14" height="10" rx="1.5" /><path d="M8 10V7a4 4 0 0 1 8 0v3" /></svg>
            {s.tx(L.ownerOnly)}
          </div>
          <div style={{ fontSize: 11, color: C.ink2, margin: '8px 0 12px' }}>{s.tx(L.ownerOnlyHint)}</div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
            {[['chart', L.chipAnalytics], ['receipt', L.chipExpenses], ['star', L.chipPerformance], ['scale', L.chipAccounting], ['tag', L.chipOffers], ['gift', L.chipLoyalty], ['zone', L.chipZones], ['settings', L.chipSettings]].map(([ic, t]) => (
              <span key={ic} style={{ display: 'inline-flex', alignItems: 'center', gap: 5, height: 24, padding: '0 9px', border: `1px solid ${C.strong}`, borderRadius: 999, fontSize: 11, color: C.ink2 }}>
                <Icon name={ic} size={12} />{s.tx(t)}
              </span>
            ))}
          </div>
        </Card>
        <Card style={{ padding: '18px 20px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, ...caps(s.ar), color: C.success }}>
            <span style={{ width: 7, height: 7, borderRadius: '50%', background: C.success }} />{s.tx(L.neverAffected)}
          </div>
          <div style={{ fontSize: 13, color: C.ink2, lineHeight: 1.6, marginTop: 10 }}>{s.tx(L.neverAffectedHint)}</div>
        </Card>
      </div>
    </div>
  );
}

/** Bar that appears once something on Roles & permissions is changed. `show` is 0→1. */
export function UnsavedBar({ show, pressed }) {
  const s = useStage();
  if (show <= 0) return null;
  return (
    <div style={{ position: 'absolute', zIndex: 25, bottom: 0, insetInlineEnd: 0, insetInlineStart: s.phone ? 0 : 240, display: 'flex', alignItems: 'center', gap: 10, padding: s.phone ? '12px 16px 22px' : '14px 40px', background: C.elevated, borderTop: `1px solid ${C.border}`, boxShadow: '0 -10px 30px -18px rgba(10,8,5,.4)', opacity: show, transform: `translateY(${(1 - show) * 30}px)` }}>
      <span style={{ flex: 1, ...caps(s.ar), color: C.ink2 }}>{s.tx(L.unsaved)}</span>
      <Btn kind="outline" tid="discard">{s.tx(L.discard)}</Btn>
      <Btn kind="primary" tid="save-access" pressed={pressed}>{s.tx(L.saveAccess)}</Btn>
    </div>
  );
}
