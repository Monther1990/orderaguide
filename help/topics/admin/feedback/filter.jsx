// admin.feedback.filter — Showing one star rating at a time to find unhappy guests fast.
import { Finger, useStage } from '../../../ui/stage.jsx';
import { FeedbackPage } from './screens.jsx';

export default function FeedbackFilter() {
  const s = useStage();
  let filter = 'all';
  if (s.after(1, 18)) filter = 2;
  if (s.after(3, 18)) filter = 1;
  if (s.after(4, 18)) filter = 'all';
  const scroll = (s.phone ? 880 : 0) * s.prog(0, 6, 18);
  return (
    <>
      <FeedbackPage st={{ filter, scroll, hiRow: s.after(2, 0) && !s.after(3, 18) ? 'g' : null }} />
      <Finger
        moves={[
          [0, 40, 'f-all', false],
          [1, 16, 'f-2'],
          [2, 16, 'comment-g', false],
          [3, 16, 'f-1'],
          [3, 44, 'empty', false],
          [4, 16, 'f-all'],
        ]}
      />
    </>
  );
}
