// admin.inventory.production-batch — record a batch of Spiced Lamb Filling.
import { Finger, useStage } from '../../../ui/stage.jsx';
import { InventoryPage, StockView, useScroll } from './screens.jsx';
import { ProduceDrawer, ProductionView } from './screens-more.jsx';

export default function ProductionBatch() {
  const s = useStage();
  const onTab = s.after(0, 26);
  const scroll = useScroll(
    s.phone
      ? [[0, 40, 'sec-head', 16, 116], [1, 0, 'lamb-card', 16, 116], [4, 30, 'batch-0', 16, 520], [5, 0, 'lamb-serves', 16, 300]]
      : [[4, 30, 'batch-0', 16, 560], [5, 0, 0, 16]],
    116,
  );
  const d = {
    open: s.after(4, 20) ? 1 - s.prog(4, 20, 12) : s.prog(2, 18, 14),
    n: s.typed('2', 3, 16, 8),
    focus: s.after(3, 12) && !s.after(4, 8),
    pressed: s.after(4, 14) && !s.after(4, 20),
  };
  return (
    <>
      <InventoryPage tab={onTab ? 'production' : 'stock'} scroll={scroll}>
        {onTab ? <ProductionView pv={{ produced: s.after(4, 24), cardGlow: s.step === 1, servesGlow: s.step === 5 }} /> : <StockView />}
      </InventoryPage>
      <ProduceDrawer d={d} />
      <Finger
        moves={[
          [0, 24, 'tab-production'],
          ...(s.phone ? [[0, 62, 'sec-head', false]] : []),
          [1, 20, 'lamb-card', false],
          [2, 16, 'lamb-produce'],
          [2, 46, 'prod-n', false],
          [3, 12, 'prod-n'],
          [3, 44, 'prod-sum', false],
          [4, 14, 'prod-record'],
          [4, 50, 'batch-0', false],
          [5, 20, 'lamb-serves', false],
        ]}
      />
    </>
  );
}
