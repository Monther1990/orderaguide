// admin.feedback.overview — The stat cards and the 30-day trend bars.
import { Finger, useStage } from '../../../ui/stage.jsx';
import { FeedbackPage } from './screens.jsx';

export default function FeedbackOverview() {
  const s = useStage();
  let hiCard = null;
  if (s.after(1, 0) && !s.after(2, 0)) hiCard = s.after(1, 44) ? 'service' : s.after(1, 24) ? 'food' : 'overall';
  else if (s.after(2, 0) && !s.after(3, 0)) hiCard = 'responses';
  const scroll = s.phone ? 420 * s.prog(3, 0, 16) : 0;
  return (
    <>
      <FeedbackPage st={{ hiCard, scroll, bar: s.after(4, 18) ? 4 : -1 }} />
      <Finger
        moves={[
          [0, 40, 'card-overall', false],
          [1, 12, 'card-overall', false],
          [1, 32, 'card-food', false],
          [1, 52, 'card-service', false],
          [2, 14, 'card-responses', false],
          [3, 24, 'trend', false],
          [4, 16, 'bar-4'],
          [4, 46, 'trend-caption', false],
        ]}
      />
    </>
  );
}
