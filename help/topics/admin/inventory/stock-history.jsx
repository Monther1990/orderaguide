// admin.inventory.stock-history — the History / Log panel of a dish.
import { Finger, useStage } from '../../../ui/stage.jsx';
import { Empty, HistoryList, InventoryPage, OwnDishSheet, RecipeDishSheet, SidePanel, StockView, useScroll } from './screens.jsx';
import { L } from './labels.js';

export default function StockHistory() {
  const s = useStage();
  const phone = s.phone;
  const scroll = useScroll(phone ? [[0, 8, 'row-0', 16, 300]] : [], 300);
  // first panel: Mishkak history
  const p1open = phone ? s.prog(1, 48, 14) : s.prog(1, 18, 14);
  const p1 = s.after(4, 12) ? Math.max(0, 1 - s.prog(4, 12, 10)) : p1open;
  const ownSheet = phone ? (s.after(1, 46) ? 0 : s.prog(1, 16, 14)) : 0;
  const recipeSheet = phone ? (s.after(4, 66) ? 0 : s.prog(4, 42, 14)) : 0;
  const p2 = phone ? s.prog(4, 68, 14) : s.prog(4, 42, 14);
  return (
    <>
      <InventoryPage tab="stock" scroll={scroll}>
        <StockView st={{ focusRow: s.step < 4 ? 0 : 1 }} />
      </InventoryPage>
      {phone && <OwnDishSheet open={ownSheet} />}
      {phone && <RecipeDishSheet open={recipeSheet} />}
      {p1 > 0 && (
        <SidePanel open={p1} title="Chargrilled Mishkak Platter" closeTid="hist-close">
          <HistoryList glowOrder={s.step === 2 && !s.after(2, 40)} glowGrn={s.step === 2 && s.after(2, 42)} glowAfter={s.step === 3} />
        </SidePanel>
      )}
      {p2 > 0 && (
        <SidePanel open={p2} title="Grilled Tiger Prawns">
          <div ref={s.target('no-move')}><Empty style={{ padding: '30px 0' }}>{s.tx(L.noMovement)}</Empty></div>
        </SidePanel>
      )}
      <Finger
        moves={[
          [0, 30, 'row-0', false],
          ...(phone ? [[1, 14, 'row-0'], [1, 44, 'sheet-history']] : [[1, 16, 'log-0'], [1, 48, 'hist-0', false]]),
          [2, 12, 'hist-0', false],
          [2, 44, 'hist-grn', false],
          [3, 16, 'hist-after', false],
          [4, 10, 'hist-close'],
          ...(phone ? [[4, 40, 'row-1'], [4, 64, 'sheet-log'], [4, 92, 'no-move', false]] : [[4, 40, 'log-1'], [4, 70, 'no-move', false]]),
        ]}
      />
    </>
  );
}
