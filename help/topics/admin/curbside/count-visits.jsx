// admin.curbside.count-visits — Counting visits and paid orders per code.
import { Finger, useStage } from '../../../ui/stage.jsx';
import { CurbsidePage, LOT2, MOUJ } from './screens.jsx';

export default function CountVisits() {
  const s = useStage();
  const codes = [{ ...MOUJ, on: true, visits: 128, paid: 41 }, { ...LOT2, on: true, visits: 37, paid: 9 }];
  const scroll = s.phone ? 200 + s.prog(3, 0, 14) * 260 : 0;
  return (
    <>
      <CurbsidePage st={{ codes, countOn: s.prog(1, 18, 10), countFocus: s.after(0, 14) && !s.after(1, 4), cardFocus: s.after(3, 14) ? 'lot2' : null, scroll }} />
      <Finger
        moves={[
          [0, 30, 'count-visits', false],
          [1, 14, 'count-switch'],
          [2, 16, 'stats', false],
          [3, 16, 'stats-lot2', false],
        ]}
      />
    </>
  );
}
