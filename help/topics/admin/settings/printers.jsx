// admin.settings.printers — Printing → Printers: add a network printer, save, test print.
import { Finger, useStage } from '../../../ui/stage.jsx';
import { L } from './labels.js';
import { PrintingTab, SettingsPage } from './screens.jsx';

export default function Printers() {
  const s = useStage();
  const ph = s.phone;
  const S0 = ph ? 1750 : 1060;
  const scroll =
    s.prog(0, 6, 22) * S0 +
    s.prog(2, 0, 16) * (ph ? 150 : 60) +
    s.prog(4, 0, 16) * (ph ? 300 : 330) -
    s.prog(5, 22, 14) * (ph ? 494 : 390);
  const ip = s.typed('192.168.1.50', 4, 22, 18);
  const form = s.after(5, 20) ? 1 - s.prog(5, 20, 10) : s.prog(1, 16, 12);
  const f = {
    name: s.typed('Kitchen', 2, 22, 14),
    nameFocus: s.after(2, 20) && !s.after(2, 48),
    printsOpen: s.after(2, 70) ? 0 : s.prog(2, 52, 8),
    prints: s.after(2, 70) ? 1 : 0,
    connOpen: s.after(3, 32) ? 0 : s.prog(3, 16, 8),
    conn: s.after(3, 32) ? 1 : 0,
    ip,
    ipFocus: s.after(4, 20) && !s.after(4, 58),
    ready: ip.length >= 12,
    pressed: s.after(5, 16) && !s.after(5, 22),
  };
  const added = s.prog(5, 26, 12);
  const printers = [{ name: 'Pos', prints: L.prReceipts, addr: '192.168.1.20:9100' }];
  if (added > 0) printers.push({ name: 'Kitchen', prints: L.prKitchen, addr: '192.168.1.50:9100', show: added, hl: !s.after(6, 0) });
  return (
    <>
      <SettingsPage tab="printing" scroll={scroll}>
        <PrintingTab st={{ form: form > 0 ? form : 0, f, printers, addPressed: s.after(1, 14) && !s.after(1, 20), testPressed: s.after(6, 16) && !s.after(6, 24) ? 1 : -1 }} />
      </SettingsPage>
      <Finger
        moves={[
          [0, 44, 'printers-head', false],
          [1, 14, 'add-printer'],
          [2, 20, 'pf-name'],
          [2, 50, 'pf-prints'],
          [2, 68, 'prints-opt-1'],
          [3, 14, 'pf-conn'],
          [3, 30, 'conn-opt-1'],
          [3, 56, 'pf-copies', false],
          [4, 20, 'pf-ip'],
          [4, 60, 'pf-port', false],
          [5, 16, 'pf-save'],
          [6, 16, 'print-test-1'],
        ]}
      />
    </>
  );
}
