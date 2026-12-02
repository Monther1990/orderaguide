// admin.inventory.packaging — the packaging layers (default → category → dish → per order) and the
// "Try an order" preview.
import { Finger, useStage } from '../../../ui/stage.jsx';
import { InventoryPage, StockView, useScroll } from './screens.jsx';
import { PackagingView } from './screens-more.jsx';

export default function Packaging() {
  const s = useStage();
  const phone = s.phone;
  const onTab = s.after(0, 26);
  const scroll = useScroll(
    phone
      ? [[0, 40, 'sec-head', 16, 116], [1, 0, 'pk-default', 16, 116], [3, 0, 'pk-cat', 16, 116], [4, 0, 'pk-exc', 16, 116], [5, 0, 'pk-order', 16, 116], [6, 0, 'pk-try', 16, 116]]
      : [[1, 0, 'pk-default', 16, 20], [3, 0, 'pk-cat', 16, 20], [4, 0, 'pk-exc', 16, 20], [5, 0, 'pk-order', 16, 20]],
    116,
  );
  const pk = {
    scroll,
    defGlow: s.step === 1 || s.step === 2,
    catOpen: s.after(3, 44) ? 0 : s.prog(3, 22, 8),
    desserts: s.prog(3, 46, 12),
    excGlow: s.step === 4,
    orderGlow: s.step === 5,
    tryGlow: s.step === 6,
    qty2: s.after(6, 22) ? 2 : 1,
  };
  return (
    <>
      <InventoryPage tab={onTab ? 'packaging' : 'stock'} scroll={scroll}>
        {onTab ? <PackagingView pk={pk} /> : <StockView />}
      </InventoryPage>
      <Finger
        moves={[
          [0, 24, 'tab-packaging'],
          ...(s.phone ? [[0, 62, 'sec-head', false]] : []),
          [1, 24, 'pk-def-rule', false],
          [2, 16, 'pk-def-rule-chips', false],
          [3, 20, 'pk-addcat'],
          [3, 42, 'cat-opt-0'],
          [3, 66, 'pk-dess-add', false],
          [4, 24, 'pk-exc', false],
          [5, 24, 'pk-order', false],
          [6, 20, 'pk-plus'],
          [6, 50, 'pk-total', false],
        ]}
      />
    </>
  );
}
