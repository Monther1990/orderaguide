// Re-created Setup guide (/onboarding): progress bar, centred 560px column, six steps + finish.
// Step 1 is from the live screen; steps 2–6 and the finish screen follow the app's own text.
import { AdminShell } from '../../../ui/AdminShell.jsx';
import { Btn, C, F, Field, Label, Select, caps, display } from '../../../ui/kit.jsx';
import { useStage } from '../../../ui/stage.jsx';
import { DlgBtn } from '../tables/parts.jsx';
import { L } from './labels.js';

/** Frame. progress 0→1 (fill of the top bar); enter 0→1 slides the step in. */
export function SetupPage({ progress = 0, enter = 1, scroll = 0, children }) {
  const s = useStage();
  const dir = s.ar ? -1 : 1;
  return (
    <AdminShell active="onboarding" scroll={scroll}>
      <div style={{ position: 'absolute', top: scroll, insetInline: 0, height: 3, background: C.border }}>
        <div style={{ height: '100%', width: `${progress * 100}%`, background: C.accent }} />
      </div>
      <div style={{ maxWidth: 560, margin: '0 auto', opacity: enter, transform: `translateX(${(1 - enter) * 24 * dir}px)`, paddingTop: s.phone ? 12 : 0 }}>
        {children}
      </div>
    </AdminShell>
  );
}

export function StepHead({ n, title, blurb }) {
  const s = useStage();
  const cap = { en: `Step ${n} of 6 · ${L.stepNames[n - 1].en}`, ar: `الخطوة ${n} من 6 · ${L.stepNames[n - 1].ar}` };
  return (
    <div style={{ marginBottom: 18 }}>
      <div ref={s.target('ob-caption')} style={{ ...caps(s.ar, 10), color: C.muted }}>{s.tx(cap)}</div>
      <h1 style={{ margin: '8px 0 6px', ...display(s.ar, 32) }}>{title}</h1>
      <div style={{ fontSize: 14, color: C.ink2, lineHeight: 1.55 }}>{blurb}</div>
    </div>
  );
}

/** Footer: primary (full or shared) + optional Skip for now, then a small Back link. */
export function StepFooter({ primary, primaryTid = 'ob-primary', skip, skipLabel = L.skip, back, pressed }) {
  const s = useStage();
  return (
    <div style={{ marginTop: 8 }}>
      <div style={{ display: 'flex', gap: 10 }}>
        <DlgBtn primary tid={primaryTid} pressed={pressed}>{s.tx(primary)}</DlgBtn>
        {skip && <DlgBtn tid="ob-skip">{s.tx(skipLabel)}</DlgBtn>}
      </div>
      {back && <div style={{ ...caps(s.ar), color: C.muted, marginTop: 14 }}>{s.tx(L.back)}</div>}
    </div>
  );
}

const half = { flex: 1, minWidth: 0, marginBottom: 14 };
const row = { display: 'flex', gap: 16 };

/** Underline field whose value is Arabic (right-to-left) while the label stays where the page puts it. */
export function ArField({ label, value, placeholder, focus, tid }) {
  const s = useStage();
  return (
    <div style={{ marginBottom: 14 }}>
      <Label>{label}</Label>
      <div ref={tid ? s.target(tid) : undefined} dir="rtl" style={{ display: 'flex', alignItems: 'center', height: 40, padding: '0 6px', fontFamily: F.ar, fontSize: 15, color: value ? C.ink : C.muted, borderBottom: `1px solid ${focus ? C.accentSoft : C.strong}`, boxShadow: focus ? `0 1px 0 ${C.accentSoft}` : 'none' }}>
        {value || placeholder}
        {focus && <span style={{ width: 1.5, height: 18, marginInlineStart: 1, background: Math.floor(s.frame / 15) % 2 ? 'transparent' : C.ink }} />}
      </div>
    </div>
  );
}

function LogoTile({ uploaded }) {
  return (
    <span style={{ width: 56, height: 56, borderRadius: 4, border: `1px solid ${C.border}`, background: uploaded ? C.ink : C.elevated, display: 'grid', placeItems: 'center', flex: 'none' }}>
      {uploaded ? (
        <span style={{ fontFamily: F.display, fontSize: 22, color: '#e9c46a', letterSpacing: '0.04em' }}>ST</span>
      ) : (
        <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke={C.accent} strokeWidth="1.3"><path d="M4 17h16M6 17l-1-8 4 3 3-6 3 6 4-3-1 8" /></svg>
      )}
    </span>
  );
}

