// admin.feedback.read — Reading each guest's rating and comment in the list.
import { Finger, useStage } from '../../../ui/stage.jsx';
import { FeedbackPage } from './screens.jsx';

export default function FeedbackRead() {
  const s = useStage();
  const scroll = (s.phone ? 930 : 330) * s.prog(0, 10, 18);
  let hiRow = null;
  if (s.after(1, 0) && !s.after(4, 0)) hiRow = 'c';
  else if (s.after(4, 0)) hiRow = 'e';
  return (
    <>
      <FeedbackPage st={{ scroll, hiRow }} />
      <Finger
        moves={[
          [0, 44, 'row-a', false],
          [1, 14, 'stars-c', false],
          [2, 14, 'sub-c', false],
          [3, 14, 'meta-c', false],
          [4, 14, 'comment-e', false],
          [5, 14, 'meta-e', false],
        ]}
      />
    </>
  );
}
