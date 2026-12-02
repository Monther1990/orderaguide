// Re-created Curbside QR screens (Saffron Table UAT demo data). Shared by the curbside topics.
import { AdminShell } from '../../../ui/AdminShell.jsx';
import { Btn, C, F, Field, Label, Select, caps, display } from '../../../ui/kit.jsx';
import { useStage } from '../../../ui/stage.jsx';
import { CountChip, DlgBtn, FakeQr, Modal, PageHead, Segmented, Switch } from '../tables/parts.jsx';
import { L } from './labels.js';

export const MOUJ = { id: 'mouj', name: 'Al Mouj Pickup Bay', branch: L.branch, slug: 'f2b28fb1ad9fd04d1c83a0f5f7f7a5dd6be53fd5' };
export const LOT2 = { id: 'lot2', name: 'Parking Lot 2', branch: L.allBranches, slug: '7c41e0a9b3d25f8e6a1c09d4b7e3f2a8c5d6e1f0' };

/**
 * Whole page. st = {
 *   codes: [{...code, on, appear, rename}], countOn, countFocus, stepFocus (1-3), cardFocus,
 *   hours: { on, mode, fri: {open, close}, focus }, hoursFocus, scroll, pressedNew
 * }
 */
export function CurbsidePage({ st = {} }) {
  const s = useStage();
  const codes = st.codes || [{ ...MOUJ, on: true }];
  return (
    <AdminShell active="curbside" scroll={st.scroll || 0}>
      <PageHead title={s.tx(L.title)}>
        <Btn kind="primary" size="lg" tid="new-code" pressed={st.pressedNew} style={{ padding: '0 20px' }}>{s.tx(L.newCode)}</Btn>
      </PageHead>
      <Steps focus={st.stepFocus} />
      <div style={{ display: 'flex', flexDirection: s.phone ? 'column' : 'row', gap: s.phone ? 28 : 32, alignItems: 'flex-start', marginTop: s.phone ? 22 : 26 }}>
        <section style={{ flex: 1, minWidth: 0, width: s.phone ? '100%' : undefined }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
            <span style={{ ...display(s.ar, 20, 400) }}>{s.tx(L.yourCodes)}</span>
            <CountChip n={codes.length} />
          </div>
          <CountBox on={st.countOn} focus={st.countFocus} />
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {codes.map((c, i) => (
              <CodeCard key={c.id} c={c} first={i === 0} countOn={st.countOn} focus={st.cardFocus === c.id} />
            ))}
          </div>
        </section>
        <HoursCard h={st.hours || {}} focus={st.hoursFocus} />
      </div>
    </AdminShell>
  );
}

function Steps({ focus }) {
  const s = useStage();
  const steps = [L.step1, L.step2, L.step3];
  return (
    <div style={{ display: 'flex', flexDirection: s.phone ? 'column' : 'row', gap: s.phone ? 10 : 24, marginTop: s.phone ? -4 : -8 }}>
      {steps.map((t, i) => (
        <div
          key={i}
          ref={s.target(`how-${i + 1}`)}
          style={{
            flex: 1, display: 'flex', gap: 10, alignItems: 'flex-start', padding: '4px 6px', margin: '-4px -6px', borderRadius: 4,
            background: focus === i + 1 ? C.tint : 'transparent', transition: 'none',
          }}
        >
          <span style={{ flex: 'none', width: 24, height: 24, borderRadius: '50%', border: `1px solid ${C.accentBorder}`, display: 'grid', placeItems: 'center', fontFamily: F.display, fontSize: 14, color: C.accentSoft }}>{i + 1}</span>
          <span style={{ fontSize: 13, color: C.ink2, lineHeight: 1.5, paddingTop: 2 }}>{s.tx(t)}</span>
        </div>
      ))}
    </div>
  );
}

function CountBox({ on, focus }) {
  const s = useStage();
  return (
    <div
      ref={s.target('count-visits')}
      style={{
        display: 'flex', alignItems: 'flex-start', gap: 16, padding: '12px 16px', background: C.surface,
        border: `1px solid ${focus ? C.accentBorder : C.border}`, boxShadow: focus ? `0 0 0 3px ${C.tint}` : 'none', borderRadius: 2, marginBottom: 12,
      }}
    >
      <div style={{ flex: 1 }}>
        <div style={{ fontSize: 13, marginBottom: 4 }}>{s.tx(L.countVisits)}</div>
        <div style={{ fontSize: 12, color: C.ink2, opacity: 0.85, lineHeight: 1.55 }}>{s.tx(L.countVisitsHelp)}</div>
      </div>
      <Switch on={on} tid="count-switch" />
    </div>
  );
}

function CodeCard({ c, first, countOn, focus }) {
  const s = useStage();
  const p = first ? '' : `-${c.id}`;
  const btn = (key, label, tid) => (
    <span key={key} ref={s.target(tid)} style={{ flex: 1, minWidth: s.phone ? '50%' : 0, height: 44, display: 'grid', placeItems: 'center', fontSize: 11, color: C.ink2, fontFamily: s.ar ? F.ar : F.ui, borderInlineStart: `1px solid ${C.border}`, borderTop: s.phone ? `1px solid ${C.border}` : 'none', boxSizing: 'border-box' }}>
      {s.tx(label)}
    </span>
  );
  return (
    <article
      ref={s.target(`card${p}`)}
      style={{
        background: C.surface, borderRadius: 4, border: `1px solid ${focus ? C.accentBorder : C.border}`, boxShadow: focus ? `0 0 0 3px ${C.tint}` : 'none',
        borderInlineStart: c.on ? `3px solid ${C.accent}` : `1px solid ${C.border}`, opacity: (c.appear ?? 1) * (c.on ? 1 : 0.85), overflow: 'hidden',
      }}
    >
      <div style={{ display: 'flex', gap: 14, padding: '16px 16px 12px', filter: c.on ? 'none' : 'grayscale(1)' }}>
        <span ref={s.target(`thumb${p}`)} style={{ flex: 'none', border: `1px solid ${C.border}`, background: '#fff', padding: 4, lineHeight: 0 }}>
          <FakeQr size={s.phone ? 62 : 68} seed={`curb-${c.id}`} />
        </span>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div ref={s.target(`name${p}`)} style={{ ...display(s.ar, 22, 400), lineHeight: 1.15 }}>{c.rename || c.name}</div>
          <div style={{ ...caps(s.ar, 10), color: C.muted, marginTop: 4 }}>{s.tx(c.branch)}</div>
          <div ref={s.target(`status${p}`)} style={{ display: 'inline-flex', alignItems: 'center', gap: 6, marginTop: 8, fontSize: 11, color: c.on ? C.success : C.muted }}>
            <span style={{ width: 8, height: 8, borderRadius: '50%', background: c.on ? C.success : C.muted, boxShadow: `0 0 0 3px ${c.on ? C.successTint : 'rgba(10,8,5,.08)'}` }} />
            {s.tx(c.on ? L.live : L.paused)}
          </div>
        </div>
        <Switch on={c.on} tid={`switch${p}`} />
      </div>
      {countOn > 0 && (
        <div ref={s.target(`stats${p}`)} style={{ display: 'flex', alignItems: 'baseline', gap: 18, padding: '0 16px 12px', opacity: countOn }}>
          <span><b style={{ fontFamily: F.display, fontSize: 26, fontWeight: 400 }}>{c.visits ?? 0}</b> <span style={{ ...caps(s.ar, 10), color: C.muted }}>{s.tx(L.visits)}</span></span>
          <span><b style={{ fontFamily: F.display, fontSize: 26, fontWeight: 400 }}>{c.paid ?? 0}</b> <span style={{ ...caps(s.ar, 10), color: C.muted }}>{s.tx(L.paidOrders)}</span></span>
          <span style={{ flex: 1, textAlign: 'end', ...caps(s.ar, 10), color: C.muted }}>{s.tx(L.since)}</span>
        </div>
      )}
      <div ref={s.target(`link${p}`)} dir="ltr" style={{ margin: '0 16px 16px', padding: '8px 12px', border: `1px dashed ${C.strong}`, borderRadius: 2, fontSize: 12, color: C.accentSoft, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
        ordera-omcode.com/menu/pickup/{c.slug}…
      </div>
      <div style={{ display: 'flex', flexWrap: s.phone ? 'wrap' : 'nowrap', borderTop: s.phone ? 'none' : `1px solid ${C.border}`, marginInlineStart: -1 }}>
        {btn('q', L.qrPrint, `qrprint${p}`)}
        {btn('c', L.copyLink, `copy${p}`)}
        {btn('r', L.rename, `rename${p}`)}
        {s.phone && <span style={{ flex: 1, minWidth: '50%', height: 44, background: 'rgba(10,8,5,0.08)', borderTop: `1px solid ${C.border}`, borderInlineStart: `1px solid ${C.border}` }} />}
      </div>
    </article>
  );
}

function TimeBox({ v, tid, focus }) {
  const s = useStage();
  return (
    <span ref={tid ? s.target(tid) : undefined} dir="ltr" style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: 60, height: 30, border: `1px solid ${focus ? C.accentSoft : C.strong}`, borderRadius: 2, background: C.elevated, fontSize: 13, fontFamily: F.ui }}>
      {v}
    </span>
  );
}

const DAY_TIMES = { open: '10:00', close: '23:00' };

/** h = { on, mode: 'same'|'day', same: {open, close}, fri: {open, close}, focusTid } */
function HoursCard({ h, focus }) {
  const s = useStage();
  const times = (o, tidp) => (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
      <TimeBox v={o.open} tid={tidp && `${tidp}-open`} focus={h.focusTid === `${tidp}-open`} />
      <span style={{ color: C.muted }}>—</span>
      <TimeBox v={o.close} tid={tidp && `${tidp}-close`} focus={h.focusTid === `${tidp}-close`} />
    </span>
  );
  return (
    <aside
      ref={s.target('hours-card')}
      style={{
        width: s.phone ? '100%' : 380, boxSizing: 'border-box', flex: 'none', padding: '18px 20px', background: C.surface, borderRadius: 4,
        border: `1px solid ${focus ? C.accentBorder : C.border}`, boxShadow: focus ? `0 0 0 3px ${C.tint}` : 'none',
      }}
    >
      <div style={{ ...display(s.ar, 20, 400), marginBottom: 14 }}>{s.tx(L.hoursTitle)}</div>
      <div style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 13 }}>{s.tx(L.hoursEnable)}</div>
          {!h.on && <div style={{ fontSize: 12, color: C.muted, lineHeight: 1.55, marginTop: 4 }}>{s.tx(L.hoursHint)}</div>}
        </div>
        <Switch on={h.on} tid="hours-switch" />
      </div>
      {h.on && (
        <div style={{ marginTop: 14 }}>
          <Segmented items={[{ id: 'same', label: L.same }, { id: 'day', label: L.perDay }]} active={h.mode || 'same'} tidPrefix="mode" full height={34} style={{ marginBottom: 12 }} />
          {(h.mode || 'same') === 'same' ? (
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
              <span style={{ flex: 1, fontSize: 13 }}>{s.tx(L.everyDay)}</span>
              {times(h.same || DAY_TIMES, 'same')}
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6, marginBottom: 10 }}>
              {L.days.map((d, i) => {
                const fri = i === 6;
                return (
                  <div key={d.en} style={{ display: 'flex', alignItems: 'center', gap: 8, minHeight: 32 }}>
                    <span style={{ flex: 1, fontSize: 13 }}>{s.tx(d)}</span>
                    <Switch on style={{ transform: 'scale(0.8)' }} />
                    {times(fri ? h.fri || DAY_TIMES : DAY_TIMES, fri ? 'fri' : null)}
                  </div>
                );
              })}
            </div>
          )}
          <div style={{ fontSize: 11, color: C.muted, lineHeight: 1.5 }}>{s.tx(L.overnight)}</div>
        </div>
      )}
      <div style={{ fontSize: 12, color: C.muted, lineHeight: 1.55, borderTop: `1px solid ${C.border}`, marginTop: 14, paddingTop: 12 }}>{s.tx(L.hoursShared)}</div>
    </aside>
  );
}