/** Step 1. st = { uploading, uploaded, email, emailFocus, phone, phoneFocus, cr, crFocus, helpFocus, nameFocus, pressed } */
export function WelcomeStep({ st = {} }) {
  const s = useStage();
  return (
    <>
      <StepHead n={1} title={s.tx(L.welcome)} blurb={s.tx(L.welcomeBlurb)} />
      <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 16 }}>
        <LogoTile uploaded={st.uploaded} />
        <Btn size="lg" tid="ob-upload" pressed={st.pressedUpload} style={{ padding: '0 24px', minWidth: 143 }}>{s.tx(st.uploading ? L.uploading : L.uploadLogo)}</Btn>
      </div>
      <div ref={s.target('ob-names')} style={{ borderRadius: 2, boxShadow: st.nameFocus ? `0 0 0 6px ${C.tint}` : 'none', background: st.nameFocus ? C.tint : 'transparent' }}>
        <Field label={s.tx(L.restaurantName)} value="Saffron Table UAT" tid="ob-name" style={{ marginBottom: 14 }} />
        <ArField label={s.tx(L.nameArabic)} value="مائدة الزعفران التجريبية" tid="ob-namear" />
      </div>
      <div style={row}>
        <Field label={s.tx(L.businessEmail)} value={st.email} placeholder={L.emailPh.en} focus={st.emailFocus} tid="ob-email" style={half} dirLtr />
        <Field label={s.tx(L.contactNumber)} value={st.phone} placeholder={L.phonePh.en} focus={st.phoneFocus} tid="ob-phone" style={half} dirLtr />
      </div>
      <Field label={s.tx(L.location)} value="Al Mouj, Muscat, Oman" tid="ob-location" style={{ marginBottom: 14 }} />
      <div style={{ ...row, flexDirection: s.phone ? 'column' : 'row', gap: s.phone ? 0 : 16 }}>
        <Field label={s.tx(L.crNumber)} value={st.cr} placeholder="1234567" focus={st.crFocus} tid="ob-cr" style={half} dirLtr />
        <Field label={s.tx(L.vatNumber)} placeholder="OM1100xxxxxx" tid="ob-vat" style={half} dirLtr />
      </div>
      <div ref={s.target('ob-help')} style={{ fontSize: 11, color: C.muted, lineHeight: 1.55, marginTop: -4, marginBottom: 18, padding: st.helpFocus ? '4px 6px' : '4px 0', background: st.helpFocus ? C.tint : 'transparent', borderRadius: 2 }}>
        {s.tx(L.regHint)}
      </div>
      <StepFooter primary={L.continue} primaryTid="ob-continue" pressed={st.pressed} />
    </>
  );
}

/** Step 2. st = { branch, focus, pressedAdd, pressed } */
export function BranchesStep({ st = {} }) {
  const s = useStage();
  return (
    <>
      <StepHead n={2} title={s.tx(L.branchesTitle)} blurb={s.tx(L.branchesBlurb)} />
      <div style={{ display: 'flex', gap: 12, alignItems: 'flex-end', marginBottom: 22 }}>
        <Field label={s.tx(L.branchName)} value={st.branch} placeholder={s.tx(L.branchNamePh)} focus={st.focus} tid="ob-branch" style={{ flex: 1, marginBottom: 0 }} />
        <Btn size="lg" tid="ob-add" pressed={st.pressedAdd} style={{ padding: '0 22px' }}>{s.tx(L.add)}</Btn>
      </div>
      <StepFooter primary={L.continue} primaryTid="ob-continue" skip back pressed={st.pressed} />
    </>
  );
}

/** Step 3. st = { many, manyFocus, seats, seatsFocus, pressed } */
export function TablesStep({ st = {} }) {
  const s = useStage();
  const n = parseInt(st.many || '0', 10) || 0;
  return (
    <>
      <StepHead n={3} title={s.tx(L.tablesTitle)} blurb={s.tx(L.tablesBlurb)} />
      <div style={row}>
        <Field label={s.tx(L.howManyTables)} value={st.many} focus={st.manyFocus} tid="ob-howmany" style={half} dirLtr />
        <Field label={s.tx(L.namePrefix)} value="T-" tid="ob-prefix" style={half} dirLtr />
        <Field label={s.tx(L.seatsEach)} value={st.seats} focus={st.seatsFocus} tid="ob-seats" style={half} dirLtr />
      </div>
      <div ref={s.target('ob-preview')} style={{ ...caps(s.ar, 10), color: C.muted, marginBottom: 22 }}>
        {s.tx(L.preview)} <span dir="ltr">{n > 1 ? 'T-1, T-2 …' : n === 1 ? 'T-1' : 'T-1, T-2 …'}</span>
      </div>
      <StepFooter primary={L.createTables} primaryTid="ob-create" skip back pressed={st.pressed} />
    </>
  );
}

