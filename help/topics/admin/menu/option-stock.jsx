// admin.menu.option-stock — Link a choice to stock: Inventory → ingredient line → amount → Save.
import { Finger, useStage } from '../../../ui/stage.jsx';
import { MenuPage, OptionsDrawer, RICE_GROUP } from './screens.jsx';

export default function OptionStock() {
  const s = useStage();
  const invOpen = s.after(1, 16) && !s.after(5, 18);
  const line = s.after(2, 16)
    ? [{
        ing: s.after(3, 60) ? 'Basmati rice (kg)' : '',
        qty: s.typed('0.150', 4, 16, 10),
        qtyFocus: s.after(4, 14) && !s.after(4, 42),
      }]
    : [];
  const dr = {
    open: s.prog(0, 28, 14),
    title: 'Saffron Chicken Machboos',
    groups: [RICE_GROUP],
    inv: invOpen ? { group: 0, choice: 1 } : null,
    lines: line,
    ingOpen: s.after(3, 60) ? 0 : s.prog(3, 14, 8),
    search: s.typed('bas', 3, 24, 8),
    pick: s.after(3, 48),
    pressed: s.after(5, 14) && !s.after(5, 18) ? 'ing-save' : null,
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
          [1, 14, 'inv-0-1'],
          [2, 14, 'ing-add'],
          [3, 12, 'ing-select-0'],
          [3, 26, 'ing-search', false],
          [3, 58, 'ing-opt-0'],
          [4, 12, 'ing-qty-0'],
          [5, 14, 'ing-save'],
        ]}
      />
    </>
  );
}
