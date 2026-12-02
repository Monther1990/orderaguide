// Payment screens of the Waiter app: the floor, T-1's open bill (table sheet) and the payment sheet.
import { TABLES } from '../common/data.js';
import { PaySheet, TableSheet, TablesGrid } from '../common/screens.jsx';
import { WShell } from '../common/shell.jsx';

export { PaySheet, TableSheet };

/** Tables tab; `t1Free` shows T-1 freed after payment. */
export function Floor({ t1Free, glow }) {
  const tables = t1Free ? TABLES.map((t) => (t.n === 'T-1' ? { n: 'T-1' } : t)) : TABLES;
  return (
    <WShell tab="tables">
      <TablesGrid tables={tables} glow={glow} />
    </WShell>
  );
}
