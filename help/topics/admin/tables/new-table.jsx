// admin.tables.new-table — Adding a single table (VIP-1, 6 seats) and seeing its QR.
import { Finger, useStage } from '../../../ui/stage.jsx';
import { BASE_TABLES, GridView, NewTableDialog, QrDialog, TablesPage, Toast } from './screens.jsx';
import { L } from './labels.js';

export default function NewTable() {
  const s = useStage();
  const open = s.after(3, 16) ? 1 - s.prog(3, 16, 10) : s.prog(0, 22, 14);
  const name = s.typed('VIP-1', 1, 14, 10);
  const st = {
    open,
    name,
    nameFocus: s.after(1, 10) && !s.after(2, 10),
    cap: s.after(2, 12) ? s.typed('6', 2, 16, 8) : '4',
    capFocus: s.after(2, 12) && !s.after(3, 10),
    ready: name.length > 0,
    pressed: s.after(3, 14) && !s.after(3, 18),
  };
  const created = s.after(3, 18);
  const tables = created ? [...BASE_TABLES, { name: 'VIP-1', seats: 6, busy: false, appear: s.prog(3, 18, 10) }] : BASE_TABLES;
  return (
    <>
      <TablesPage st={{ pressed: s.after(0, 20) && !s.after(0, 26) ? 'new' : null }}>
        <GridView tables={tables} glow={created ? ['VIP-1'] : []} />
      </TablesPage>
      <NewTableDialog st={st} />
      <QrDialog st={{ open: s.prog(3, 26, 14), name: 'VIP-1', pressed: s.after(4, 14) && !s.after(4, 20) ? 'print' : null }} />
      <Toast show={s.prog(3, 22, 10) * (1 - s.prog(4, 0, 10))}>{s.tx(L.tableCreated)}</Toast>
      <Finger
        moves={[
          [0, 20, 'new-table'],
          [1, 10, 'nt-name'],
          [2, 12, 'nt-cap'],
          [3, 14, 'nt-create'],
          [4, 14, 'qr-print'],
        ]}
      />
    </>
  );
}
