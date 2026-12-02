// admin.inventory.stock — Reading stock levels, filtering low stock, restocking a counted dish.
import { Finger, useStage } from '../../../ui/stage.jsx';
import { InventoryPage, StockView } from './screens.jsx';

export default function Stock() {
  const s = useStage();
  const filter = s.after(2, 18) && !s.after(3, 12) ? 'low' : 'all';
  const restockFocus = s.after(3, 30) && !s.after(4, 10);
  return (
    <>
      <InventoryPage tab="stock">
        <StockView
          filter={filter}
          restock={s.after(4, 12) ? '' : s.typed('12', 3, 34, 6)}
          restockFocus={restockFocus}
          added={s.after(4, 12)}
          focusRow={s.after(1, 10) && !s.after(2, 0) ? 1 : s.after(4, 12) && !s.after(5, 0) ? 0 : -1}
        />
      </InventoryPage>
      <Finger
        moves={[
          [0, 30, 'tab-stock', false],
          [1, 12, 'row-1', false],
          [2, 16, 'filter-low'],
          [3, 10, 'filter-all'],
          [3, 30, 'restock-input'],
          [4, 10, 'restock-add'],
        ]}
      />
    </>
  );
}
