// admin.curbside.overview — How curbside ordering works (the three steps + a live code).
import { Finger, useStage } from '../../../ui/stage.jsx';
import { CurbsidePage } from './screens.jsx';

export default function Overview() {
  const s = useStage();
  const stepFocus = s.after(1, 10) && !s.after(2, 6) ? 1 : s.after(2, 10) && !s.after(3, 6) ? 2 : s.after(3, 10) && !s.after(4, 4) ? 3 : 0;
  const scroll = 0;
  return (
    <>
      <CurbsidePage st={{ stepFocus, cardFocus: s.after(4, 12) ? 'mouj' : null, scroll }} />
      <Finger
        moves={[
          [0, 34, 'thumb', false],
          [1, 12, 'how-1', false],
          [2, 12, 'how-2', false],
          [3, 12, 'how-3', false],
          [4, 18, 'status', false],
        ]}
      />
    </>
  );
}
