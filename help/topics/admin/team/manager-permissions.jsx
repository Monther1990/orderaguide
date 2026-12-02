// admin.team.manager-permissions — Choosing what branch managers can open (Roles & permissions tab).
import { Finger, useStage } from '../../../ui/stage.jsx';
import { MembersView, RolesView, TeamPage, UnsavedBar, levelsFor } from './screens.jsx';

export default function ManagerPermissions() {
  const s = useStage();
  const onRoles = s.after(0, 26);
  const SC = s.phone ? { a: 560, b: 1640 } : { a: 430, b: 840 };
  const scroll = s.after(6, 0) ? SC.a + (SC.b - SC.a) * s.prog(6, 0, 18) : SC.a * s.prog(4, 0, 16);
  const preset = s.after(2, 16) ? 'ops' : 'full';
  const levels = levelsFor(preset, s.after(4, 28) ? { shifts: 'view' } : {});
  const bar = s.after(5, 22) ? 1 - s.prog(5, 22, 10) : s.prog(2, 18, 10);
  const st = {
    preset,
    levels,
    focusLegend: s.after(3, 14) && !s.after(4, 0),
    focusMod: s.after(4, 28) && !s.after(6, 0) ? 'shifts' : undefined,
    focusOwner: s.after(6, 26),
  };
  return (
    <>
      <TeamPage tab={onRoles ? 'roles' : 'members'} scroll={scroll}>
        {onRoles ? <RolesView st={st} /> : <MembersView />}
      </TeamPage>
      <UnsavedBar show={bar} pressed={s.after(5, 16) && !s.after(5, 22)} />
      <Finger
        moves={[
          [0, 24, 'tab-roles'],
          [1, 14, 'preset-full', false],
          [1, 40, 'preset-inv', false],
          [2, 14, 'preset-ops'],
          [3, 14, 'legend', false],
          [4, 26, 'lvl-shifts-view'],
          [5, 16, 'save-access'],
          [6, 28, 'owner-only', false],
        ]}
      />
    </>
  );
}
