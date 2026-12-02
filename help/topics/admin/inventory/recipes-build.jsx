// admin.inventory.recipes-build — list what one plate is made of, see cost and profit, switch on
// availability from ingredients so every sale takes them off stock.
import { Finger, useStage } from '../../../ui/stage.jsx';
import { InventoryPage, StockView, useScroll } from './screens.jsx';
import { RecipeEditor, RecipePicker } from './screens-ing.jsx';

export default function RecipesBuild() {
  const s = useStage();
  const phone = s.phone;
  const onTab = s.after(0, 26);
  const picked = s.after(1, 46);
  const scroll = useScroll(
    phone
      ? [[0, 40, 'sec-head', 16, 116], [2, 0, 'rec-add', 16, 560], [3, 0, 'rec-profit', 16, 130], [4, 0, 'rec-pack', 16, 200], [5, 0, 'rec-avail', 16, 330], [6, 0, 'rec-save', 16, 500]]
      : [[2, 0, 'rec-add', 16, 690], [5, 0, 0, 16], [6, 0, 'rec-save', 16, 690]],
    116,
  );
  const r = {
    withRice: s.prog(2, 14, 8),
    riceOpen: s.after(2, 52) ? 0 : s.prog(2, 32, 8),
    riceChosen: s.after(2, 52),
    riceQty: s.typed('0.22', 2, 70, 10),
    riceQtyFocus: s.after(2, 66) && !s.after(3, 4),
    costGlow: s.step === 3,
    packGlow: s.step === 4,
    on: s.after(5, 16),
    savePressed: s.after(6, 14) && !s.after(6, 20),
  };
  return (
    <>
      <InventoryPage tab={onTab ? 'recipes' : 'stock'} scroll={scroll}>
        {!onTab ? <StockView /> : picked ? <RecipeEditor r={r} /> : <RecipePicker r={{ search: s.typed('mach', 1, 14, 8), searchFocus: s.after(1, 10) }} />}
      </InventoryPage>
      <Finger
        moves={[
          [0, 24, 'tab-recipes'],
          ...(s.phone ? [[0, 62, 'sec-head', false]] : []),
          [1, 10, 'rec-search'],
          [1, 44, 'dish-0'],
          [1, 70, 'rec-add', false],
          [2, 12, 'rec-add'],
          [2, 30, 'rice-item'],
          [2, 50, 'rice-opt-0'],
          [2, 66, 'rice-qty'],
          [3, 16, 'rec-profit', false],
          [4, 16, 'rec-pack', false],
          [5, 14, 'rec-avail'],
          [6, 14, 'rec-save'],
        ]}
      />
    </>
  );
}
