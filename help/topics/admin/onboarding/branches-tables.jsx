// admin.onboarding.branches-tables — Steps 2 (branches) and 3 (tables & QR codes).
import { Toast } from '../../../ui/kit.jsx';
import { Finger, useStage } from '../../../ui/stage.jsx';
import { BranchesStep, MenuStep, SetupPage, TablesStep } from './screens.jsx';
import { L } from './labels.js';

export default function BranchesTables() {
  const s = useStage();
  const onTables = s.after(2, 18);
  const onMenu = s.after(4, 18);
  const bst = {
    branch: s.after(1, 52) ? '' : s.typed(s.tx({ en: 'Mutrah Corniche', ar: 'كورنيش مطرح' }), 1, 14, 20),
    focus: s.after(1, 10) && !s.after(1, 50),
    pressedAdd: s.after(1, 50) && !s.after(1, 54),
    pressed: s.after(2, 14) && !s.after(2, 18),
  };
  const tst = {
    many: s.typed('10', 3, 14, 10),
    manyFocus: s.after(3, 10) && !s.after(3, 40),
    seats: s.after(3, 40) ? s.typed('4', 3, 44, 10) : '4',
    seatsFocus: s.after(3, 40) && !s.after(4, 8),
    pressed: s.after(4, 14) && !s.after(4, 18),
  };
  const progress = (1 + s.prog(2, 16, 16) + s.prog(4, 16, 16)) / 6;
  const enter = onMenu ? s.prog(4, 20, 12) : onTables ? s.prog(2, 20, 12) : 1;
  return (
    <>
      <SetupPage progress={progress} enter={enter}>
        {onMenu ? <MenuStep /> : onTables ? <TablesStep st={tst} /> : <BranchesStep st={bst} />}
      </SetupPage>
      <Toast show={s.prog(1, 54, 8) * (1 - s.prog(2, 10, 8))}>{s.tx(L.branchAdded)}</Toast>
      <Finger
        moves={[
          [0, 30, 'ob-caption', false],
          [1, 10, 'ob-branch'],
          [1, 50, 'ob-add'],
          [2, 14, 'ob-continue'],
          [3, 10, 'ob-howmany'],
          [3, 40, 'ob-seats'],
          [3, 60, 'ob-preview', false],
          [4, 14, 'ob-create'],
        ]}
      />
    </>
  );
}
