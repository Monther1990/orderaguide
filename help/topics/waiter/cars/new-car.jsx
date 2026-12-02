// waiter.cars.new-car — Curbside → + New curbside order → dishes → review → Car details (plate,
// type chip, optional mobile) → Pay later → the car waits in the list.
import { Finger, useStage } from '../../../ui/stage.jsx';
import { TABLES, dish } from '../common/data.js';
import { W } from '../common/labels.js';
import { Builder, ReviewSheet, TablesGrid, orderTotal } from '../common/screens.jsx';
import { WShell, WToast } from '../common/shell.jsx';
import { CarDetailsBody, CurbsideTab } from './screens.jsx';

export default function NewCar() {
  const s = useStage();
  const onCurb = s.after(0, 26);
  const lines = [{ d: dish('shuwa'), qty: 1 }, { d: dish('hammour'), qty: 1 }];
  const q = { shuwa: s.after(1, 52) ? 1 : 0, hammour: s.after(1, 78) ? 1 : 0 };
  const count = q.shuwa + q.hammour;
  const total = count === 2 ? orderTotal(lines) : count ? orderTotal([lines[0]]) : 0;
  const carStep = s.after(2, 52);
  const sent = s.after(5, 20);
  const plate = s.typed('12345 AB', 3, 16, 10);
  const chip = s.after(3, 62) ? 0 : -1;
  const reviewOpen = sent ? 1 - s.prog(5, 20, 10) : s.prog(2, 14, 12);
  return (
    <>
      {onCurb ? (
        <CurbsideTab cars={sent ? [{ type: 'Toyota', plate: '12345 AB', pickup: 'C-130', status: 'open' }] : []} cardOpacity={s.prog(5, 30, 12)} />
      ) : (
        <WShell tab="tables">
          <TablesGrid tables={TABLES} />
        </WShell>
      )}
      <Builder st={{ open: sent ? 1 - s.prog(5, 20, 12) : s.prog(1, 16, 12), q, count, total, dishes: [dish('machboos'), dish('shuwa'), dish('mishkak'), dish('hammour'), dish('prawns'), dish('taouk')], pressedBar: s.after(2, 8) && !s.after(2, 14) }} />
      <ReviewSheet
        st={{
          open: reviewOpen, lines, title: carStep ? W.carStep : W.reviewOrder, footer: carStep ? 'curb-car' : 'curb', ready: plate.length > 0,
          pressed: s.after(2, 46) && !s.after(2, 52) ? 'car' : s.after(5, 12) && !s.after(5, 20) ? 'later' : null,
          body: carStep ? (
            <CarDetailsBody st={{ count: 2, total: orderTotal(lines), plate, plateFocus: s.after(3, 12) && !s.after(3, 56), type: chip === 0 ? 'Toyota' : '', chip, phoneGlow: s.step === 4 }} />
          ) : null,
        }}
      />
      <WToast show={s.after(5, 60) ? 1 - s.prog(5, 60, 10) : s.prog(5, 28, 10)}>{s.tx(W.sentToKitchen)}</WToast>
      <Finger
        moves={[
          [0, 24, 'wnav-curbside'],
          [1, 14, 'curb-new'],
          [1, 50, 'dish-shuwa'],
          [1, 76, 'dish-hammour'],
          [2, 8, 'review-bar'],
          [2, 46, 'car-step'],
          [3, 12, 'plate-input'],
          [3, 60, 'chip-0'],
          [4, 16, 'car-phone', false],
          [5, 14, 'pay-later'],
          [6, 16, 'car-card', false],
        ]}
      />
    </>
  );
}