/** “Unsaved changes” bar that slides up from the bottom. show 0→1 */
export function UnsavedBar({ show, pressed }) {
  const s = useStage();
  if (show <= 0) return null;
  return (
    <div
      style={{
        position: 'absolute', zIndex: 30, bottom: 0, insetInlineStart: s.phone ? 0 : 240, insetInlineEnd: 0, display: 'flex', alignItems: 'center', gap: 10,
        padding: s.phone ? '12px 16px' : '14px 40px', background: C.elevated, borderTop: `1px solid ${C.border}`, boxShadow: '0 -8px 24px -16px rgba(10,8,5,.4)',
        transform: `translateY(${(1 - show) * 100}%)`,
      }}
    >
      <span style={{ flex: 1, fontSize: 13 }}>{s.tx(L.unsaved)}</span>
      <Btn kind="ghost" style={{ color: C.ink2 }}>{s.tx(L.cancel)}</Btn>
      <Btn kind="primary" tid="save-hours" pressed={pressed} style={{ padding: '0 18px' }}>{s.tx(L.saveHours)}</Btn>
    </div>
  );
}

// ---------------- dialogs ----------------

/** st = { open, label, focus, pressed } */
export function NewCodeDialog({ st }) {
  const s = useStage();
  return (
    <Modal open={st.open} kind="center">
      <div style={{ ...display(s.ar, 24, 400), marginBottom: 18 }}>{s.tx(L.newTitle)}</div>
      <Field label={s.tx(L.labelOpt)} value={st.label} placeholder={s.tx(L.labelPh)} focus={st.focus} tid="nc-label" />
      <Select label={s.tx(L.branchLabel)} value={s.tx(L.allBranches)} />
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginTop: 4 }}>
        <DlgBtn primary tid="nc-create" pressed={st.pressed}>{s.tx(L.createShowQr)}</DlgBtn>
        <DlgBtn tid="nc-close">{s.tx(L.close)}</DlgBtn>
      </div>
    </Modal>
  );
}

