// admin.inventory.purchases-grn — Recording a delivery (goods receipt) with a photo of the invoice.
import { Finger, useStage } from '../../../ui/stage.jsx';
import { GrnDrawer, InventoryPage, PurchasesView, StockView } from './screens.jsx';

export default function PurchasesGrn() {
  const s = useStage();
  const onPurchases = s.after(0, 26);
  const open = s.after(6, 20) ? 1 - s.prog(6, 20, 12) : s.prog(1, 18, 14);
  const vendorOpen = s.after(2, 31) ? 0 : s.prog(2, 12, 8);
  const lineOpen = s.after(3, 29) ? 0 : s.prog(3, 12, 8);
  const st = {
    open,
    vendorOpen,
    vendor: s.after(2, 31),
    ref: s.typed('ODF-77340', 2, 50),
    refFocus: s.after(2, 47) && !s.after(3, 8),
    lineOpen,
    item: s.after(3, 29),
    qty: s.typed('30', 3, 46, 8),
    qtyFocus: s.after(3, 43) && !s.after(3, 62),
    cost: s.typed('1.200', 3, 68, 10),
    costFocus: s.after(3, 65) && !s.after(4, 6),
    photo: s.prog(4, 22, 10),
    scroll: s.prog(4, 0, 10) * (s.phone ? 70 : 40),
    vat: s.after(5, 12),
    ready: s.after(3, 75),
    pressed: s.after(6, 14) && !s.after(6, 20),
  };
  return (
    <>
      <InventoryPage tab={onPurchases ? 'purchases' : 'stock'}>
        {onPurchases ? <PurchasesView withNew={s.prog(6, 30, 12)} /> : <StockView />}
      </InventoryPage>
      <GrnDrawer st={st} />
      <Finger
        moves={[
          [0, 24, 'tab-purchases'],
          [1, 16, 'new-grn'],
          [2, 10, 'grn-vendor'],
          [2, 30, 'vendor-opt-5'],
          [2, 46, 'grn-ref'],
          [3, 10, 'grn-item'],
          [3, 28, 'item-opt-0'],
          [3, 42, 'grn-qty'],
          [3, 64, 'grn-cost'],
          [4, 14, 'grn-photo'],
          [5, 12, 'grn-vat'],
          [6, 14, 'grn-record'],
          [6, 40, 'grn-0', false],
        ]}
      />
    </>
  );
}
