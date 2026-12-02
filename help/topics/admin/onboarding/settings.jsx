// admin.onboarding.settings — Step 5: tax, service, how QR orders are paid, manager passcode.
import { Toast } from '../../../ui/kit.jsx';
import { Finger, useStage } from '../../../ui/stage.jsx';
import { MoneyStep, SetupPage, TeamStep } from './screens.jsx';
import { L } from './labels.js';

export default function Settings() {
  const s = useStage();
  const next = s.after(4, 20);
  const st = {
    tax: s.after(1, 10) ? s.typed('5', 1, 14, 10) : '0',
    taxFocus: s.after(1, 10) && !s.after(1, 34),
    service: s.after(1, 36) ? s.typed('0', 1, 40, 10) : '0',
    serviceFocus: s.after(1, 36) && !s.after(2, 6),
    payFirst: s.after(2, 18),
    pin: s.typed('2580', 3, 16, 10),
    pinFocus: s.after(3, 12) && !s.after(4, 8),
    pressed: s.after(4, 14) && !s.after(4, 18),
  };
  const down = 0;
  return (
    <>
      <SetupPage progress={(4 + s.prog(4, 16, 16)) / 6} enter={next ? s.prog(4, 22, 12) : 1} scroll={next ? 0 : down}>
        {next ? <TeamStep /> : <MoneyStep st={st} />}
      </SetupPage>
      <Toast show={s.prog(4, 18, 8)}>{s.tx(L.settingsSaved)}</Toast>
      <Finger
        moves={[
          [0, 30, 'ob-caption', false],
          [1, 10, 'ob-tax'],
          [1, 36, 'ob-service'],
          [2, 16, 'ob-payfirst'],
          [3, 12, 'ob-pin'],
          [4, 14, 'ob-save'],
        ]}
      />
    </>
  );
}
