// admin.zones.create — Adding a kitchen zone (Grill): names, colour, dishes, create.
import { Toast } from '../../../ui/kit.jsx';
import { Finger, useStage } from '../../../ui/stage.jsx';
import { GRILL, HOT, ZoneDrawer, ZonesPage } from './screens.jsx';
import { L } from './labels.js';


export default function Create() {
  const s = useStage();
  const checked = [];
  if (s.after(4, 26)) checked.push(10);
  if (s.after(4, 48)) checked.push(11);
  const st = {
    open: s.after(5, 16) ? 1 - s.prog(5, 16, 12) : s.prog(1, 18, 14),
    title: s.tx(L.newZone),
    name: s.typed('Grill', 2, 14, 12),
    nameFocus: s.after(2, 10) && !s.after(2, 38),
    nameAr: s.typed('المشاوي', 2, 44, 12),
    nameArFocus: s.after(2, 40) && !s.after(3, 8),
    color: s.after(3, 36) ? GRILL.color : HOT.color,
    picker: s.after(3, 44) ? 1 - s.prog(3, 44, 6) : s.prog(3, 14, 8),
    checked,
    listScroll: s.prog(4, 0, 14) * (s.phone ? 230 : 200),
    ready: s.after(2, 15),
    saveLabel: L.create,
    pressed: s.after(5, 14) && !s.after(5, 18),
  };
  const zones = s.after(5, 26) ? [HOT, { ...GRILL, appear: s.prog(5, 26, 10) }] : [HOT];
  return (
    <>
      <ZonesPage st={{ zones, focus: s.after(0, 20) && !s.after(1, 4) ? 'hot' : s.after(5, 36) ? 'grill' : null, pressedNew: s.after(1, 16) && !s.after(1, 22) }} />
      <ZoneDrawer st={st} />
      <Toast show={s.prog(5, 28, 10)}>{s.tx(L.created)}</Toast>
      <Finger
        moves={[
          [0, 30, 'card-hot', false],
          [1, 16, 'new-zone'],
          [2, 10, 'zd-name'],
          [2, 40, 'zd-namear'],
          [3, 12, 'zd-color'],
          [3, 34, 'color-pick'],
          [4, 24, 'item-10'],
          [4, 46, 'item-11'],
          [5, 14, 'zd-save'],
          [5, 40, 'card-grill', false],
        ]}
      />
    </>
  );
}
