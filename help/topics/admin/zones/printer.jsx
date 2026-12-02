// admin.zones.printer — Giving a zone its own kitchen printer.
import { Toast } from '../../../ui/kit.jsx';
import { Finger, useStage } from '../../../ui/stage.jsx';
import { HOT, ZoneDrawer, ZonesPage } from './screens.jsx';
import { L } from './labels.js';

export default function Printer() {
  const s = useStage();
  const st = {
    open: s.after(2, 16) ? 1 - s.prog(2, 16, 12) : s.prog(0, 22, 14),
    title: s.tx({ en: `Edit ${HOT.name}`, ar: `تعديل ${HOT.nameAr}` }),
    name: HOT.name,
    nameAr: HOT.nameAr,
    printer: s.typed('192.168.1.50', 1, 16, 16),
    printerFocus: s.after(1, 12) && !s.after(2, 10),
    checked: HOT.items,
    pressed: s.after(2, 14) && !s.after(2, 18),
  };
  const saved = s.after(2, 24);
  return (
    <>
      <ZonesPage st={{ zones: [{ ...HOT, printer: saved ? '192.168.1.50' : null, printerIn: s.prog(2, 24, 10) }], focus: s.after(3, 10) ? 'hot' : null }} />
      <ZoneDrawer st={st} />
      <Toast show={s.prog(2, 26, 10)}>{s.tx(L.updated)}</Toast>
      <Finger
        moves={[
          [0, 20, 'edit-hot'],
          [1, 12, 'zd-printer'],
          [2, 14, 'zd-save'],
          [3, 14, 'printer-hot', false],
        ]}
      />
    </>
  );
}
