// admin.inventory.adjustments-wastage — write off spoiled stock, then read a record's value lost.
import { Finger, useStage } from '../../../ui/stage.jsx';
import { InventoryPage, StockView, useTabScroll } from './screens.jsx';
import { AdjDetail, AdjDrawer, AdjustmentsView } from './screens-ops.jsx';
import { ING_PICK } from './screens-purchases.jsx';

export default function AdjustmentsWastage() {
  const s = useStage();
  const onTab = s.after(0, 26);
  const pageScroll = useTabScroll();
  const search = s.typed('milk', 3, 72, 10);
  const picked = s.after(3, 93);
  const st = {
    open: s.after(5, 20) ? 1 - s.prog(5, 20, 12) : s.prog(1, 18, 14),
    typeOpen: s.after(2, 66) ? 0 : s.prog(2, 14, 8),
    reason: s.typed('Milk left out after service', 3, 14, 18),
    reasonFocus: s.after(3, 10) && !s.after(3, 64),
    line: {
      value: picked ? ING_PICK.milk : null,
      open: picked ? 0 : s.prog(3, 68, 8),
      searchText: search,
      options: search ? [ING_PICK.milk] : [ING_PICK.basmati, ING_PICK.breast, ING_PICK.milk],
      chosen: -1,
      qty: s.typed('2', 3, 108, 8),
      qtyFocus: s.after(3, 105) && !s.after(4, 6),
    },
    photo: s.prog(4, 18, 10),
    ready: s.after(3, 112),
    pressed: s.after(5, 14) && !s.after(5, 20),
  };
  return (
    <>
      <InventoryPage tab={onTab ? 'adjustments' : 'stock'} scroll={pageScroll}>
        {onTab ? <AdjustmentsView newRow={s.prog(5, 30, 12)} highlight={s.step === 6 ? 1 : -1} /> : <StockView />}
      </InventoryPage>
      <AdjDrawer st={st} />
      <AdjDetail open={s.prog(6, 16, 14)} />
      <Finger
        moves={[
          [0, 24, 'tab-adjustments'],
          ...(s.phone ? [[0, 62, 'sec-head', false]] : []),
          [1, 16, 'new-adj'],
          [1, 46, 'adj-type', false],
          [2, 12, 'adj-type'],
          [2, 30, 'adjtype-opt-1', false],
          [2, 46, 'adjtype-opt-2', false],
          [2, 64, 'adjtype-opt-0'],
          [2, 80, 'adj-type', false],
          [3, 10, 'adj-reason'],
          [3, 68, 'aline-item'],
          [3, 92, 'aline-opt-0'],
          [3, 105, 'aline-qty'],
          [4, 16, 'adj-photo'],
          [5, 14, 'adj-record'],
          [5, 44, 'adj-0', false],
          [6, 14, 'adj-1'],
          [6, 50, 'value-lost', false],
        ]}
      />
    </>
  );
}
