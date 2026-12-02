// admin.settings.printing — Printing: where tickets print, receipts, split bills, waiter handhelds.
import { Finger, useStage } from '../../../ui/stage.jsx';
import { PrintingTab, RestaurantTab, SaveBar, SettingsPage, saveFlow } from './screens.jsx';

export default function Printing() {
  const s = useStage();
  const ph = s.phone;
  const onTab = s.after(0, 26);
  const scroll = s.prog(1, 0, 14) * (ph ? 300 : 0) + s.prog(3, 0, 16) * (ph ? 420 : 330) + s.prog(5, 0, 16) * (ph ? 280 : 200);
  const qr = s.after(2, 52) ? 1 : s.after(1, 26) ? 0 : 1;
  const sv = saveFlow(s, 6);
  const n = [s.after(3, 26), s.after(4, 40)].filter(Boolean).length;
  // Kitchen-only on the QR row and back again leaves nothing to save.
  const show = s.after(2, 52) ? s.prog(3, 28, 12) * (1 - sv.gone) : s.prog(1, 28, 12);
  const st = {
    routes: { till: 1, qr, waiter: 1 },
    receipt: s.prog(3, 26, 8),
    splitOpen: s.after(4, 40) ? 0 : s.prog(4, 16, 8),
    split: s.after(4, 40) ? 1 : 0,
  };
  return (
    <>
      <SettingsPage tab={onTab ? 'printing' : 'restaurant'} strip="printing" scroll={onTab ? scroll : 0} dirty={show > 0.5 ? 'printing' : null}>
        {onTab ? <PrintingTab st={st} /> : <RestaurantTab />}
      </SettingsPage>
      <SaveBar n={Math.max(n, 1)} show={show} saving={sv.saving} pressed={sv.pressed} />
      <Finger
        moves={[
          [0, 24, 'tab-printing'],
          [1, 24, 'seg-qr-0'],
          [2, 14, 'no-kds-warn', false],
          [2, 50, 'seg-qr-1'],
          [3, 24, 'sw-receipt'],
          [4, 14, 'split'],
          [4, 38, 'split-opt-1'],
          [5, 24, 'sw-sunmi', false],
          [5, 48, 'sw-kot', false],
          [6, 16, 'save-changes'],
        ]}
      />
    </>
  );
}
