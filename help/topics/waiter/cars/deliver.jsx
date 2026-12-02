// waiter.cars.deliver — a curbside order is READY: open the car, collect (card), Delivered to car.
import { Finger, useStage } from '../../../ui/stage.jsx';
import { W } from '../common/labels.js';
import { PaySheet } from '../common/screens.jsx';
import { WToast } from '../common/shell.jsx';
import { CarSheet, CurbsideTab } from './screens.jsx';

const CAR = { type: 'Toyota', plate: '12345 AB', pickup: 'C-130', status: 'ready' };

export default function Deliver() {
  const s = useStage();
  const paid = s.after(3, 86);
  const done = s.after(4, 20);
  const pulse = (Math.sin((s.frame / 30) * Math.PI * 2) + 1) / 2; // 1 s green pulse, as in the app
  const method = s.after(3, 46) ? 'card' : 'cash';
  return (
    <>
      <CurbsideTab cars={s.after(4, 34) ? [] : [CAR]} ring={done ? 0 : 1 + pulse * 4} cardOpacity={done ? 1 - s.prog(4, 22, 12) : 1} />
      <CarSheet st={{ open: done ? 1 - s.prog(4, 20, 12) : s.prog(1, 18, 14), car: CAR, paid, pressed: s.after(3, 8) && !s.after(3, 14) ? 'collect' : s.after(4, 12) && !s.after(4, 20) ? 'delivered' : null }} />
      <PaySheet st={{ open: s.after(3, 84) ? 1 - s.prog(3, 84, 10) : s.prog(3, 14, 12), amount: 15.54, method, pressed: s.after(3, 78) && !s.after(3, 84) }} />
      <WToast top={56} show={s.after(4, 10) ? 1 - s.prog(4, 10, 8) : s.prog(3, 88, 8)}>{s.tx(W.paymentCollected)}</WToast>
      <WToast show={s.after(5, 50) ? 1 - s.prog(5, 50, 10) : s.prog(4, 26, 10)}>{s.tx(W.deliveredToCarToast)}</WToast>
      <Finger
        moves={[
          [0, 40, 'car-card', false],
          [1, 16, 'car-card'],
          [2, 16, 'pay-first', false],
          [3, 8, 'car-collect'],
          [3, 44, 'pay-card'],
          [3, 78, 'pay-collect'],
          [4, 14, 'delivered-btn'],
          [5, 16, 'no-cars', false],
        ]}
      />
    </>
  );
}
