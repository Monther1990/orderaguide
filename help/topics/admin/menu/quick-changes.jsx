// admin.menu.quick-changes — Change a price, Available and Featured straight from the list.
import { Finger, useStage } from '../../../ui/stage.jsx';
import { MenuPage } from './screens.jsx';

export default function QuickChanges() {
  const s = useStage();
  const st = {
    over: {
      4: { price: s.after(1, 18) ? s.typed('0.800', 1, 22, 10) : '0.700', priceFocus: s.after(1, 14) && !s.after(1, 54) },
      3: { avail: 1 - s.prog(2, 18, 6) },
      6: { feat: s.prog(3, 26, 6) },
    },
    focusRow: s.step === 4 ? 6 : null,
    pageScroll: s.phone ? [['items', s.prog(0, 6, 16), 10], ['card-5', s.prog(3, 0, 14), 20]] : [],
  };
  return (
    <>
      <MenuPage st={st} />
      <Finger
        moves={[
          [0, 36, 'price-4', false],
          [1, 12, 'price-4'],
          [1, 54, 'items-caption'],
          [2, 16, 'avail-3'],
          [3, 24, 'feat-6'],
          [4, 18, 'avail-6', false],
        ]}
      />
    </>
  );
}
