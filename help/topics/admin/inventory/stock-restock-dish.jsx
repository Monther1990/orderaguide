// admin.inventory.stock-restock-dish — top up a dish counted by the piece (Chargrilled Mishkak Platter).
import { Finger, useStage } from '../../../ui/stage.jsx';
import { InventoryPage, OwnDishSheet, StockView, useScroll } from './screens.jsx';

export default function StockRestockDish() {
  const s = useStage();
  const phone = s.phone;
  const scroll = useScroll(phone ? [[0, 8, 'row-0', 16, 300]] : [], 300);
  const st = {
    focusRow: 0,
    restock: s.after(2, 12) ? '' : s.typed('20', 1, 16, 6),
    restockFocus: s.after(1, 12) && !s.after(2, 10),
    added: s.after(2, 12),
    min: s.after(3, 16) ? s.typed('8', 3, 18, 6) || '' : '5',
    minFocus: s.after(3, 12) && !s.after(4, 8),
    autoOn: s.after(4, 16),
    dirty: s.after(1, 18),
    savePressed: s.after(4, 50) && !s.after(4, 56),
  };
  const sheet = phone ? (s.after(4, 58) ? 1 - s.prog(4, 58, 12) : s.prog(0, 42, 14)) : 0;
  return (
    <>
      <InventoryPage tab="stock" scroll={scroll}>
        <StockView st={st} />
      </InventoryPage>
      {phone && <OwnDishSheet open={sheet} st={st} />}
      <Finger
        moves={[
          ...(phone ? [[0, 40, 'row-0']] : [[0, 30, 'own-stock', false]]),
          [1, 12, 'restock-input'],
          [2, 10, 'restock-add'],
          [2, 30, 'own-stock', false],
          [3, 12, 'own-min'],
          [4, 14, 'own-auto'],
          ...(phone ? [[4, 50, 'sheet-save']] : []),
        ]}
      />
    </>
  );
}
