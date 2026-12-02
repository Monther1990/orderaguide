// admin.inventory.overview — how the Inventory tabs work together, from delivery to plate.
import { Finger, useStage } from '../../../ui/stage.jsx';
import { INV_TABS, InventoryPage, StockView } from './screens.jsx';
import { PurchasesView } from './screens-purchases.jsx';
import { AdjustmentsView, StocktakeView } from './screens-ops.jsx';
import { RecipeEditor } from './screens-ing.jsx';
import { PackagingView, ProductionView, StorageView, VendorsView } from './screens-more.jsx';

const TAPS = [
  [1, 16, 'vendors'], [2, 16, 'purchases'], [3, 16, 'recipes'], [4, 16, 'stock'],
  [5, 14, 'adjustments'], [5, 50, 'stocktake'], [6, 14, 'production'], [6, 40, 'storage'], [6, 66, 'packaging'],
];

export default function Overview() {
  const s = useStage();
  let tab = 'stock';
  for (const [st, f, id] of TAPS) if (s.after(st, f + 2)) tab = id;
  // Step 1: the tab row lights up one tab after another.
  const glowIdx = s.step === 0 ? Math.floor((s.local - 12) / 8) : -1;
  const glow = glowIdx >= 0 && glowIdx < INV_TABS.length ? INV_TABS[glowIdx].id : undefined;
  const view = {
    stock: <StockView st={{ focusRow: s.step === 4 ? 1 : -1, prawnsDrop: s.after(4, 50) }} />,
    vendors: <VendorsView />,
    purchases: <PurchasesView opts={{ highlight: s.step === 2 && s.after(2, 24) ? 'ODF-77290' : undefined }} />,
    recipes: <RecipeEditor r={{ withRice: 1, riceChosen: true, riceQty: '0.22', on: true }} />,
    adjustments: <AdjustmentsView />,
    stocktake: <StocktakeView />,
    production: <ProductionView />,
    storage: <StorageView />,
    packaging: <PackagingView />,
  }[tab];
  return (
    <>
      <InventoryPage tab={tab} glow={glow}>{view}</InventoryPage>
      <Finger
        moves={[...TAPS.map(([st, f, id]) => [st, f, `tab-${id}`]), [4, 46, s.phone ? 'tab-stock' : 'instock-1', false]].sort((a, b) => a[0] - b[0] || a[1] - b[1])}
      />
    </>
  );
}
