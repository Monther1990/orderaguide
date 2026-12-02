// admin.menu.options — Option groups ("Options & extras"): add a Size group with two choices.
import { Finger, useStage } from '../../../ui/stage.jsx';
import { MenuPage, OptionsDrawer, RICE_GROUP } from './screens.jsx';

export default function Options() {
  const s = useStage();
  const saved = s.after(6, 18);
  const formOpen = s.after(2, 16) && !saved;
  const second = s.after(5, 70);
  const form = formOpen
    ? {
        name: s.typed('Size', 3, 12, 10),
        nameFocus: s.after(3, 10) && !s.after(3, 34),
        nameAr: s.typed('الحجم', 3, 38, 10),
        nameArFocus: s.after(3, 36) && !s.after(3, 62),
        req: s.after(3, 68),
        max: 1,
        hiOwnQty: s.step === 4 ? s.prog(4, 4, 12) : 0,
        choices: [
          { name: s.typed('Regular', 5, 26, 14), nameFocus: s.after(5, 24) && !s.after(5, 46), price: s.typed('0.000', 5, 48, 12), priceFocus: s.after(5, 46) && !s.after(5, 66) },
          ...(second
            ? [{ fresh: s.prog(5, 70, 8), name: s.typed('Large', 5, 82, 14), nameFocus: s.after(5, 80) && !s.after(5, 98), price: s.typed('1.000', 5, 100, 12), priceFocus: s.after(5, 98) && !s.after(5, 118) }]
            : []),
        ],
        ready: s.after(5, 34),
        pressed: s.after(6, 14) && !s.after(6, 18),
      }
    : null;
  const size = { name: 'Size', req: true, max: 1, fresh: s.prog(6, 18, 12), choices: [{ name: 'Regular', price: '+0.000' }, { name: 'Large', price: '+1.000' }] };
  const dr = {
    open: s.after(7, 18) ? 1 - s.prog(7, 18, 12) : s.prog(0, 28, 14),
    title: 'Saffron Chicken Machboos',
    groups: saved ? [RICE_GROUP, size] : [RICE_GROUP],
    form,
    hi: s.step === 1 ? 'group-0' : saved && !s.after(7, 0) ? 'group-1' : null,
    pressed: s.after(2, 14) && !s.after(2, 18) ? 'add' : s.after(7, 14) && !s.after(7, 18) ? 'done' : null,
    scroll: [
      ['choices', s.prog(4, 30, 16), 250],
      [0, s.prog(6, 18, 12)],
    ],
  };
  const st = {
    pressed: s.after(0, 24) && !s.after(0, 30) ? 'opt-1' : null,
    pageScroll: s.phone ? [['items', s.prog(0, 0, 14), 10]] : [],
  };
  return (
    <>
      <MenuPage st={st} />
      <OptionsDrawer st={dr} />
      <Finger
        moves={[
          [0, 24, 'opt-1'],
          [1, 18, 'group-0', false],
          [2, 14, 'og-add'],
          [3, 10, 'og-name'],
          [3, 36, 'og-name-ar'],
          [3, 66, 'og-required'],
          [4, 18, 'og-ownqty', false],
          [5, 24, 'ch-name-0'],
          [5, 46, 'ch-price-0'],
          [5, 68, 'og-another'],
          [5, 80, 'ch-name-1'],
          [5, 98, 'ch-price-1'],
          [6, 14, 'og-save'],
          [6, 40, 'group-1', false],
          [7, 14, 'og-done'],
        ]}
      />
    </>
  );
}
