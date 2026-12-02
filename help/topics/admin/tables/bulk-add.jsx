// admin.tables.bulk-add — Creating a whole room of tables at once.
import { Finger, useStage } from '../../../ui/stage.jsx';
import { BASE_TABLES, BulkDialog, GridView, TablesPage, Toast } from './screens.jsx';
import { L } from './labels.js';

export default function BulkAdd() {
  const s = useStage();
  const open = s.after(4, 18) ? 1 - s.prog(4, 18, 12) : s.prog(0, 22, 14);
  const added = [];
  for (let i = 0; i < 12; i++) added.push({ name: `T-${9 + i}`, seats: 4, busy: false, appear: s.prog(4, 28 + i * 2, 10) });
  const tables = s.after(4, 28) ? [...BASE_TABLES, ...added] : BASE_TABLES;
  const focus = s.after(1, 10) && !s.after(1, 36) ? 'many' : s.after(1, 38) && !s.after(2, 0) ? 'cap' : s.after(2, 12) && !s.after(3, 0) ? 'start' : null;
  const st = {
    open,
    many: s.after(1, 10) ? s.typed('12', 1, 14, 8) : '10',
    cap: s.after(1, 38) ? s.typed('4', 1, 42, 8) : '4',
    prefix: 'T-',
    start: s.after(2, 12) ? s.typed('9', 2, 16, 8) : '1',
    focus,
    previewFocus: s.after(3, 10) && !s.after(4, 0),
    pressed: s.after(4, 14) && !s.after(4, 18),
  };
  return (
    <>
      <TablesPage st={{ pressed: s.after(0, 20) && !s.after(0, 26) ? 'bulk' : null, scroll: s.phone ? s.prog(4, 34, 24) * 1000 : 0 }}>
        <GridView tables={tables} />
      </TablesPage>
      <BulkDialog st={st} />
      <Toast show={s.prog(4, 40, 10)}>{s.tx(L.bulkHint)}</Toast>
      <Finger
        moves={[
          [0, 20, 'bulk-add'],
          [1, 10, 'bk-many'],
          [1, 38, 'bk-cap'],
          [2, 12, 'bk-start'],
          [3, 12, 'bk-preview', false],
          [4, 14, 'bk-create'],
          [4, 62, 'card-T-9', false],
        ]}
      />
    </>
  );
}
