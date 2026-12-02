// admin.onboarding.team-finish — Step 6: add a team member, finish, the checklist.
import { Toast } from '../../../ui/kit.jsx';
import { Finger, useStage } from '../../../ui/stage.jsx';
import { FinishStep, SetupPage, TeamStep } from './screens.jsx';
import { L } from './labels.js';

const DOTS = '••••••••';

export default function TeamFinish() {
  const s = useStage();
  const done = s.after(4, 18);
  const st = {
    name: s.typed('Omar Said', 1, 12, 20),
    nameFocus: s.after(1, 8) && !s.after(1, 30),
    roleOpen: s.after(1, 46) ? 0 : s.prog(1, 32, 6),
    role: s.after(1, 46),
    email: s.typed('omar@example.com', 1, 64, 30),
    emailFocus: s.after(1, 60) && !s.after(1, 84),
    pw: s.typed(DOTS, 1, 90, 15),
    pwFocus: s.after(1, 86) && !s.after(2, 4),
    outletFocus: s.after(2, 16) && !s.after(3, 4),
    added: s.prog(3, 16, 8),
    pressedAdd: s.after(3, 14) && !s.after(3, 18),
    pressed: s.after(4, 14) && !s.after(4, 18),
  };
  const down = 0;
  return (
    <>
      <SetupPage progress={done ? (5 + s.prog(4, 16, 16)) / 6 : 5 / 6} enter={done ? s.prog(4, 20, 12) : 1} scroll={done ? 0 : down}>
        {done ? <FinishStep st={{ pressed: s.after(5, 16) && !s.after(5, 22) }} /> : <TeamStep st={st} />}
      </SetupPage>
      <Toast show={s.prog(3, 18, 8) * (1 - s.prog(4, 10, 8))}>{s.tx(L.teamAdded)}</Toast>
      <Finger
        moves={[
          [0, 30, 'ob-caption', false],
          [1, 8, 'ob-tname'],
          [1, 32, 'ob-role'],
          [1, 46, 'ob-role-opt-1'],
          [1, 60, 'ob-temail'],
          [1, 86, 'ob-tpw'],
          [2, 14, 'ob-outlet'],
          [3, 14, 'ob-addmember'],
          [4, 14, 'ob-finish'],
          [4, 40, 'ob-checklist', false],
          [5, 16, 'ob-download'],
        ]}
      />
    </>
  );
}
