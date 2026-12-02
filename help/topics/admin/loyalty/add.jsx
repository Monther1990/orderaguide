// admin.loyalty.add — Adding a member by hand (phone or email, optional name).
import { Finger, useStage } from '../../../ui/stage.jsx';
import { AddMemberDialog, LoyaltyPage, MEMBERS, NEW_MEMBER, PHONE_MEMBERS_SCROLL, PROGRAM } from './screens.jsx';

export default function Add() {
  const s = useStage();
  const added = s.after(3, 22);
  const open = added ? 1 - s.prog(3, 22, 10) : s.prog(0, 42, 12);
  const d = {
    phone: s.typed('90000006', 1, 14, 10),
    phoneFocus: s.after(1, 12) && !s.after(2, 8),
    name: s.typed('Member F. Zadjali', 2, 14, 16),
    nameFocus: s.after(2, 12) && !s.after(3, 10),
    ready: s.after(1, 16),
    pressed: s.after(3, 16) && !s.after(3, 22),
  };
  const members = added ? { rows: [NEW_MEMBER, ...MEMBERS], fresh: 0, freshIn: s.prog(3, 26, 12) } : {};
  return (
    <>
      <LoyaltyPage program={PROGRAM} members={members} scroll={s.phone ? PHONE_MEMBERS_SCROLL : 0} />
      <AddMemberDialog open={open} d={d} />
      <Finger
        moves={[
          [0, 40, 'lm-add'],
          [1, 12, 'am-phone'],
          [2, 12, 'am-name'],
          [3, 16, 'am-add'],
          [3, 36, 'lm-row-0', false],
        ]}
      />
    </>
  );
}
