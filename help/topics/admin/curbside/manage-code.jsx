// admin.curbside.manage-code — Pause, rename, copy the link and share a curbside code.
import { Toast } from '../../../ui/kit.jsx';
import { Finger, useStage } from '../../../ui/stage.jsx';
import { CurbsidePage, MOUJ, QrPrintDialog, RenameDialog } from './screens.jsx';
import { L } from './labels.js';

const NEW_NAME = 'Al Mouj Main Gate';

export default function ManageCode() {
  const s = useStage();
  const on = !s.after(1, 16);
  const renamed = s.after(2, 84);
  const code = { ...MOUJ, on, rename: renamed ? NEW_NAME : null };
  const rn = {
    open: s.after(2, 82) ? 1 - s.prog(2, 82, 10) : s.prog(2, 14, 12),
    value: s.after(2, 34) ? s.typed(NEW_NAME, 2, 38, 18) : MOUJ.name,
    focus: s.after(2, 32) && !s.after(2, 80),
    pressed: s.after(2, 80) && !s.after(2, 84),
  };
  const qr = { open: s.prog(4, 14, 12), code: { ...MOUJ, name: NEW_NAME }, pressed: s.after(4, 40) && !s.after(4, 46) ? 'share' : null };
  return (
    <>
      <CurbsidePage st={{ codes: [code], cardFocus: s.after(0, 20) && !s.after(1, 0) ? 'mouj' : null, scroll: s.phone ? 200 : 0 }} />
      <RenameDialog st={rn} />
      <QrPrintDialog st={qr} />
      <Toast show={s.prog(3, 16, 8) * (1 - s.prog(4, 6, 8))}>{s.tx(L.linkCopied)}</Toast>
      <Finger
        moves={[
          [0, 30, 'qrprint', false],
          [1, 14, 'switch'],
          [2, 12, 'rename'],
          [2, 32, 'rn-input'],
          [2, 80, 'rn-save'],
          [3, 14, 'copy'],
          [4, 12, 'qrprint'],
          [4, 40, 'qp-share'],
        ]}
      />
    </>
  );
}
