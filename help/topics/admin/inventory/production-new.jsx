// admin.inventory.production-new — set up a prep recipe (Brewed Tea) and link the dish that uses it.
import { Finger, useStage } from '../../../ui/stage.jsx';
import { InventoryPage, StockView, useScroll, useTabScroll } from './screens.jsx';
import { PrepDrawer, ProductionView } from './screens-more.jsx';

export default function ProductionNew() {
  const s = useStage();
  const onTab = s.after(0, 26);
  const pageScroll = useTabScroll();
  const drawerScroll = useScroll([[4, 0, 'prep-ing0', 16], [5, 0, 'prep-menu', 16], [6, 0, 'prep-cost', 16]], s.phone ? 330 : 300);
  const ing = s.after(4, 48) ? 2 : s.after(4, 18) ? 1 : 0;
  const d = {
    open: s.after(6, 46) ? 1 - s.prog(6, 46, 12) : s.prog(1, 18, 14),
    name: s.typed('Brewed Tea', 2, 14, 16),
    nameFocus: s.after(2, 10) && !s.after(2, 42),
    unitMl: s.after(2, 46),
    yield: s.typed('5000', 2, 66, 10),
    yieldFocus: s.after(2, 62) && !s.after(3, 8),
    min: s.typed('1000', 3, 16, 10),
    max: s.typed('5000', 3, 44, 10),
    ing,
    menu: s.after(5, 14),
    menuQty: s.typed('150', 5, 40, 10),
    qtyFocus: s.after(5, 36) && !s.after(6, 4),
    scroll: drawerScroll,
    ready: s.after(4, 48),
    pressed: s.after(6, 40) && !s.after(6, 46),
  };
  return (
    <>
      <InventoryPage tab={onTab ? 'production' : 'stock'} scroll={pageScroll}>
        {onTab ? <ProductionView pv={{ newCard: s.prog(6, 56, 12) }} /> : <StockView />}
      </InventoryPage>
      <PrepDrawer d={d} />
      <Finger
        moves={[
          [0, 24, 'tab-production'],
          ...(s.phone ? [[0, 62, 'sec-head', false]] : []),
          [1, 16, 'new-prep'],
          [1, 46, 'prep-name', false],
          [2, 10, 'prep-name'],
          [2, 44, 'prep-unit'],
          [2, 62, 'prep-yield'],
          [3, 12, 'prep-min'],
          [3, 40, 'prep-max'],
          [4, 16, 'prep-add-ing'],
          [4, 46, 'prep-add-ing'],
          [5, 12, 'prep-menu'],
          [5, 36, 'prep-menu-qty'],
          [6, 12, 'prep-cost', false],
          [6, 40, 'prep-save'],
          [6, 74, 'tea-card', false],
        ]}
      />
    </>
  );
}
