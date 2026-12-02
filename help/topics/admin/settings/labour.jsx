// admin.settings.labour — Billing & tax → How do you record labour? (Team vs expense).
import { Finger, useStage } from '../../../ui/stage.jsx';
import { BillingTab, SaveBar, SettingsPage, saveFlow } from './screens.jsx';

export default function Labour() {
  const s = useStage();
  const ph = s.phone;
  const scroll = s.prog(0, 6, 22) * (ph ? 780 : 400) + s.prog(1, 0, 14) * (ph ? 120 : 0);
  const sv = saveFlow(s, 4, 50);
  const show = s.prog(3, 18, 12) * (1 - sv.gone);
  return (
    <>
      <SettingsPage tab="billing" scroll={scroll} dirty={show > 0.5 ? 'billing' : null}>
        <BillingTab st={{ labour: s.after(3, 16) ? 'expense' : 'team' }} />
      </SettingsPage>
      <SaveBar n={1} show={show} saving={sv.saving} pressed={sv.pressed} />
      <Finger
        moves={[
          [0, 40, 'labour-team', false],
          [1, 14, 'labour-team', false],
          [1, 40, 'labour-expense', false],
          [2, 14, 'labour-team', false],
          [3, 14, 'labour-expense'],
          [4, 14, 'labour-note', false],
          [4, 50, 'save-changes'],
        ]}
      />
    </>
  );
}
