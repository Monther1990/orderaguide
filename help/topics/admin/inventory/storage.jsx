// admin.inventory.storage — add a room, put an ingredient in it, then count room by room.
import { Finger, useStage } from '../../../ui/stage.jsx';
import { InventoryPage, StockView, useScroll } from './screens.jsx';
import { AreaDrawer, ContentsDrawer, StorageView } from './screens-more.jsx';
import { StocktakeView } from './screens-ops.jsx';

export default function Storage() {
  const s = useStage();
  const phone = s.phone;
  const onTab = s.after(0, 26);
  const toStocktake = s.after(4, 42);
  const scroll = useScroll(
    phone ? [[0, 40, 'sec-head', 16, 116], [2, 0, 'area-walk-in-fridge', 16, 330], [4, 16, 0, 16]] : [],
    116,
  );
  const area = { open: s.after(1, 72) ? 1 - s.prog(1, 72, 10) : s.prog(1, 14, 14), chip: s.after(1, 42) ? 'freezer' : null, ready: s.after(1, 42), pressed: s.after(1, 66) && !s.after(1, 72) };
  const cont = {
    open: s.after(4, 12) ? 1 - s.prog(4, 12, 10) : s.prog(2, 16, 14),
    pickOpen: s.after(3, 40) ? 0 : s.prog(3, 12, 8),
    picked: s.after(3, 40),
    added: s.prog(3, 60, 10),
    pressed: s.after(3, 56) && !s.after(3, 62),
  };
  return (
    <>
      <InventoryPage tab={toStocktake ? 'stocktake' : onTab ? 'storage' : 'stock'} scroll={scroll}>
        {toStocktake ? <StocktakeView /> : onTab ? <StorageView sv={{ freezer: s.prog(1, 80, 12), moved: s.after(3, 60) }} /> : <StockView />}
      </InventoryPage>
      <AreaDrawer d={area} />
      <ContentsDrawer d={cont} />
      <Finger
        moves={[
          [0, 24, 'tab-storage'],
          ...(s.phone ? [[0, 62, 'sec-head', false]] : []),
          [1, 12, 'new-area'],
          [1, 40, 'chip-freezer'],
          [1, 66, 'area-save'],
          [2, 14, 'contents-walk-in-fridge'],
          [2, 46, 'cont-pick', false],
          [3, 10, 'cont-pick'],
          [3, 38, 'cont-opt-2'],
          [3, 56, 'cont-add'],
          [4, 10, 'cont-close'],
          [4, 40, 'tab-stocktake'],
        ]}
      />
    </>
  );
}
