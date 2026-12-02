// waiter.ordering.other-system — record a Talabat order: Menu tab → + New Talabat order → their
// order number → Add the items → review (already paid) → Send to kitchen → today's list.
// The button only shows when the restaurant has "other systems" switched on (not on for Saffron).
import { Finger, useStage } from '../../../ui/stage.jsx';
import { TABLES, dish } from '../common/data.js';
import { Builder, ReviewSheet, TablesGrid, orderTotal } from '../common/screens.jsx';
import { WShell } from '../common/shell.jsx';
import { MenuTab, OsysSheet } from './screens.jsx';

export default function OtherSystem() {
  const s = useStage();
  const onMenu = s.after(0, 32);
  const sent = s.after(5, 20);
  const lines = [{ d: dish('shuwa'), qty: 1 }];
  const added = s.after(3, 50);
  return (
    <>
      {onMenu ? (
        <MenuTab today={sent} todayOpen={s.after(6, 18)} rowGlow={s.after(6, 18)} />
      ) : (
        <WShell tab="tables">
          <TablesGrid tables={TABLES} />
        </WShell>
      )}
      <OsysSheet
        st={{
          open: s.after(3, 16) ? 1 - s.prog(3, 16, 8) : s.prog(1, 18, 14),
          ref: s.typed('48213', 2, 22, 10), refFocus: s.after(2, 16) && !s.after(3, 8),
          pressed: s.after(3, 10) && !s.after(3, 16),
        }}
      />
      <Builder st={{ open: sent ? 1 - s.prog(5, 20, 12) : s.prog(3, 16, 14), q: { shuwa: added ? 1 : 0 }, count: added ? 1 : 0, total: orderTotal(lines), pressedBar: s.after(4, 12) && !s.after(4, 18) }} />
      <ReviewSheet st={{ open: sent ? 1 - s.prog(5, 20, 10) : s.prog(4, 18, 14), lines, footer: 'osys', ref: '48213', pressed: s.after(5, 12) && !s.after(5, 20) ? 'send' : null }} />
      <Finger
        moves={[
          [0, 30, 'wnav-menu'],
          [1, 16, 'osys-btn'],
          [2, 8, 'osys-chip', false],
          [2, 20, 'osys-ref'],
          [3, 10, 'osys-start'],
          [3, 48, 'dish-shuwa'],
          [4, 14, 'review-bar'],
          [4, 50, 'osys-paid', false],
          [5, 14, 'osys-send'],
          [6, 16, 'osys-today'],
        ]}
      />
    </>
  );
}
