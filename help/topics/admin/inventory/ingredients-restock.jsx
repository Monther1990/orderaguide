// admin.inventory.ingredients-restock — low-stock filter, restock, change the low mark, edit / remove.
import { Finger, useStage } from '../../../ui/stage.jsx';
import { InventoryPage, StockView, useTabScroll } from './screens.jsx';
import { IngredientDrawer, IngredientSheet, IngredientsView } from './screens-ing.jsx';

export default function IngredientsRestock() {
  const s = useStage();
  const phone = s.phone;
  const onTab = s.after(0, 26);
  const pageScroll = useTabScroll();
  // On the phone, the Tahini row opens a sheet first; times shift a little.
  const R = phone ? { tap: 34, type: 38, add: 56 } : { tap: 12, type: 16, add: 34 };
  const added = s.after(2, R.add + 2);
  const lowChanged = s.after(3, 14);
  const t = {
    restock: added ? '' : s.typed('2', 2, R.type, 8),
    restockFocus: s.after(2, R.tap) && !s.after(2, R.add),
    onHand: added ? '2.76' : '0.76',
    low: lowChanged ? s.typed('1.5', 3, 16, 8) || '' : '1',
    lowFocus: s.after(3, 12) && !s.after(4, 6),
    dirty: added,
  };
  const sheet = phone ? (s.after(5, 16) ? 1 - s.prog(5, 16, 10) : s.prog(2, 12, 14)) : 0;
  const d = { open: s.prog(5, 18, 14), edit: true, name: 'Tahini', nameAr: 'طحينة', unitKg: true, cost: '3.2', ready: true };
  return (
    <>
      <InventoryPage tab={onTab ? 'ingredients' : 'stock'} scroll={pageScroll}>
        {onTab ? <IngredientsView o={{ lowOnly: s.after(1, 18), lowBtnOn: s.after(1, 18), tahini: t, glowRow: s.after(2, 0) ? 'Tahini' : undefined }} /> : <StockView />}
      </InventoryPage>
      {phone && <IngredientSheet open={sheet} t={t} />}
      <IngredientDrawer d={d} />
      <Finger
        moves={[
          [0, 24, 'tab-ingredients'],
          ...(s.phone ? [[0, 62, 'sec-head', false]] : []),
          [1, 16, 'ing-low'],
          ...(phone ? [[2, 10, 'ingrow-Tahini']] : []),
          [2, R.tap, 'tahini-restock'],
          [2, R.add, 'tahini-add'],
          [3, 12, 'tahini-low'],
          [4, 16, 'tahini-remove', false],
          [5, 14, 'tahini-edit'],
        ]}
      />
    </>
  );
}