/** Step 4. st = { cat, catFocus, catAr, catArFocus, dishes: [{name, price, focus}], extra, pressed, pressedAnother } */
export function MenuStep({ st = {} }) {
  const s = useStage();
  const dishes = st.dishes || [{}, {}, {}];
  return (
    <>
      <StepHead n={4} title={s.tx(L.menuTitle)} blurb={s.tx(L.menuBlurb)} />
      <div style={row}>
        <Field label={s.tx(L.category)} value={st.cat} placeholder={s.tx(L.categoryPh)} focus={st.catFocus} tid="ob-cat" style={half} />
        <div style={half}><ArField label={s.tx(L.categoryAr)} value={st.catAr} focus={st.catArFocus} tid="ob-catar" /></div>
      </div>
      <Label>{s.tx(L.dishes)}</Label>
      {dishes.map((d, i) => (
        <div key={i} style={{ display: 'flex', gap: 12, opacity: d.appear ?? 1 }}>
          <Field value={d.name} placeholder={`${s.tx(L.dishN)} ${i + 1}`} focus={d.focus === 'name'} tid={`ob-dish-${i}`} style={{ flex: 1, marginBottom: 8 }} />
          <Field value={d.price} placeholder="0.000" focus={d.focus === 'price'} tid={`ob-price-${i}`} style={{ width: 96, marginBottom: 8 }} dirLtr />
        </div>
      ))}
      <Btn kind="accent" size="sm" tid="ob-another" pressed={st.pressedAnother} style={{ margin: '6px 0 20px' }}>{s.tx(L.anotherDish)}</Btn>
      <StepFooter primary={L.saveContinue} primaryTid="ob-save" skip back pressed={st.pressed} />
    </>
  );
}

/** Step 5. st = { tax, taxFocus, service, serviceFocus, payFirst, pin, pinFocus, pressed } */
export function MoneyStep({ st = {} }) {
  const s = useStage();
  const card = (id, title, body, on) => (
    <div ref={s.target(`ob-${id}`)} style={{ flex: 1, padding: '12px 14px', borderRadius: 4, background: on ? C.tint : C.elevated, border: `1px solid ${on ? C.accentBorder : C.border}` }}>
      <div style={{ fontSize: 13, fontWeight: 600, color: on ? C.accent : C.ink, marginBottom: 4 }}>{s.tx(title)}</div>
      <div style={{ fontSize: 11.5, color: C.ink2, lineHeight: 1.5 }}>{s.tx(body)}</div>
    </div>
  );
  return (
    <>
      <StepHead n={5} title={s.tx(L.moneyTitle)} blurb={s.tx(L.moneyBlurb)} />
      <div style={row}>
        <Field label={s.tx(L.currency)} value="OMR" style={half} dirLtr />
        <Field label={s.tx(L.taxPct)} value={st.tax} focus={st.taxFocus} tid="ob-tax" style={half} dirLtr />
        <Field label={s.tx(L.servicePct)} value={st.service} focus={st.serviceFocus} tid="ob-service" style={half} dirLtr />
      </div>
      <div style={{ marginBottom: 14 }}>
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 10, fontSize: 13 }}>
          <span style={{ width: 16, height: 16, borderRadius: 3, border: `1.5px solid ${C.ink}`, background: C.ink, display: 'grid', placeItems: 'center' }}>
            <svg width="10" height="10" viewBox="0 0 10 10" fill="none" stroke="#fff" strokeWidth="1.8"><path d="M1.5 5.2l2.2 2.2L8.5 2.6" /></svg>
          </span>
          {s.tx(L.allowTips)}
        </span>
      </div>
      <Label>{s.tx(L.qrQuestion)}</Label>
      <div style={{ display: 'flex', flexDirection: s.phone ? 'column' : 'row', gap: 10, marginBottom: 16 }}>
        {card('straight', L.sendStraight, L.sendStraightBody, !st.payFirst)}
        {card('payfirst', L.payFirst, L.payFirstBody, st.payFirst)}
      </div>
      <Label>{s.tx(L.managerPasscode)} <span style={{ textTransform: 'none', letterSpacing: 0 }}>· {s.tx(L.digits46)}</span></Label>
      <Field value={st.pin} placeholder={s.tx(L.pinPh)} focus={st.pinFocus} tid="ob-pin" style={{ marginBottom: 6, maxWidth: 220 }} dirLtr />
      <div style={{ fontSize: 11, color: C.muted, lineHeight: 1.55, marginBottom: 18 }}>{s.tx(L.pinHint)}</div>
      <StepFooter primary={L.saveContinue} primaryTid="ob-save" skip back pressed={st.pressed} />
    </>
  );
}

