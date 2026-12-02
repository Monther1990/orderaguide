// admin.settings.ordering-hours — Guest ordering → Ordering hours (same every day / by day, past midnight).
import { Finger, useStage } from '../../../ui/stage.jsx';
import { OrderingTab, RestaurantTab, SaveBar, SettingsPage, saveFlow } from './screens.jsx';

export default function OrderingHours() {
  const s = useStage();
  const ph = s.phone;
  const onTab = s.after(0, 26);
  const scroll = s.prog(0, 34, 18) * (ph ? 840 : 470) + s.prog(1, 30, 16) * (ph ? 0 : 130) + s.prog(3, 20, 16) * (ph ? 160 : 220);
  const from = s.after(2, 16) ? s.typed('11:00', 2, 18, 10) : '12:00';
  const to = s.after(2, 62) ? s.typed('23:30', 2, 64, 10) : '23:00';
  const byDay = s.after(3, 16);
  const days = {};
  if (byDay) {
    for (let i = 0; i < 7; i++) days[i] = { from: '11:00', to: '23:30' };
    if (s.after(3, 52)) days[6] = { closed: 0 };
    else days[6].closed = 1;
    if (s.after(4, 16)) days[4] = { from: '11:00', to: s.typed('02:00', 4, 18, 10), toFocus: !s.after(4, 56) };
  }
  const n = [s.after(1, 16), s.after(2, 18), s.after(2, 64), byDay, s.after(3, 52), s.after(4, 18)].filter(Boolean).length;
  const sv = saveFlow(s, 5);
  const show = s.prog(1, 18, 12) * (1 - sv.gone);
  const st = {
    hours: s.prog(1, 16, 10),
    from,
    to,
    fromFocus: s.after(2, 14) && !s.after(2, 60),
    toFocus: s.after(2, 60) && !s.after(3, 0),
    byDay,
    days,
  };
  return (
    <>
      <SettingsPage tab={onTab ? 'ordering' : 'restaurant'} strip="ordering" scroll={onTab ? scroll : 0} dirty={show > 0.5 ? 'ordering' : null}>
        {onTab ? <OrderingTab st={st} /> : <RestaurantTab />}
      </SettingsPage>
      <SaveBar n={Math.max(n, 1)} show={show} saving={sv.saving} pressed={sv.pressed} />
      <Finger
        moves={[
          [0, 24, 'tab-ordering'],
          [0, 60, 'sw-hours', false],
          [1, 14, 'sw-hours'],
          [2, 14, 'day-from-0'],
          [2, 60, 'day-to-0'],
          [3, 14, 'hours-mode-1'],
          [3, 50, 'day-open-6'],
          [4, 16, 'day-to-4'],
          [4, 58, 'midnight-note', false],
          [5, 16, 'save-changes'],
        ]}
      />
    </>
  );
}
