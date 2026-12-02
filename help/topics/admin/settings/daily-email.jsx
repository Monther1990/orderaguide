// admin.settings.daily-email — Inventory & daily email → the 01:00 sales & stock email.
import { Finger, useStage } from '../../../ui/stage.jsx';
import { InventoryTab, RestaurantTab, SaveBar, SettingsPage, saveFlow } from './screens.jsx';

export default function DailyEmail() {
  const s = useStage();
  const onTab = s.after(0, 26);
  const scroll = s.phone ? s.prog(0, 40, 16) * 380 + s.prog(1, 30, 14) * 200 - s.prog(4, 0, 14) * 200 : s.prog(1, 30, 14) * 60;
  // Pick the language that matches the app language being shown.
  const pick = s.ar ? 0 : 1;
  const lang = s.after(2, 18) ? pick : 1 - pick;
  const n = [s.after(1, 16), s.after(2, 18)].filter(Boolean).length;
  const sv = saveFlow(s, 5);
  const show = s.prog(1, 18, 12) * (1 - sv.gone);
  return (
    <>
      <SettingsPage tab={onTab ? 'inventory' : 'restaurant'} strip="inventory" scroll={onTab ? scroll : 0} dirty={show > 0.5 ? 'inventory' : null}>
        {onTab ? <InventoryTab st={{ daily: s.prog(1, 16, 10), lang, testPressed: s.after(3, 16) && !s.after(3, 24) }} /> : <RestaurantTab />}
      </SettingsPage>
      <SaveBar n={Math.max(n, 1)} show={show} saving={sv.saving} pressed={sv.pressed} />
      <Finger
        moves={[
          [0, 24, 'tab-inventory'],
          [0, 64, 'sw-daily', false],
          [1, 14, 'sw-daily'],
          [2, 16, `lang-${pick}`],
          [3, 16, 'send-test'],
          [4, 20, 'row-daily', false],
          [5, 16, 'save-changes'],
        ]}
      />
    </>
  );
}
