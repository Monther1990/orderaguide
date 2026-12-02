// admin.tables.print-qr — One table's QR (download / print), then Print all and Export ZIP.
import { Finger, useStage } from '../../../ui/stage.jsx';
import { GridView, PrintSheet, QrDialog, TablesPage, Toast } from './screens.jsx';
import { L } from './labels.js';

export default function PrintQr() {
  const s = useStage();
  const open = s.after(4, 10) ? 1 - s.prog(4, 10, 10) : s.prog(0, 22, 14);
  const pressed = s.after(2, 14) && !s.after(2, 20) ? 'png' : s.after(3, 14) && !s.after(3, 20) ? 'print' : s.after(4, 8) && !s.after(4, 12) ? 'close' : null;
  const sheet = s.after(5, 0) ? 1 - s.prog(5, 0, 10) : s.prog(4, 46, 14);
  const page = {
    pressed: s.after(4, 30) && !s.after(4, 36) ? 'print' : s.after(5, 20) && !s.after(5, 26) ? 'zip' : null,
    printWorking: s.after(4, 32) && !s.after(4, 46),
  };
  return (
    <>
      <TablesPage st={page}>
        <GridView focus={s.after(0, 10) && !s.after(1, 0) ? 'T-1' : null} />
      </TablesPage>
      <QrDialog st={{ open, name: 'T-1', pressed, focus: s.after(1, 10) && !s.after(2, 6) }} />
      <PrintSheet open={sheet} />
      <Toast show={s.prog(5, 26, 10)}>{s.tx(L.exported8)}</Toast>
      <Finger
        moves={[
          [0, 20, 'qr-T-1'],
          [1, 12, 'qr-code', false],
          [2, 14, 'qr-png'],
          [3, 14, 'qr-print'],
          [4, 8, 'qr-close'],
          [4, 30, 'print-all'],
          [5, 20, 'export-zip'],
        ]}
      />
    </>
  );
}
