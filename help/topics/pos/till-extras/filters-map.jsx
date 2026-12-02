// pos.till-extras.filters-map — filter pills (Occupied / Bill requested / All) and the Grid | Map switch.
import { Finger, useStage } from '../../../ui/stage.jsx';
import { PosScreen, TABLES, pulse } from '../screens.jsx';

const tables = TABLES.map((t) => (t.id === 'T-2' ? { ...t, calling: 'bill' } : t));

export default function FiltersMap() {
  const s = useStage();
  const pressed = (st, f) => s.after(st, f) && !s.after(st, f + 6);
  const filter = s.after(3, 16) ? 'all' : s.after(2, 16) ? 'bill' : s.after(1, 16) ? 'occupied' : 'all';
  const view = s.after(4, 16) && !s.after(5, 50) ? 'map' : 'grid';
  return (
    <>
      <PosScreen
        floor={{
          tables, filter, view, mapDrawn: true,
          glow: { filters: pulse(s, 0, 20, 60) },
          pressed: pressed(1, 14) ? 'f-occupied' : pressed(2, 14) ? 'f-bill' : pressed(3, 14) ? 'f-all' : null,
        }}
        bill={{ mode: 'empty' }}
      />
      <Finger
        moves={[
          [0, 30, 'filters-row', false],
          [1, 14, 'f-occupied'],
          [2, 14, 'f-bill'],
          [3, 14, 'f-all'],
          [4, 14, 'view-map'],
          [5, 20, 'map-T-6', false],
          [5, 48, 'view-grid'],
        ]}
      />
    </>
  );
}
