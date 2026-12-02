// admin.team.add-member — Adding a new team member with their own sign-in and apps.
import { Finger, useStage } from '../../../ui/stage.jsx';
import { MemberDrawer, MembersView, PASSWORD, SavedDialog, TeamPage } from './screens.jsx';

export default function AddMember() {
  const s = useStage();
  const S = s.phone ? { s4: 120, s5: 640, s6: 820 } : { s4: 0, s5: 560, s6: 780 };
  const scroll = s.after(6, 0)
    ? S.s5 + (S.s6 - S.s5) * s.prog(6, 0, 14)
    : s.after(5, 0)
      ? S.s4 + (S.s5 - S.s4) * s.prog(5, 0, 14)
      : S.s4 * s.prog(4, 26, 12);
  const st = {
    mode: 'add',
    open: s.after(6, 58) ? 1 - s.prog(6, 58, 12) : s.prog(1, 18, 14),
    scroll,
    name: s.typed('Fatma Al Hinai', 2, 14, 16),
    nameFocus: s.after(2, 11) && !s.after(2, 48),
    email: s.typed('fatma@saffrontable.om', 2, 54, 20),
    emailFocus: s.after(2, 51) && !s.after(3, 6),
    roleOpen: s.after(3, 29) ? 0 : s.prog(3, 12, 8),
    role: 'employee',
    mobile: s.typed('9123 4567', 3, 48, 12),
    mobileFocus: s.after(3, 45) && !s.after(4, 6),
    password: s.after(4, 14) ? PASSWORD : '',
    passcode: s.typed('482619', 4, 46, 10),
    passcodeFocus: s.after(4, 43) && !s.after(5, 0),
    apps: { pos: !s.after(5, 22), kitchen: !s.after(5, 36), waiter: true, room: true },
    scopeOpen: s.after(5, 69) ? 0 : s.prog(5, 52, 8),
    scope: s.after(5, 69) ? 1 : 0,
    hourly: s.typed('1.500', 6, 22, 10),
    hourlyFocus: s.after(6, 19) && !s.after(6, 50),
    ready: s.after(4, 14),
    pressed: s.after(6, 52) && !s.after(6, 58),
  };
  const dialog = s.after(7, 36) ? 1 - s.prog(7, 36, 10) : s.prog(6, 62, 12);
  return (
    <>
      <TeamPage tab="members">
        <MembersView st={{ newRow: s.prog(7, 40, 12), focus: s.after(0, 20) && !s.after(1, 0) ? 'maha' : undefined }} />
      </TeamPage>
      <MemberDrawer st={st} />
      <SavedDialog open={dialog} copied={s.after(7, 16)} />
      <Finger
        moves={[
          [0, 30, 'row-maha', false],
          [1, 16, 'add-member'],
          [2, 10, 'm-name'],
          [2, 50, 'm-email'],
          [3, 10, 'm-role'],
          [3, 28, 'm-role-opt-1'],
          [3, 44, 'm-mobile'],
          [4, 12, 'm-generate'],
          [4, 42, 'm-passcode'],
          [5, 20, 'm-app-pos'],
          [5, 34, 'm-app-kitchen'],
          [5, 50, 'm-scope'],
          [5, 68, 'm-scope-opt-1'],
          [6, 18, 'm-hourly'],
          [6, 52, 'm-submit'],
          [7, 14, 'd-copy'],
          [7, 34, 'd-done'],
          [7, 60, 'row-fatma', false],
        ]}
      />
    </>
  );
}
