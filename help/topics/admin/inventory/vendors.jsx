// admin.inventory.vendors — add a supplier (made-up phone and email on purpose).
import { Finger, useStage } from '../../../ui/stage.jsx';
import { InventoryPage, StockView, useTabScroll } from './screens.jsx';
import { VendorDrawer, VendorsView } from './screens-more.jsx';

export default function Vendors() {
  const s = useStage();
  const onTab = s.after(0, 26);
  const pageScroll = useTabScroll();
  const focus = [
    [2, 8, 'name'], [2, 46, 'contact'], [2, 80, 'phone'], [2, 104, 'email'], [3, 12, 'terms'], [3, 40, 'limit'], [4, 10, null],
  ].reduce((acc, [st, f, k]) => (s.after(st, f) ? k : acc), null);
  const d = {
    open: s.after(5, 20) ? 1 - s.prog(5, 20, 12) : s.prog(1, 18, 14),
    name: s.typed('Batinah Fresh Farms', 2, 12, 20),
    contact: s.typed('Khalid Al Hinai', 2, 50, 20),
    phone: s.typed('9000 0000', 2, 84, 20),
    email: s.typed('orders@vendor.example', 2, 108, 24),
    terms: s.typed('Net 30', 3, 16, 14),
    limit: s.typed('500.000', 3, 44, 14),
    focus,
    vat: s.after(4, 16),
    ready: s.after(2, 30),
    pressed: s.after(5, 14) && !s.after(5, 20),
  };
  return (
    <>
      <InventoryPage tab={onTab ? 'vendors' : 'stock'} scroll={pageScroll}>
        {onTab ? <VendorsView newRow={s.prog(5, 30, 12)} /> : <StockView />}
      </InventoryPage>
      <VendorDrawer d={d} />
      <Finger
        moves={[
          [0, 24, 'tab-vendors'],
          ...(s.phone ? [[0, 62, 'sec-head', false]] : []),
          [1, 16, 'new-vendor'],
          [1, 46, 'ven-name', false],
          [2, 8, 'ven-name'],
          [2, 46, 'ven-contact'],
          [2, 80, 'ven-phone'],
          [2, 104, 'ven-email'],
          [3, 12, 'ven-terms'],
          [3, 40, 'ven-limit'],
          [4, 14, 'ven-vat'],
          [5, 14, 'ven-save'],
          [5, 46, 'ven-new', false],
        ]}
      />
    </>
  );
}
