// admin.tables.remove — Removing a table you no longer use (T-8).
import { Finger, useStage } from '../../../ui/stage.jsx';
import { ConfirmDialog } from './parts.jsx';
import { BASE_TABLES, GridView, TablesPage } from './screens.jsx';
import { L } from './labels.js';

export default function Remove() {
  const s = useStage();
  const open = s.after(2, 16) ? 1 - s.prog(2, 16, 10) : s.prog(0, 26, 12);
  const gone = s.prog(2, 20, 14);
  const tables = s.after(2, 36) ? BASE_TABLES.slice(0, 7) : BASE_TABLES;
  return (
    <>
      <TablesPage st={{ scroll: s.phone ? s.prog(0, 0, 16) * 820 : 0 }}>
        <GridView tables={tables} gone={{ 'T-8': gone }} focus={s.after(0, 10) && !s.after(2, 16) ? 'T-8' : null} />
      </TablesPage>
      <ConfirmDialog
        open={open}
        title={s.tx({ en: 'Remove T-8?', ar: 'إزالة الطاولة ⁦T-8⁩؟' })}
        body={s.tx(L.removeBody)}
        cancel={s.tx(L.cancel)}
        confirm={s.tx(L.remove)}
        confirmTid="cf-remove"
        cancelTid="cf-cancel"
        pressed={s.after(2, 14) && !s.after(2, 18)}
      />
      <Finger
        moves={[
          [0, 24, 'remove-T-8'],
          [1, 14, 'cf-body', false],
          [2, 14, 'cf-remove'],
          [3, 14, 'card-T-7', false],
        ]}
      />
    </>
  );
}
