// admin.settings.kitchen — Kitchen: how orders reach the kitchen, ticket timers, special room.
import { Finger, useStage } from '../../../ui/stage.jsx';
import { KitchenTab, RestaurantTab, SaveBar, SettingsPage, saveFlow } from './screens.jsx';

export default function Kitchen() {
  const s = useStage();
  const ph = s.phone;
  const onTab = s.after(0, 26);
  const scroll = s.prog(2, 0, 14) * (ph ? 330 : 0) + s.prog(3, 0, 16) * (ph ? 400 : 300) + s.prog(4, 0, 16) * (ph ? 330 : 250);
  const warn = s.after(3, 22) ? s.typed('10', 3, 24, 8) : '7';
  const crit = s.after(3, 52) ? s.typed('20', 3, 54, 8) : '15';
  const n = [s.after(3, 24), s.after(3, 54), s.after(4, 22)].filter(Boolean).length;
  const sv = saveFlow(s, 5);
  const show = s.prog(3, 26, 12) * (1 - sv.gone);
  const st = {
    warn,
    crit,
    warnFocus: s.after(3, 20) && !s.after(3, 50),
    critFocus: s.after(3, 50) && !s.after(4, 0),
    hlNote: s.after(2, 16) && !s.after(3, 0),
    room: s.after(4, 22) ? 'printer' : 'both',
  };
  return (
    <>
      <SettingsPage tab={onTab ? 'kitchen' : 'restaurant'} strip="kitchen" scroll={onTab ? scroll : 0} dirty={show > 0.5 ? 'kitchen' : null}>
        {onTab ? <KitchenTab st={st} /> : <RestaurantTab />}
      </SettingsPage>
      <SaveBar n={Math.max(n, 1)} show={show} saving={sv.saving} pressed={sv.pressed} />
      <Finger
        moves={[
          [0, 24, 'tab-kitchen'],
          [1, 14, 'k-screen', false],
          [1, 40, 'k-both', false],
          [1, 66, 'k-printer', false],
          [2, 18, 'k-note', false],
          [3, 20, 'k-warn'],
          [3, 50, 'k-crit'],
          [4, 20, 'r-printer'],
          [5, 16, 'save-changes'],
        ]}
      />
    </>
  );
}
