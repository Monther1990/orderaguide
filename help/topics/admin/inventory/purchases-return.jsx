// admin.inventory.purchases-return — send goods back to a vendor (goods return).
import { Finger, useStage } from '../../../ui/stage.jsx';
import { InventoryPage, StockView, useTabScroll } from './screens.jsx';
import { GrnDrawer, ING_PICK, NEW_RETURN_ROW, PurchasesView } from './screens-purchases.jsx';

export default function PurchasesReturn() {
  const s = useStage();
  const onPurchases = s.after(0, 26);
  const pageScroll = useTabScroll();
  const search = s.typed('spin', 3, 46, 10);
  const picked = s.after(3, 67);
  const st = {
    open: s.after(4, 20) ? 1 - s.prog(4, 20, 12) : s.prog(1, 18, 14),
    type: s.after(2, 40) ? 'return' : 'receipt',
    typeOpen: s.after(2, 40) ? 0 : s.prog(2, 14, 8),
    vendorOpen: s.after(3, 26) ? 0 : s.prog(3, 10, 8),
    vendor: s.after(3, 26) ? 'Muscat Fresh Foods LLC' : null,
    ref: '',
    lines: [{
      value: picked ? ING_PICK.spinach : null,
      open: picked ? 0 : s.prog(3, 42, 8),
      searchText: search,
      options: search ? [ING_PICK.spinach] : [ING_PICK.basmati, ING_PICK.breast, ING_PICK.milk, ING_PICK.spinach],
      chosen: -1,
      qty: s.typed('3', 3, 84, 8),
      qtyFocus: s.after(3, 81) && !s.after(3, 97),
      cost: s.typed('1.200', 3, 100, 10),
      costFocus: s.after(3, 97) && !s.after(4, 6),
    }],
    ready: s.after(3, 112),
    pressed: s.after(4, 14) && !s.after(4, 20),
  };
  return (
    <>
      <InventoryPage tab={onPurchases ? 'purchases' : 'stock'} scroll={pageScroll}>
        {onPurchases ? <PurchasesView opts={{ newRow: s.after(4, 30) ? NEW_RETURN_ROW : null, newOpacity: s.prog(4, 30, 12) }} /> : <StockView />}
      </InventoryPage>
      <GrnDrawer st={st} />
      <Finger
        moves={[
          [0, 24, 'tab-purchases'],
          ...(s.phone ? [[0, 62, 'sec-head', false]] : []),
          [1, 16, 'new-grn'],
          [1, 46, 'grn-type', false],
          [2, 12, 'grn-type'],
          [2, 38, 'type-opt-1'],
          [2, 56, 'grn-type', false],
          [3, 8, 'grn-vendor'],
          [3, 24, 'vendor-opt-4'],
          [3, 40, 'line0-item'],
          [3, 66, 'line0-opt-0'],
          [3, 81, 'line0-qty'],
          [3, 97, 'line0-cost'],
          [4, 14, 'grn-record'],
          [4, 44, 'grn-0', false],
        ]}
      />
    </>
  );
}
