// admin.inventory.purchases-edit — correct a receipt already recorded (ARP-21064).
import { Finger, useStage } from '../../../ui/stage.jsx';
import { InventoryPage, StockView, useScroll, useTabScroll } from './screens.jsx';
import { GrnDrawer, PurchasesView } from './screens-purchases.jsx';

const LINES = ['Whole Chicken · kg — Raw', 'Lamb Shoulder · kg — Raw', 'Chicken Breast · kg — Raw', 'Chargrilled Mishkak Platter'];

export default function PurchasesEdit() {
  const s = useStage();
  const onPurchases = s.after(0, 26);
  const pageScroll = useTabScroll(s.phone ? [[0, 44, 'grn-4', 16, 420]] : []);
  const drawerScroll = useScroll([[4, 0, 'vat-prices', 16], [5, 0, 'vat-sum', 16]], s.phone ? 330 : 320);
  const changed = s.after(3, 16);
  const qty = changed ? s.typed('24', 3, 18, 8) : '25';
  const inc = s.after(4, 40);
  const sums = inc
    ? { net: '386.667', vat: '19.333', total: '406.000' }
    : changed ? { net: '406.000', vat: '20.300', total: '426.300' } : { net: '408.250', vat: '20.413', total: '428.663' };
  const st = {
    mode: 'edit',
    open: s.after(5, 46) ? 1 - s.prog(5, 46, 12) : s.prog(1, 18, 14),
    vendor: 'Al Rawahi Poultry & Meat LLC',
    ref: 'ARP-21064',
    lines: LINES.map((v, i) => ({
      value: v,
      qty: i === 0 ? qty : ['25', '40', '10', '80'][i],
      qtyFocus: i === 0 && s.after(3, 12) && !s.after(4, 0),
      cost: ['2.25', '4.7', '3.2', '1.65'][i],
    })),
    vat: true,
    vatInc: inc,
    vatPricesOpen: inc ? 0 : s.prog(4, 20, 8),
    sums,
    scroll: drawerScroll,
    ready: true,
    pressed: s.after(5, 40) && !s.after(5, 46),
  };
  const saved = s.after(5, 56);
  return (
    <>
      <InventoryPage tab={onPurchases ? 'purchases' : 'stock'} scroll={pageScroll}>
        {onPurchases ? (
          <PurchasesView opts={{ highlight: s.after(0, 40) ? 'ARP-21064' : undefined, totalOverride: saved ? { 'ARP-21064': { total: '406.000', vat: '19.333' } } : undefined }} />
        ) : <StockView />}
      </InventoryPage>
      <GrnDrawer st={st} />
      <Finger
        moves={[
          [0, 24, 'tab-purchases'],
          ...(s.phone ? [[0, 62, 'grn-4', false]] : []),
          [1, 16, s.phone ? 'grn-4' : 'edit-ARP-21064'],
          [1, 46, 'line0-qty', false],
          [2, 20, 'line0-qty', false],
          [2, 44, 'line0-cost', false],
          [3, 12, 'line0-qty'],
          [4, 18, 'vat-prices'],
          [4, 38, 'vatp-opt-1'],
          [5, 12, 'vat-sum', false],
          [5, 40, 'grn-record'],
          [5, 66, s.phone ? 'grn-4' : 'grn-4', false],
        ]}
      />
    </>
  );
}
