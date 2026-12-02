// admin.inventory.purchases-grn — record a delivery (goods receipt) with the invoice photo.
import { Finger, useStage } from '../../../ui/stage.jsx';
import { InventoryPage, StockView, useScroll, useTabScroll } from './screens.jsx';
import { GrnDrawer, ING_PICK, NEW_GRN_ROW, PurchasesView } from './screens-purchases.jsx';

export default function PurchasesGrn() {
  const s = useStage();
  const onPurchases = s.after(0, 26);
  const pageScroll = useTabScroll();
  const drawerScroll = useScroll([[4, 0, 'grn-vat', 16], [5, 0, 'grn-photo', 16]], s.phone ? 330 : 300);
  const search = s.typed('milk', 3, 18, 10);
  const picked = s.after(3, 41);
  const st = {
    open: s.after(6, 20) ? 1 - s.prog(6, 20, 12) : s.prog(1, 18, 14),
    vendorOpen: s.after(2, 31) ? 0 : s.prog(2, 12, 8),
    vendor: s.after(2, 31) ? 'Oman Dairy Fresh' : null,
    ref: s.typed('ODF-77340', 2, 50),
    refFocus: s.after(2, 47) && !s.after(3, 8),
    lines: [{
      value: picked ? ING_PICK.milk : null,
      open: picked ? 0 : s.prog(3, 12, 8),
      searchText: search,
      options: search ? [ING_PICK.milk] : [ING_PICK.basmati, ING_PICK.breast, ING_PICK.milk, ING_PICK.spinach],
      chosen: -1,
      qty: s.typed('50', 3, 58, 8),
      qtyFocus: s.after(3, 55) && !s.after(3, 75),
      cost: s.typed('0.690', 3, 80, 10),
      costFocus: s.after(3, 77) && !s.after(4, 6),
    }],
    vat: s.after(4, 18),
    sums: { net: '34.500', vat: '1.725', total: '36.225' },
    photo: s.prog(5, 18, 10),
    scroll: drawerScroll,
    ready: s.after(3, 90),
    pressed: s.after(6, 14) && !s.after(6, 20),
  };
  return (
    <>
      <InventoryPage tab={onPurchases ? 'purchases' : 'stock'} scroll={pageScroll}>
        {onPurchases ? <PurchasesView opts={{ newRow: s.after(6, 30) ? NEW_GRN_ROW : null, newOpacity: s.prog(6, 30, 12) }} /> : <StockView />}
      </InventoryPage>
      <GrnDrawer st={st} />
      <Finger
        moves={[
          [0, 24, 'tab-purchases'],
          ...(s.phone ? [[0, 62, 'sec-head', false]] : []),
          [1, 16, 'new-grn'],
          [1, 46, 'grn-vendor', false],
          [2, 10, 'grn-vendor'],
          [2, 30, 'vendor-opt-5'],
          [2, 46, 'grn-ref'],
          [3, 10, 'line0-item'],
          [3, 40, 'line0-opt-0'],
          [3, 55, 'line0-qty'],
          [3, 77, 'line0-cost'],
          [4, 16, 'grn-vat'],
          [5, 16, 'grn-photo'],
          [6, 14, 'grn-record'],
          [6, 44, 'grn-0', false],
        ]}
      />
    </>
  );
}
