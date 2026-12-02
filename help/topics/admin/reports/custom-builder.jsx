// admin.reports.custom-builder — The four-step Custom Report Builder: source, fields, filters, group & build.
import { Finger, useStage } from '../../../ui/stage.jsx';
import { Builder, Catalogue, ReportsPage, scrollPath } from './screens.jsx';

// Page scroll: phone first scrolls down to the source tiles' Next button, then (both) down to the results.
const SCROLLS = { desktop: [[5, 24, 330]], phone: [[1, 14, 260], [1, 38, 0], [5, 24, 470]] };

export default function CustomBuilder() {
  const s = useStage();
  const onBuilder = s.after(0, 38);
  const step = s.after(3, 46) ? 4 : s.after(2, 58) ? 3 : s.after(1, 36) ? 2 : 1;
  const picked = [];
  if (s.after(2, 12)) picked.push('Total');
  if (s.after(2, 32)) picked.push('Order Type');
  const st = {
    step,
    source: s.after(1, 12) ? 'srcOrders' : null,
    picked,
    cond: s.after(3, 16),
    groupOpen: s.after(4, 32) ? 0 : s.prog(4, 10, 8),
    built: s.prog(5, 16, 12),
    name: s.typed('Sales by order type', 6, 12, 22),
    nameFocus: s.after(6, 10),
    pressed: {
      next: [[1, 34], [2, 56], [3, 44]].some(([a, b]) => s.after(a, b) && !s.after(a, b + 4)),
      cond: s.after(3, 14) && !s.after(3, 18),
      build: s.after(5, 12) && !s.after(5, 16),
    },
  };
  const scroll = scrollPath(s, SCROLLS[s.phone ? 'phone' : 'desktop'], 14);
  return (
    <>
      <ReportsPage scroll={onBuilder ? scroll : 0}>
        {onBuilder ? <Builder st={st} /> : <Catalogue q={s.after(0, 10) ? s.typed('builder', 0, 12, 18) : ''} qFocus={s.after(0, 8)} />}
      </ReportsPage>
      <Finger
        moves={[
          [0, 8, 'rep-search'],
          [0, 36, 'sug-0'],
          [1, 10, 'src-srcOrders'],
          [1, 34, 'cr-next'],
          [2, 10, 'add-Total'],
          [2, 30, 'add-Order Type'],
          [2, 56, 'cr-next'],
          [3, 14, 'cr-addcond'],
          [3, 44, 'cr-next'],
          [4, 8, 'cr-group'],
          [4, 30, 'grp-0'],
          [4, 50, 'viz-0', false],
          [5, 12, 'cr-build'],
          [6, 8, 'cr-name'],
          [6, 54, 'cr-save', false],
        ]}
      />
    </>
  );
}
