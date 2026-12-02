// admin.settings.ordering — Guest ordering: QR ordering on/off, online payment, pay-first.
import { Finger, useStage } from '../../../ui/stage.jsx';
import { OrderingTab, RestaurantTab, SaveBar, SettingsPage, saveFlow } from './screens.jsx';

export default function Ordering() {
  const s = useStage();
  const ph = s.phone;
  const onTab = s.after(0, 26);
  const scroll = ph ? s.prog(3, 0, 16) * 330 : s.prog(3, 0, 16) * 60;
  const qr = s.after(2, 0) ? s.prog(2, 16, 8) : 1 - s.prog(1, 18, 8);
  const sv = saveFlow(s, 5);
  // Switching QR off and on again leaves nothing to save; pay-first is the real change.
  const show = s.after(2, 16) ? s.prog(4, 20, 12) * (1 - sv.gone) : s.prog(1, 20, 12);
  return (
    <>
      <SettingsPage tab={onTab ? 'ordering' : 'restaurant'} strip="ordering" scroll={scroll} dirty={show > 0.5 ? 'ordering' : null}>
        {onTab ? <OrderingTab st={{ qr, payFirst: 1 - s.prog(4, 18, 8) }} /> : <RestaurantTab />}
      </SettingsPage>
      <SaveBar n={1} show={show} saving={sv.saving} pressed={sv.pressed} />
      <Finger
        moves={[
          [0, 24, 'tab-ordering'],
          [1, 16, 'sw-qr'],
          [1, 46, 'qr-warn', false],
          [2, 14, 'sw-qr'],
          [3, 24, 'sw-pay', false],
          [4, 16, 'sw-payfirst'],
          [5, 16, 'save-changes'],
        ]}
      />
    </>
  );
}