/** Step 6. st = { name, nameFocus, roleOpen, role, email, emailFocus, pw, pwFocus, outletFocus, added, pressedAdd, pressed } */
export function TeamStep({ st = {} }) {
  const s = useStage();
  return (
    <>
      <StepHead n={6} title={s.tx(L.teamTitle)} blurb={s.tx(L.teamBlurb)} />
      <div style={row}>
        <Field label={s.tx(L.name)} value={st.name} focus={st.nameFocus} tid="ob-tname" style={half} />
        <Select
          label={s.tx(L.role)}
          value={s.tx(st.role ? L.roleStaff : L.roleManager)}
          tid="ob-role"
          open={st.roleOpen || 0}
          options={[s.tx(L.roleManager), s.tx(L.roleStaff)]}
          chosen={st.role ? 1 : 0}
          optionTid="ob-role-opt"
          style={{ ...half, marginTop: 0 }}
        />
      </div>
      <div style={row}>
        <Field label={s.tx(L.email)} value={st.email} focus={st.emailFocus} tid="ob-temail" style={half} dirLtr />
        <Field label={s.tx(L.tempPassword)} value={st.pw} focus={st.pwFocus} tid="ob-tpw" style={half} dirLtr />
      </div>
      <Select label={s.tx(L.whichOutlet)} value={s.tx(L.allOutlets)} tid="ob-outlet" style={{ marginBottom: 6, maxWidth: s.phone ? undefined : 272 }} />
      <div ref={s.target('ob-outlet-hint')} style={{ fontSize: 11, color: C.muted, lineHeight: 1.55, marginBottom: 14, padding: st.outletFocus ? '4px 6px' : '4px 0', background: st.outletFocus ? C.tint : 'transparent', borderRadius: 2 }}>{s.tx(L.allOutletsHint)}</div>
      <Btn size="lg" tid="ob-addmember" pressed={st.pressedAdd} style={{ padding: '0 22px', marginBottom: 12 }}>{s.tx(L.addTeamMember)}</Btn>
      {st.added > 0 && (
        <div ref={s.target('ob-member')} style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 13, marginBottom: 12, opacity: st.added }}>
          <span style={{ color: C.success, fontWeight: 700 }}>✓</span>
          Omar Said · <span style={{ color: C.muted }}>{s.tx(L.roleStaff)}</span>
        </div>
      )}
      <StepFooter primary={L.finishSetup} primaryTid="ob-finish" skip skipLabel={L.skipFinish} back pressed={st.pressed} />
    </>
  );
}

/** Finish screen with the checklist. st = { pressed } */
export function FinishStep({ st = {} }) {
  const s = useStage();
  const lines = [L.dishesOnMenu, L.tablesWithQr, L.pinSet, L.teamInvited];
  return (
    <>
      <h1 style={{ margin: '0 0 8px', ...display(s.ar, 32) }}>{s.tx(L.ready)}</h1>
      <div style={{ fontSize: 14, color: C.ink2, lineHeight: 1.55, marginBottom: 20 }}>{s.tx(L.readyBody)}</div>
      <div ref={s.target('ob-checklist')} style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 24 }}>
        {lines.map((l) => (
          <div key={l.en} style={{ display: 'flex', gap: 10, alignItems: 'center', fontSize: 14 }}>
            <span style={{ width: 20, height: 20, borderRadius: '50%', background: C.successTint, color: C.success, display: 'grid', placeItems: 'center', fontSize: 12, fontWeight: 700 }}>✓</span>
            {s.tx(l)}
          </div>
        ))}
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        <DlgBtn primary tid="ob-download" pressed={st.pressed}>{s.tx(L.downloadQrs)}</DlgBtn>
        <DlgBtn tid="ob-dashboard">{s.tx(L.goDashboard)}</DlgBtn>
      </div>
    </>
  );
}