/** st = { open, code, pressed: 'png'|'print'|'copy'|'share'|'close' } */
export function QrPrintDialog({ st }) {
  const s = useStage();
  const c = st.code || MOUJ;
  return (
    <Modal open={st.open} kind="center">
      <div style={{ ...display(s.ar, 24, 400), marginBottom: 14 }}>{c.name}</div>
      <div style={{ display: 'flex', justifyContent: 'center' }}>
        <FakeQr size={s.phone ? 190 : 210} seed={`curb-${c.id}`} pad={8} />
      </div>
      <div dir="ltr" style={{ ...caps(false, 10), color: C.accentSoft, background: C.surface, border: `1px solid ${C.border}`, borderRadius: 2, padding: '8px 10px', margin: '12px 0 16px', textAlign: 'center', lineHeight: 1.6, wordBreak: 'break-all' }}>
        https://ordera-omcode.com/menu/pickup/{c.slug}
      </div>
      <div style={{ display: 'flex', gap: 8, marginBottom: 8 }}>
        <DlgBtn primary tid="qp-png" pressed={st.pressed === 'png'}>{s.tx(L.downloadPng)}</DlgBtn>
        <DlgBtn tid="qp-print" pressed={st.pressed === 'print'}>{s.tx(L.print)}</DlgBtn>
      </div>
      <div style={{ display: 'flex', gap: 8, marginBottom: 12 }}>
        <DlgBtn tid="qp-copy" pressed={st.pressed === 'copy'}>{s.tx(L.copyLink)}</DlgBtn>
        <DlgBtn tid="qp-share" pressed={st.pressed === 'share'}>{s.tx(L.share)}</DlgBtn>
      </div>
      <DlgBtn tid="qp-close" pressed={st.pressed === 'close'}>{s.tx(L.close)}</DlgBtn>
    </Modal>
  );
}

/** st = { open, value, focus, pressed } */
export function RenameDialog({ st }) {
  const s = useStage();
  return (
    <Modal open={st.open} kind="center" width={440} pad={22}>
      <div style={{ textAlign: 'center' }}>
        <div style={{ ...display(s.ar, 24, 400) }}>{s.tx({ en: `Rename ${MOUJ.name}`, ar: `إعادة تسمية ${MOUJ.name}` })}</div>
        <div style={{ fontSize: 13, color: C.ink2, margin: '8px 0 14px', lineHeight: 1.5 }}>{s.tx(L.renameBody)}</div>
      </div>
      <Field value={st.value} placeholder={s.tx(L.labelPh)} focus={st.focus} tid="rn-input" />
      <div style={{ display: 'flex', gap: 8 }}>
        <DlgBtn tid="rn-cancel">{s.tx(L.cancel)}</DlgBtn>
        <DlgBtn primary tid="rn-save" pressed={st.pressed}>{s.tx(L.save)}</DlgBtn>
      </div>
    </Modal>
  );
}

export { Label };
