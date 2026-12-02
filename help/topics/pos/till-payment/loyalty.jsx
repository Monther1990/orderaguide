// pos.till-payment.loyalty — add a member by phone → points show → email a code → redeem → reward line.
import { Finger, useStage } from '../../../ui/stage.jsx';
import { L } from '../labels.js';
import { PosScreen, pulse } from '../screens.jsx';

export default function Loyalty() {
  const s = useStage();
  const pressed = (st, f) => s.after(st, f) && !s.after(st, f + 6);
  const phone = s.typed('9000 0000', 1, 18, 12);
  const added = s.after(2, 18);
  const codeStep = s.after(4, 62) ? 0 : s.after(3, 18) ? 2 : added ? 1 : 0;
  const code = s.typed('481 203', 4, 16, 10).replace(' ', '');
  const redeemed = s.after(4, 62);
  const loyalty = added
    ? {
        member: { name: 'Salma', phone: '9000 0000', pts: redeemed ? 0 : 120 },
        codeStep,
        code,
        codeFocus: s.after(4, 14) && !s.after(4, 52),
        redeemReady: code.length >= 6,
        reward: redeemed ? '1.200' : null,
        pressed: pressed(3, 14) ? 'email' : pressed(4, 56) ? 'redeem' : null,
      }
    : { phone, focus: s.after(1, 16) ? 'phone' : null, pressed: pressed(2, 14) ? 'add' : null };
  return (
    <>
      <PosScreen
        floor={{ selected: 'T-1' }}
        bill={{ mode: 'session', table: 'T-1', loyalty, discount: redeemed ? { label: L.loyaltyReward, amount: 1.2 } : null, glow: { loyalty: pulse(s, 0, 20, 60), collect: pulse(s, 5, 16, 50) } }}
      />
      <Finger
        moves={[
          [0, 30, 'loy-block', false],
          [1, 14, 'loy-phone'],
          [1, 64, 'loy-scan', false],
          [2, 14, 'loy-add'],
          [3, 14, 'loy-email-code'],
          [4, 14, 'loy-code'],
          [4, 56, 'loy-redeem'],
          [5, 16, 'bill-collect', false],
        ]}
      />
    </>
  );
}
