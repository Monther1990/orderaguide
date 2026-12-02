// admin.curbside.hours — Only take orders during opening hours (same every day / by day), save.
import { Toast } from '../../../ui/kit.jsx';
import { Finger, useStage } from '../../../ui/stage.jsx';
import { CurbsidePage, UnsavedBar } from './screens.jsx';
import { L } from './labels.js';

export default function Hours() {
  const s = useStage();
  const mode = s.after(3, 14) ? 'day' : 'same';
  const focusTid = s.after(2, 24) && !s.after(2, 50) ? 'same-open' : s.after(3, 40) && !s.after(3, 62) ? 'fri-open' : s.after(3, 62) && !s.after(4, 0) ? 'fri-close' : null;
  const hours = {
    on: s.after(1, 16),
    mode,
    same: { open: s.after(2, 30) ? '11:00' : '10:00', close: '23:00' },
    fri: { open: s.after(3, 44) ? '13:00' : '10:00', close: s.after(3, 66) ? '01:00' : '23:00' },
    focusTid,
  };
  const bar = s.after(4, 16) ? 1 - s.prog(4, 16, 10) : s.prog(1, 20, 12);
  const scroll = s.phone ? s.prog(0, 0, 16) * 680 + s.prog(3, 16, 14) * 120 : 0;
  return (
    <>
      <CurbsidePage st={{ hours, hoursFocus: s.after(0, 14) && !s.after(1, 4), scroll }} />
      <UnsavedBar show={bar} pressed={s.after(4, 14) && !s.after(4, 18)} />
      <Toast show={s.prog(4, 20, 10)}>{s.tx(L.saved)}</Toast>
      <Finger
        moves={[
          [0, 30, 'hours-card', false],
          [1, 14, 'hours-switch'],
          [2, 10, 'mode-same'],
          [2, 24, 'same-open'],
          [3, 12, 'mode-day'],
          [3, 40, 'fri-open'],
          [3, 62, 'fri-close'],
          [4, 14, 'save-hours'],
        ]}
      />
    </>
  );
}
