// admin.tables.floor-map — Map view: create an area, place and drag tables, edit one, add decor, save.
import { Finger, useStage } from '../../../ui/stage.jsx';
import { MapView, TablesPage } from './screens.jsx';
import { L } from './labels.js';

export default function FloorMap() {
  const s = useStage();
  const onMap = s.after(0, 22);
  const area = s.after(1, 46);
  const drag = s.prog(3, 12, 28);
  const circle = s.after(4, 32);
  const seats2 = s.after(4, 58) ? 6 : 4;
  const placed = [];
  if (s.after(2, 14)) placed.push({ id: 'T-1', x: 600 + (200 - 600) * drag, y: 400 + (190 - 400) * drag, w: 120, h: 80, shape: 'rect', seats: 4, appear: s.prog(2, 14, 8) });
  if (s.after(2, 32)) placed.push({ id: 'T-2', x: 800, y: 430, w: circle ? 110 : 120, h: circle ? 110 : 80, shape: circle ? 'circle' : 'rect', seats: seats2, appear: s.prog(2, 32, 8) });
  const decor = [];
  if (s.after(5, 28)) decor.push({ id: 'bar', label: L.bar, x: 880, y: 70, w: 260, h: 80, appear: s.prog(5, 28, 8) });
  if (s.after(5, 48)) decor.push({ id: 'ent', label: L.entrance, x: 500, y: 730, w: 180, h: 50, appear: s.prog(5, 48, 8) });
  const st = {
    adding: s.prog(1, 12, 6),
    areaName: s.typed(s.tx(L.mainHall), 1, 16, 16),
    areaFocus: s.after(1, 12) && !s.after(1, 44),
    areaReady: s.after(1, 17),
    area,
    areaIn: s.prog(1, 46, 10),
    placed,
    decor,
    selected: s.after(4, 12) && !s.after(5, 10) ? 'T-2' : null,
    seatsVal: s.after(4, 50) && !s.after(4, 58) ? s.typed('6', 4, 54, 8) : undefined,
    seatsFocus: s.after(4, 50) && !s.after(5, 0),
    dirty: s.after(2, 14) && !s.after(6, 16),
    pressedSave: s.after(6, 14) && !s.after(6, 18),
  };
  return (
    <>
      <TablesPage st={{ view: onMap ? 'map' : 'grid' }}>
        {onMap ? <MapView st={st} /> : null}
      </TablesPage>
      <Finger
        moves={[
          [0, 20, 'view-map'],
          [1, 10, 'create-first'],
          [1, 44, 'area-add'],
          [2, 12, 'chip-T-1'],
          [2, 30, 'chip-T-2'],
          [3, 10, 'map-T-1', false],
          [4, 10, 'map-T-2'],
          [4, 30, 'shape-circle'],
          [4, 50, 'tbl-seats'],
          [5, 8, 'map-empty'],
          [5, 26, 'decor-Bar'],
          [5, 46, 'decor-Entrance'],
          [6, 14, 'save-layout'],
        ]}
      />
    </>
  );
}
