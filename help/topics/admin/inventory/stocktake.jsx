// admin.inventory.stocktake — count one room (the walk-in fridge) and record the differences.
import { Finger, useStage } from '../../../ui/stage.jsx';
import { InventoryPage, StockView, useTabScroll } from './screens.jsx';
import { StocktakeDrawer, StocktakeView } from './screens-ops.jsx';

export default function Stocktake() {
  const s = useStage();
  const onTab = s.after(0, 26);
  const pageScroll = useTabScroll();
  const counts = [s.typed('7.8', 4, 14, 10), s.typed('35', 4, 40, 8), '', s.typed('2.9', 4, 66, 10)];
  const focus = s.after(4, 10) && !s.after(4, 34) ? 0 : s.after(4, 36) && !s.after(4, 60) ? 1 : s.after(4, 62) && !s.after(5, 6) ? 3 : -1;
  const st = {
    open: s.after(5, 20) ? 1 - s.prog(5, 20, 12) : s.prog(1, 18, 14),
    areaOpen: s.after(2, 34) ? 0 : s.prog(2, 14, 8),
    area: s.after(2, 34),
    loaded: s.prog(3, 16, 24),
    counts,
    focus,
    ready: s.after(4, 16),
    pressed: s.after(5, 14) && !s.after(5, 20),
  };
  return (
    <>
      <InventoryPage tab={onTab ? 'stocktake' : 'stock'} scroll={pageScroll}>
        {onTab ? <StocktakeView newRow={s.prog(5, 30, 12)} /> : <StockView />}
      </InventoryPage>
      <StocktakeDrawer st={st} />
      <Finger
        moves={[
          [0, 24, 'tab-stocktake'],
          ...(s.phone ? [[0, 62, 'sec-head', false]] : []),
          [1, 16, 'new-st'],
          [1, 46, 'st-area', false],
          [2, 12, 'st-area'],
          [2, 32, 'area-opt-4'],
          [2, 50, 'st-area', false],
          [3, 14, 'st-load'],
          [4, 10, 'cnt0-qty'],
          [4, 36, 'cnt1-qty'],
          [4, 50, 'cnt2-qty', false],
          [4, 62, 'cnt3-qty'],
          [5, 14, 'st-record'],
          [5, 44, 'st-0', false],
        ]}
      />
    </>
  );
}
