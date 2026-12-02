// admin.team.edit-member — Changing a member's password, apps or pay.
import { Finger, useStage } from '../../../ui/stage.jsx';
import { MemberDrawer, MembersView, PASSWORD, TeamPage } from './screens.jsx';

export default function EditMember() {
  const s = useStage();
  const S = s.phone ? { s3: 470, s4: 860 } : { s3: 400, s4: 660 };
  const scroll = s.after(4, 0) ? S.s3 + (S.s4 - S.s3) * s.prog(4, 0, 14) : S.s3 * s.prog(3, 0, 14);
  const saved = s.after(5, 24);
  const st = {
    mode: 'edit',
    open: s.after(5, 22) ? 1 - s.prog(5, 22, 12) : s.prog(1, 18, 14),
    scroll,
    name: 'Omar Al Balushi',
    password: s.after(2, 16) ? PASSWORD : '',
    apps: { pos: true, kitchen: s.after(3, 26), waiter: true, room: false },
    salary: s.typed('250.000', 4, 22, 12),
    salaryFocus: s.after(4, 19) && !s.after(5, 10),
    ready: true,
    pressed: s.after(5, 16) && !s.after(5, 22),
  };
  return (
    <>
      <TeamPage tab="members">
        <MembersView st={{ focus: !s.after(1, 18) || saved ? 'omar' : undefined, omarApps: saved ? ['pos', 'kitchen', 'waiter'] : undefined }} />
      </TeamPage>
      <MemberDrawer st={st} />
      <Finger
        moves={[
          [0, 30, 'row-omar', false],
          [1, 16, 'edit-omar'],
          [2, 14, 'm-generate'],
          [3, 24, 'm-app-kitchen'],
          [4, 18, 'm-salary'],
          [5, 16, 'm-submit'],
          [5, 50, 'row-omar', false],
        ]}
      />
    </>
  );
}
