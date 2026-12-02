// admin.settings.whatsapp — WhatsApp: connect the gateway that sends loyalty offers.
import { Finger, useStage } from '../../../ui/stage.jsx';
import { RestaurantTab, SettingsPage, WhatsAppTab } from './screens.jsx';

const MSG = "Hi {name}, it's {restaurant}\n{offer} this weekend\nSee you soon!";

export default function WhatsApp() {
  const s = useStage();
  const ph = s.phone;
  const onTab = s.after(0, 26);
  const scroll = s.prog(2, 0, 14) * (ph ? 160 : 0) + s.prog(3, 0, 14) * (ph ? 260 : 0) + s.prog(4, 0, 16) * (ph ? 420 : 250) + s.prog(5, 0, 14) * (ph ? 200 : 60);
  const st = {
    selOpen: s.after(1, 50) ? 0 : s.prog(1, 16, 8),
    session: s.typed('a1b2c3d4-0000-4000-8000-000000000000', 2, 16, 40),
    sessionFocus: s.after(2, 14) && !s.after(2, 48),
    key: s.typed('••••••••••••', 2, 52, 24),
    keyFocus: s.after(2, 48) && !s.after(3, 0),
    testPressed: s.after(3, 16) && !s.after(3, 22),
    tested: s.after(3, 26) ? 1 : 0,
    msg: s.typed(MSG, 4, 22, 34),
    msgFocus: s.after(4, 20) && !s.after(5, 0),
    savePressed: s.after(5, 14) && !s.after(5, 20),
    testTo: s.typed('+968 9000 0000', 5, 38, 22),
    testToFocus: s.after(5, 36) && !s.after(5, 64),
    sendPressed: s.after(5, 66) && !s.after(5, 72),
  };
  return (
    <>
      <SettingsPage tab={onTab ? 'whatsapp' : 'restaurant'} strip="whatsapp" scroll={onTab ? scroll : 0}>
        {onTab ? <WhatsAppTab st={st} /> : <RestaurantTab />}
      </SettingsPage>
      <Finger
        moves={[
          [0, 24, 'tab-whatsapp'],
          [1, 14, 'wa-gw'],
          [1, 48, 'gw-opt-0'],
          [2, 14, 'wa-session'],
          [2, 48, 'wa-key'],
          [3, 16, 'wa-test'],
          [3, 44, 'wa-from', false],
          [4, 20, 'wa-msg'],
          [5, 14, 'wa-save'],
          [5, 36, 'wa-test-to'],
          [5, 66, 'wa-send-test'],
        ]}
      />
    </>
  );
}
