// admin.settings.security — Security: void passcode and how sign-in codes are sent.
import { Toast } from '../../../ui/kit.jsx';
import { Finger, useStage } from '../../../ui/stage.jsx';
import { L } from './labels.js';
import { RestaurantTab, SecurityTab, SettingsPage } from './screens.jsx';

export default function Security() {
  const s = useStage();
  const onTab = s.after(0, 26);
  const scroll = s.phone ? s.prog(3, 0, 16) * 330 + s.prog(5, 0, 14) * 130 : s.prog(3, 0, 16) * 40;
  const typing = s.after(2, 14) && !s.after(2, 58);
  const st = {
    pin: typing ? s.typed('4821', 2, 18, 8) : '',
    pinFocus: typing,
    updPressed: s.after(2, 50) && !s.after(2, 56),
    wa: s.after(3, 22) ? 1 : 0,
    savePressed: s.after(4, 16) && !s.after(4, 22),
  };
  const toast = s.prog(4, 22, 8) * (1 - s.prog(5, 30, 8));
  return (
    <>
      <SettingsPage tab={onTab ? 'security' : 'restaurant'} strip="security" scroll={onTab ? scroll : 0}>
        {onTab ? <SecurityTab st={st} /> : <RestaurantTab />}
      </SettingsPage>
      <Toast show={toast}>{s.tx(L.signInSaved)}</Toast>
      <Finger
        moves={[
          [0, 24, 'tab-security'],
          [1, 18, 'pin', false],
          [2, 14, 'pin'],
          [2, 50, 'update-pin'],
          [3, 20, 'chk-wa'],
          [4, 16, 'sec-save'],
          [5, 18, 'my-mobile', false],
        ]}
      />
    </>
  );
}
