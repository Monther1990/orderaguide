// admin.zones.edit-remove — Taking a dish out of a zone, then removing the zone.
import { Toast } from '../../../ui/kit.jsx';
import { Finger, useStage } from '../../../ui/stage.jsx';
import { ConfirmDialog } from '../tables/parts.jsx';
import { HOT, ZoneDrawer, ZonesPage } from './screens.jsx';
import { L } from './labels.js';

export default function EditRemove() {
  const s = useStage();
  const unticked = s.after(0, 52);
  const items = unticked ? [0, 6] : HOT.items;
  const st = {
    open: s.after(1, 16) ? 1 - s.prog(1, 16, 12) : s.prog(0, 18, 14),
    title: s.tx({ en: `Edit ${HOT.name}`, ar: `تعديل ${HOT.nameAr}` }),
    name: HOT.name,
    nameAr: HOT.nameAr,
    checked: items,
    listScroll: s.prog(0, 32, 10) * 60,
    pressed: s.after(1, 14) && !s.after(1, 18),
  };
  const confirm = s.after(3, 32) ? 1 - s.prog(3, 32, 10) : s.prog(2, 18, 12);
  const gone = s.after(3, 34);
  const zones = s.after(3, 48) ? [] : [{ ...HOT, items, appear: gone ? 1 - s.prog(3, 34, 12) : 1 }];
  return (
    <>
      <ZonesPage st={{ zones }} />
      <ZoneDrawer st={st} />
      <ConfirmDialog
        open={confirm}
        title={s.tx({ en: `Remove “${HOT.name}”?`, ar: `إزالة «${HOT.nameAr}»؟` })}
        body={s.tx(L.removeBody)}
        cancel={s.tx(L.cancel)}
        confirm={s.tx(L.remove)}
        confirmTid="cf-remove"
        pressed={s.after(3, 30) && !s.after(3, 34)}
      />
      <Toast show={s.prog(1, 22, 10) * (1 - s.prog(2, 10, 8))}>{s.tx(L.updated)}</Toast>
      <Finger
        moves={[
          [0, 16, 'edit-hot'],
          [0, 50, 'item-7'],
          [1, 14, 'zd-save'],
          [2, 16, 'remove-hot'],
          [3, 12, 'cf-body', false],
          [3, 30, 'cf-remove'],
        ]}
      />
    </>
  );
}
