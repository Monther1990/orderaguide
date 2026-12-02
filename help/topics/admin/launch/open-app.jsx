// admin.launch.open-app — The four app cards and what each one opens.
import { Finger, useStage } from '../../../ui/stage.jsx';
import { LaunchPage, NewTab } from './screens.jsx';

export default function OpenApp() {
  const s = useStage();
  const pressed = s.after(2, 14) && !s.after(2, 20) ? 'pos' : s.after(3, 20) && !s.after(3, 26) ? 'kds' : s.after(4, 16) && !s.after(4, 22) ? 'waiter' : s.after(5, 16) && !s.after(5, 22) ? 'special' : null;
  const focus = s.after(3, 26) && !s.after(4, 10) ? 'kds' : s.after(4, 22) && !s.after(5, 10) ? 'waiter' : s.after(5, 22) ? 'special' : null;
  const tab = s.after(3, 0) ? 1 - s.prog(3, 0, 12) : s.prog(2, 20, 14);
  return (
    <>
      <LaunchPage st={{ pressed, focus, captionFocus: s.after(1, 10) && !s.after(2, 4) }} />
      <NewTab open={tab} app="pos" />
      <Finger
        moves={[
          [0, 30, 'card-pos', false],
          [1, 12, 'caption', false],
          [2, 14, 'card-pos'],
          [3, 20, 'card-kds'],
          [4, 16, 'card-waiter'],
          [5, 16, 'card-special'],
        ]}
      />
    </>
  );
}
