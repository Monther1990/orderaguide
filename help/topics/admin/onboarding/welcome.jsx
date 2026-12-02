// admin.onboarding.welcome — Step 1 of the setup guide: logo, names, contact details, C.R / VAT.
import { Toast } from '../../../ui/kit.jsx';
import { Finger, useStage } from '../../../ui/stage.jsx';
import { BranchesStep, SetupPage, WelcomeStep } from './screens.jsx';
import { L } from './labels.js';

export default function Welcome() {
  const s = useStage();
  const next = s.after(5, 22);
  const st = {
    pressedUpload: s.after(1, 14) && !s.after(1, 18),
    uploading: s.after(1, 16) && !s.after(1, 40),
    uploaded: s.after(1, 40),
    nameFocus: s.after(2, 10) && !s.after(3, 0),
    email: s.typed('name@example.com', 3, 14, 24),
    emailFocus: s.after(3, 10) && !s.after(3, 44),
    phone: s.typed('+968 0000 0000', 3, 48, 24),
    phoneFocus: s.after(3, 44) && !s.after(4, 6),
    cr: s.typed('1098765', 4, 14, 16),
    crFocus: s.after(4, 10) && !s.after(4, 40),
    helpFocus: s.after(4, 44) && !s.after(5, 6),
    pressed: s.after(5, 14) && !s.after(5, 18),
  };
  const down = s.phone ? s.prog(4, 0, 14) * 150 + s.prog(5, 0, 12) * 110 : 0;
  const scroll = next ? 0 : down;
  return (
    <>
      <SetupPage progress={s.prog(5, 18, 20) / 6} enter={next ? s.prog(5, 22, 12) : 1} scroll={scroll}>
        {next ? <BranchesStep /> : <WelcomeStep st={st} />}
      </SetupPage>
      <Toast show={s.prog(1, 42, 8) * (1 - s.prog(2, 20, 8))}>{s.tx(L.logoUploaded)}</Toast>
      <Finger
        moves={[
          [0, 30, 'ob-caption', false],
          [1, 14, 'ob-upload'],
          [2, 14, 'ob-names', false],
          [3, 10, 'ob-email'],
          [3, 44, 'ob-phone'],
          [4, 10, 'ob-cr'],
          [4, 46, 'ob-help', false],
          [5, 14, 'ob-continue'],
          [5, 40, 'ob-caption', false],
        ]}
      />
    </>
  );
}
