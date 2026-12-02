// admin.curbside.new-code — Creating a curbside code and printing its QR.
import { Toast } from '../../../ui/kit.jsx';
import { Finger, useStage } from '../../../ui/stage.jsx';
import { CurbsidePage, LOT2, MOUJ, NewCodeDialog, QrPrintDialog } from './screens.jsx';
import { L } from './labels.js';

export default function NewCode() {
  const s = useStage();
  const created = s.after(2, 18);
  const codes = created ? [{ ...MOUJ, on: true }, { ...LOT2, on: true, appear: s.prog(2, 18, 10) }] : [{ ...MOUJ, on: true }];
  const nc = {
    open: s.after(2, 16) ? 1 - s.prog(2, 16, 8) : s.prog(0, 22, 12),
    label: s.typed('Parking Lot 2', 1, 14, 16),
    focus: s.after(1, 10) && !s.after(2, 10),
    pressed: s.after(2, 14) && !s.after(2, 18),
  };
  const pressed = s.after(3, 14) && !s.after(3, 20) ? 'print' : s.after(4, 14) && !s.after(4, 20) ? 'png' : s.after(5, 14) && !s.after(5, 18) ? 'close' : null;
  const qr = { open: s.after(5, 16) ? 1 - s.prog(5, 16, 10) : s.prog(2, 24, 12), code: LOT2, pressed };
  return (
    <>
      <CurbsidePage st={{ codes, pressedNew: s.after(0, 20) && !s.after(0, 26), cardFocus: s.after(5, 28) ? 'lot2' : null, scroll: s.phone ? s.prog(5, 20, 16) * 250 : 0 }} />
      <NewCodeDialog st={nc} />
      <QrPrintDialog st={qr} />
      <Toast show={s.prog(2, 20, 10) * (1 - s.prog(3, 10, 10))}>{s.tx(L.created)}</Toast>
      <Finger
        moves={[
          [0, 20, 'new-code'],
          [1, 10, 'nc-label'],
          [2, 14, 'nc-create'],
          [3, 14, 'qp-print'],
          [4, 14, 'qp-png'],
          [5, 14, 'qp-close'],
          [5, 44, 'card-lot2', false],
        ]}
      />
    </>
  );
}
