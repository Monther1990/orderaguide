// admin.offers.quick — A quick-discount button staff tap at payment (no code to type).
import { Toast } from '../../../ui/kit.jsx';
import { Finger, useStage } from '../../../ui/stage.jsx';
import { L } from './labels.js';
import { CodeDrawer, CodesView, OffersPage, QUICK10, TABLE10 } from './screens.jsx';

export default function Quick() {
  const s = useStage();
  const created = s.after(5, 24);
  const open = created ? 1 - s.prog(5, 22, 12) : s.prog(0, 52, 14);
  const quick = s.after(1, 17);
  const scroll = s.prog(4, 0, 12) * (s.phone ? 150 : 120);
  const st = {
    open,
    scroll,
    quick,
    code: quick ? 'QKTKIR0N' : '',
    value: s.typed('10', 3, 14, 8),
    caption: s.typed('Staff 10%', 4, 20, 12),
    focus: s.after(3, 12) && !s.after(4, 0) ? 'value' : s.after(4, 18) && !s.after(5, 10) ? 'caption' : null,
    ready: s.after(3, 18),
    pressed: s.after(5, 16) && !s.after(5, 22),
  };
  const rows = created ? [QUICK10, TABLE10] : [TABLE10];
  return (
    <>
      <OffersPage tab="codes">
        <CodesView rows={rows} fresh={created ? 0 : -1} freshIn={s.prog(5, 30, 12)} />
      </OffersPage>
      <CodeDrawer st={st} />
      <Toast show={s.prog(5, 32, 10)}>{s.tx(L.codeCreated)}</Toast>
      <Finger
        moves={[
          [0, 24, 'code-row-0', false],
          [0, 50, 'new-code'],
          [1, 16, 'cd-quick'],
          [2, 14, 'cd-note', false],
          [3, 12, 'cd-value'],
          [4, 18, 'cd-caption'],
          [5, 16, 'cd-create'],
          [5, 36, 'code-row-0', false],
        ]}
      />
    </>
  );
}
