// admin.inventory.stock — Read the Stock tab: the banner, "≈" recipe counts, the LOW tag,
// the limiting ingredient, and "Ingredients →". (The Low stock / Out of stock filters are NOT shown
// working: in the live app they do not yet list recipe dishes correctly.)
import { Finger, useStage } from '../../../ui/stage.jsx';
import { InventoryPage, RecipeDishSheet, StockView, pulse, useScroll } from './screens.jsx';
import { IngredientsView } from './screens-ing.jsx';

export default function Stock() {
  const s = useStage();
  const toIng = s.after(5, 18);
  const sheet = s.phone ? (s.after(5, 16) ? 1 - s.prog(5, 16, 10) : s.prog(4, 22, 14)) : 0;
  const scroll = useScroll(
    s.phone
      ? [[0, 40, 'stock-banner', 16, 116], [2, 0, 'row-1', 16, 300], [3, 0, 'row-6', 16, 360], [4, 0, 'row-1', 16, 300], [5, 18, 'sec-head', 1, 116]]
      : [],
    116,
  );
  const st = {
    bannerGlow: s.step === 1,
    focusRow: s.step === 2 || s.step === 4 ? 1 : s.step === 3 ? 6 : -1,
    lowPulse: pulse(s, 3, 10, 40) || pulse(s, 3, 50, 40),
    tip: s.phone ? 0 : s.prog(4, 16, 8) * (s.after(5, 10) ? 0 : 1),
  };
  return (
    <>
      <InventoryPage tab={toIng ? 'ingredients' : 'stock'} scroll={scroll}>
        {toIng ? <IngredientsView /> : <StockView st={st} />}
      </InventoryPage>
      {s.phone && <RecipeDishSheet open={sheet} limitGlow={s.after(4, 40)} />}
      <Finger
        moves={[
          [0, 24, 'tab-stock'],
          [1, 16, 'stock-banner', false],
          [2, 16, s.phone ? 'row-1' : 'instock-1', false],
          [3, 16, 'row-6', false],
          ...(s.phone
            ? [[4, 20, 'row-1'], [4, 46, 'limit-card', false], [5, 14, 'sheet-ing']]
            : [[4, 14, 'instock-1', false], [5, 14, 'ing-1']]),
        ]}
      />
    </>
  );
}
