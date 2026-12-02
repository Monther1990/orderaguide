// admin.team.role-and-disable — Changing a role from the table, disabling and enabling people.
import { Finger, useStage } from '../../../ui/stage.jsx';
import { MembersView, RoleDialog, TeamPage } from './screens.jsx';

export default function RoleAndDisable() {
  const s = useStage();
  const st = {
    roleMenu: s.after(2, 16) ? 0 : s.prog(1, 18, 8),
    omarRole: s.after(2, 46) ? 'manager' : 'employee',
    salimDisabled: s.after(3, 18),
    aishaEnabled: s.after(4, 18),
    focus: s.after(2, 46) && !s.after(3, 0) ? 'omar' : s.after(3, 18) && !s.after(4, 0) ? 'salim' : s.after(4, 18) ? 'aisha' : undefined,
  };
  const dialog = s.after(2, 46) ? 1 - s.prog(2, 46, 10) : s.prog(2, 18, 10);
  return (
    <>
      <TeamPage tab="members">
        <MembersView st={st} />
      </TeamPage>
      <RoleDialog open={dialog} />
      <Finger
        moves={[
          [0, 30, 'role-omar', false],
          [1, 16, 'role-omar'],
          [2, 14, 'role-opt-manager'],
          [2, 44, 'd-change-role'],
          [3, 16, 'disable-salim'],
          [4, 16, 'enable-aisha'],
        ]}
      />
    </>
  );
}
