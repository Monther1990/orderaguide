// admin.inventory.ingredients-new — add a raw ingredient with unit, cost, pack size and opening stock.
import { Finger, useStage } from '../../../ui/stage.jsx';
import { InventoryPage, StockView, useScroll, useTabScroll } from './screens.jsx';
import { IngredientDrawer, IngredientsView } from './screens-ing.jsx';

export default function IngredientsNew() {
  const s = useStage();
  const onTab = s.after(0, 26);
  const pageScroll = useTabScroll();
  const drawerScroll = useScroll(s.phone ? [[4, 0, 'ing-bought', 16], [5, 0, 'ing-onhand', 16]] : [], 300);
  const d = {
    open: s.after(6, 20) ? 1 - s.prog(6, 20, 12) : s.prog(1, 18, 14),
    name: s.typed('Cardamom', 2, 14),
    nameFocus: s.after(2, 10) && !s.after(2, 38),
    unitOpen: s.after(2, 62) ? 0 : s.prog(2, 42, 8),
    unitKg: s.after(2, 62),
    cost: s.typed('8.500', 3, 16, 10),
    costFocus: s.after(3, 12) && !s.after(4, 8),
    pack: s.typed('Bag', 4, 16, 10),
    packFocus: s.after(4, 12) && !s.after(4, 38),
    packQty: s.typed('5', 4, 44, 8),
    onHand: s.typed('4', 5, 16, 8),
    onHandFocus: s.after(5, 12) && !s.after(5, 34),
    low: s.typed('1', 5, 40, 8),
    lowFocus: s.after(5, 36) && !s.after(6, 6),
    scroll: drawerScroll,
    ready: s.after(3, 30),
    pressed: s.after(6, 14) && !s.after(6, 20),
  };
  return (
    <>
      <InventoryPage tab={onTab ? 'ingredients' : 'stock'} scroll={pageScroll}>
        {onTab ? <IngredientsView o={{ newRow: s.prog(6, 30, 12) }} /> : <StockView />}
      </InventoryPage>
      <IngredientDrawer d={d} />
      <Finger
        moves={[
          [0, 24, 'tab-ingredients'],
          ...(s.phone ? [[0, 62, 'sec-head', false]] : []),
          [1, 16, 'new-ing'],
          [1, 46, 'ing-name', false],
          [2, 10, 'ing-name'],
          [2, 40, 'ing-unit'],
          [2, 60, 'unit-opt-1'],
          [2, 76, 'ing-unit', false],
          [3, 12, 'ing-cost'],
          [4, 12, 'ing-pack'],
          [4, 40, 'ing-packqty'],
          [5, 12, 'ing-onhand'],
          [5, 36, 'ing-lowat'],
          [6, 14, 'ing-save'],
          [6, 46, 'ingrow-Cardamom', false],
        ]}
      />
    </>
  );
}
