// waiter.ordering.take-order — free table → New order → guests → dish photos → options → review →
// kitchen note → Send to kitchen.
import { Finger, useStage } from '../../../ui/stage.jsx';
import { TABLES, dish } from '../common/data.js';
import { W } from '../common/labels.js';
import { Builder, GuestsSheet, OptionSheet, ReviewSheet, TableSheet, TablesGrid, orderTotal } from '../common/screens.jsx';
import { WShell, WToast } from '../common/shell.jsx';

export default function TakeOrder() {
  const s = useStage();
  const sent = s.after(6, 20);
  const shuwa = dish('shuwa');
  const machboos = dish('machboos');
  const q = { shuwa: s.after(2, 18) ? 1 : 0, machboos: s.after(3, 64) ? 1 : 0 };
  const lines = [
    { d: shuwa, qty: 1, note: s.typed(s.ar ? 'بدون بصل' : 'No onions', 5, 22, 10), noteFocus: s.after(5, 18) && !s.after(6, 8) },
    { d: machboos, qty: 1, opt: 'Saffron Rice' },
  ];
  const count = q.shuwa + q.machboos;
  const total = count === 2 ? orderTotal(lines) : count === 1 ? orderTotal([lines[0]]) : 0;
  const tables = sent ? TABLES.map((t) => (t.n === 'T-3' ? { ...t, total: orderTotal(lines), min: 1, pax: 4 } : t)) : TABLES;
  const builderOpen = sent ? 1 - s.prog(6, 20, 12) : s.prog(1, 70, 14);
  return (
    <>
      <WShell tab="tables">
        <TablesGrid tables={tables} glow={{ 'T-3': s.after(6, 34) ? 0.8 : 0 }} />
      </WShell>
      <TableSheet st={{ open: s.after(1, 70) ? 0 : s.prog(0, 52, 14), n: 'T-3', mode: 'free', pressed: s.after(1, 12) && !s.after(1, 18) ? 'new' : null }} />
      <GuestsSheet
        st={{
          open: s.after(1, 70) ? 1 - s.prog(1, 70, 8) : s.prog(1, 16, 12), n: 'T-3', mode: 'seat', hint: true,
          chosen: s.after(1, 44) ? 4 : null, pressed: s.after(1, 64) && !s.after(1, 70),
        }}
      />
      <Builder st={{ open: builderOpen, title: 'T-3', q, count, total, pressedBar: s.after(4, 12) && !s.after(4, 18) }} />
      <OptionSheet d={machboos} st={{ open: s.after(3, 64) ? 1 - s.prog(3, 64, 10) : s.prog(3, 12, 12), chosen: s.after(3, 42) ? 0 : -1, pressed: s.after(3, 60) && !s.after(3, 66) }} />
      <ReviewSheet st={{ open: sent ? 1 - s.prog(6, 20, 10) : s.prog(4, 18, 14), lines, footer: 'new', pressed: s.after(6, 12) && !s.after(6, 20) ? 'send' : null }} />
      <WToast show={s.prog(6, 30, 10)}>{s.tx(W.sentToKitchen)}</WToast>
      <Finger
        moves={[
          [0, 50, 'table-T-3'],
          [1, 14, 'sheet-new-order'],
          [1, 42, 'pax-4'],
          [1, 64, 'guests-save'],
          [2, 16, 'dish-shuwa'],
          [3, 10, 'dish-machboos'],
          [3, 40, 'opt-0'],
          [3, 60, 'opt-add'],
          [4, 14, 'review-bar'],
          [5, 16, 'note-0'],
          [6, 14, 'send-btn'],
          [6, 40, 'table-T-3', false],
        ]}
      />
    </>
  );
}
