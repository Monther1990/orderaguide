// admin.inventory.transfers — the real one-branch screen, then (from the app's own text) the
// form a business with two branches gets. Saffron Table UAT has one branch, so the second part is
// shown with a made-up second branch ("Al Mouj").
import { Finger, useStage } from '../../../ui/stage.jsx';
import { InventoryPage, StockView, useTabScroll } from './screens.jsx';
import { TransferDrawer, TransfersView } from './screens-ops.jsx';
import { ING_PICK } from './screens-purchases.jsx';

export default function Transfers() {
  const s = useStage();
  const onTab = s.after(0, 26);
  const pageScroll = useTabScroll();
  const multi = s.after(2, 6);
  const search = s.typed('bas', 4, 14, 10);
  const picked = s.after(4, 35);
  const st = {
    open: s.after(4, 78) ? 1 - s.prog(4, 78, 12) : s.prog(2, 32, 14),
    srcOpen: s.after(3, 28) ? 0 : s.prog(3, 12, 8),
    src: s.after(3, 28) ? 'Muscat Waterfront' : null,
    dstOpen: s.after(3, 62) ? 0 : s.prog(3, 46, 8),
    dst: s.after(3, 62) ? 'Al Mouj' : null,
    line: {
      value: picked ? ING_PICK.basmati : null,
      open: picked ? 0 : s.prog(4, 10, 8),
      searchText: search,
      options: search ? [ING_PICK.basmati] : [ING_PICK.basmati, ING_PICK.breast, ING_PICK.milk],
      chosen: -1,
      qty: s.typed('5', 4, 52, 8),
      qtyFocus: s.after(4, 49) && !s.after(4, 70),
    },
    ready: s.after(4, 56),
    pressed: s.after(4, 72) && !s.after(4, 78),
  };
  return (
    <>
      <InventoryPage tab={onTab ? 'transfers' : 'stock'} scroll={pageScroll}>
        {onTab ? (
          <div style={{ opacity: multi ? s.prog(2, 6, 12) : 1 }}>
            <TransfersView mode={multi ? 'multi' : 'single'} glowEmpty={s.step === 1} newRow={s.prog(4, 88, 12)} />
          </div>
        ) : <StockView />}
      </InventoryPage>
      <TransferDrawer st={st} />
      <Finger
        moves={[
          [0, 24, 'tab-transfers'],
          ...(s.phone ? [[0, 62, 'sec-head', false]] : []),
          [1, 16, 'tr-empty', false],
          [2, 30, 'new-tr'],
          [2, 62, 'tr-src', false],
          [3, 10, 'tr-src'],
          [3, 26, 'src-opt-0'],
          [3, 44, 'tr-dst'],
          [3, 60, 'dst-opt-1'],
          [3, 78, 'tr-dst', false],
          [4, 8, 'tline-item'],
          [4, 34, 'tline-opt-0'],
          [4, 49, 'tline-qty'],
          [4, 72, 'tr-record'],
          [4, 100, 'tr-0', false],
        ]}
      />
    </>
  );
}
