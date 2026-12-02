// admin.loyalty.remove — Removing a member (✕) and what that deletes.
import { Finger, useStage } from '../../../ui/stage.jsx';
import { LoyaltyPage, PHONE_MEMBERS_SCROLL, PROGRAM, RemoveMemberDialog } from './screens.jsx';

export default function Remove() {
  const s = useStage();
  const open = s.after(3, 20) ? 1 - s.prog(3, 20, 10) : s.prog(1, 18, 12);
  const members = { rowFade: { 4: 1 - s.prog(3, 24, 12) }, highlight: s.after(0, 30) && !s.after(3, 20) ? 4 : -1 };
  return (
    <>
      <LoyaltyPage program={PROGRAM} members={members} scroll={s.phone ? PHONE_MEMBERS_SCROLL : 0} />
      <RemoveMemberDialog open={open} pressed={s.after(3, 16) && !s.after(3, 20)} />
      <Finger
        moves={[
          [0, 30, 'lm-row-4', false],
          [1, 16, 'lm-remove-4'],
          [2, 20, 'rm-body', false],
          [3, 16, 'rm-ok'],
          [3, 34, 'lm-row-3', false],
        ]}
      />
    </>
  );
}
