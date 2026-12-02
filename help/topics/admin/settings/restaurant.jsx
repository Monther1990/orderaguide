// admin.settings.restaurant — Restaurant tab: logo, names, contact details and registration numbers.
import { Toast } from '../../../ui/kit.jsx';
import { Finger, useStage } from '../../../ui/stage.jsx';
import { L } from './labels.js';
import { RestaurantTab, SaveBar, SettingsPage, saveFlow } from './screens.jsx';

export default function Restaurant() {
  const s = useStage();
  const ph = s.phone;
  const scroll = (ph ? s.prog(2, 28, 14) * 140 : 0) + s.prog(3, 0, 16) * (ph ? 500 : 330) + s.prog(4, 0, 16) * (ph ? 330 : 160);
  const email = s.typed('owner@example.com', 3, 22, 20);
  const phone = s.typed('+968 9000 0000', 3, 54, 20);
  const location = s.typed('Al Mouj, Muscat', 3, 80, 20);
  const cr = s.typed('1012345', 4, 20, 16);
  const vat = s.typed('OM1100012345', 4, 46, 22);
  const focus =
    s.after(4, 44) ? (s.after(5, 0) ? null : 'vat') :
    s.after(4, 18) ? 'cr' :
    s.after(3, 78) ? (s.after(4, 0) ? null : 'location') :
    s.after(3, 52) ? 'phone' :
    s.after(3, 20) ? 'email' :
    s.after(2, 40) && !s.after(3, 0) ? 'nameAr' :
    s.after(2, 14) && !s.after(3, 0) ? 'name' : null;
  const n = [email, phone, location, cr, vat].filter(Boolean).length;
  const sv = saveFlow(s, 5);
  const show = s.prog(3, 24, 12) * (1 - sv.gone);
  const toast = s.prog(1, 24, 8) * (1 - s.prog(2, 6, 8));
  return (
    <>
      <SettingsPage tab="restaurant" scroll={scroll} dirty={show > 0.5 ? 'restaurant' : null}>
        <RestaurantTab st={{ logo: s.prog(1, 20, 12), logoPressed: s.after(1, 16) && !s.after(1, 22), email, phone, location, cr, vat, focus }} />
      </SettingsPage>
      <SaveBar n={Math.max(n, 1)} show={show} saving={sv.saving} pressed={sv.pressed} />
      <Toast show={toast}>{s.tx(L.logoUploaded)}</Toast>
      <Finger
        moves={[
          [0, 30, 'tab-restaurant', false],
          [1, 16, 'change-logo'],
          [2, 14, 'rest-name', false],
          [2, 40, 'rest-name-ar', false],
          [3, 20, 'f-email'],
          [3, 52, 'f-phone'],
          [3, 78, 'f-location'],
          [4, 18, 'f-cr'],
          [4, 44, 'f-vat'],
          [5, 16, 'save-changes'],
        ]}
      />
    </>
  );
}
