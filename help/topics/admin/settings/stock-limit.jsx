// admin.settings.stock-limit — Inventory & daily email → Limit sales by ingredient stock.
import { Finger, useStage } from '../../../ui/stage.jsx';
import { InventoryTab, RestaurantTab, SaveBar, SettingsPage, saveFlow } from './screens.jsx';

export default function StockLimit() {
  const s = useStage();
  const onTab = s.after(0, 26);
  const scroll = s.phone ? s.prog(1, 0, 14) * 120 : 0;
  const sv = saveFlow(s, 4);
  const show = s.prog(2, 20, 12) * (1 - sv.gone);
  return (
    <>
      <SettingsPage tab={onTab ? 'inventory' : 'restaurant'} strip="inventory" scroll={onTab ? scroll : 0} dirty={show > 0.5 ? 'inventory' : null}>
        {onTab ? <InventoryTab st={{ limit: s.prog(2, 18, 8) }} /> : <RestaurantTab />}
      </SettingsPage>
      <SaveBar n={1} show={show} saving={sv.saving} pressed={sv.pressed} />
      <Finger
        moves={[
          [0, 24, 'tab-inventory'],
          [1, 18, 'sw-limit', false],
          [2, 16, 'sw-limit'],
          [3, 16, 'row-limit', false],
          [4, 16, 'save-changes'],
        ]}
      />
    </>
  );
}
