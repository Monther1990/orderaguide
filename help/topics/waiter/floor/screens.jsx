// Floor (Tables tab) screens of the Waiter app — the waiter's home.
import { TABLES } from '../common/data.js';
import { GuestsSheet, TableSheet, TablesGrid } from '../common/screens.jsx';
import { WShell } from '../common/shell.jsx';

export { GuestsSheet, TableSheet, TABLES };

/** Tables tab: the grid of table cards. `tables` overrides the demo floor. */
export function FloorScreen({ tables = TABLES, glow, navGlow, badge = 4 }) {
  return (
    <WShell tab="tables" navGlow={navGlow} badge={badge}>
      <TablesGrid tables={tables} glow={glow} />
    </WShell>
  );
}

/** Replace one table on the demo floor. */
export const withTable = (n, patch, base = TABLES) => base.map((t) => (t.n === n ? { ...t, ...patch } : t));
