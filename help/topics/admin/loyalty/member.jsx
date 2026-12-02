// admin.loyalty.member — Finding a member, reading their balance and history, adjusting points.
import { Finger, useStage } from '../../../ui/stage.jsx';
import { LoyaltyPage, MEMBERS, MemberDrawer, PHONE_MEMBERS_SCROLL, PROGRAM } from './screens.jsx';

export default function Member() {
  const s = useStage();
  const search = s.typed('Salmi', 1, 14, 10);
  const filtered = s.after(1, 44);
  const members = {
    rows: filtered ? [MEMBERS[0]] : MEMBERS,
    search,
    searchFocus: s.after(1, 12) && !s.after(2, 6),
  };
  const d = {
    adj: s.typed('+50', 4, 14, 8),
    adjFocus: s.after(4, 12) && !s.after(4, 38),
    reason: s.typed('Birthday gift', 4, 42, 16),
    reasonFocus: s.after(4, 40) && !s.after(5, 10),
    pressed: s.after(5, 16) && !s.after(5, 22),
    applied: s.prog(5, 20, 10),
  };
  return (
    <>
      <LoyaltyPage program={PROGRAM} members={members} scroll={s.phone ? PHONE_MEMBERS_SCROLL : 0} />
      <MemberDrawer open={s.prog(2, 18, 14)} d={d} />
      <Finger
        moves={[
          [0, 30, 'lm-row-0', false],
          [0, 56, 'lm-bal-0', false],
          [1, 12, 'lm-search'],
          [2, 16, 'lm-detail-0'],
          [3, 14, 'md-balance', false],
          [3, 44, 'md-history', false],
          [4, 12, 'md-adj'],
          [4, 40, 'md-reason'],
          [5, 16, 'md-apply'],
          [5, 44, 'md-history', false],
        ]}
      />
    </>
  );
}
