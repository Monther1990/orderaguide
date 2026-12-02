// admin.inventory.purchases-attach — attach the supplier's invoice to a receipt later, and view it.
import { Finger, useStage } from '../../../ui/stage.jsx';
import { InventoryPage, StockView, useTabScroll } from './screens.jsx';
import { AttachViewer, PurchasesView } from './screens-purchases.jsx';

export default function PurchasesAttach() {
  const s = useStage();
  const onPurchases = s.after(0, 26);
  const pageScroll = useTabScroll(s.phone ? [[0, 44, 'grn-1', 16, 380]] : []);
  const attached = s.after(3, 16);
  const second = s.after(4, 16);
  const open = second ? s.prog(4, 16, 10) : s.prog(1, 18, 10) - s.prog(3, 16, 10);
  const v = { open, hasPhoto: s.after(2, 18), photo: second ? 1 : s.prog(2, 18, 12) };
  return (
    <>
      <InventoryPage tab={onPurchases ? 'purchases' : 'stock'} scroll={pageScroll}>
        {onPurchases ? (
          <PurchasesView opts={{ highlight: s.after(0, 40) ? 'MFM-1102' : undefined, attached: attached ? { 'MFM-1102': true } : {}, attachGlow: s.step === 3 ? 'MFM-1102' : undefined }} />
        ) : <StockView />}
      </InventoryPage>
      <AttachViewer v={v} />
      <Finger
        moves={[
          [0, 24, 'tab-purchases'],
          ...(s.phone ? [[0, 62, 'grn-1', false]] : []),
          [1, 16, 'attach-MFM-1102'],
          [1, 44, 'viewer-photo', false],
          [2, 16, 'viewer-photo'],
          [3, 14, 'viewer-close'],
          [3, 40, 'att-MFM-1102', false],
          [4, 14, 'att-MFM-1102'],
          [4, 44, 'viewer-original', false],
          [5, 16, 'viewer-remove', false],
        ]}
      />
    </>
  );
}
