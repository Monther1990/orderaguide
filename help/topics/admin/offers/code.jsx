// admin.offers.code — Creating a discount code (one category, min bill, limit, end date).
import { Toast } from '../../../ui/kit.jsx';
import { Finger, useStage } from '../../../ui/stage.jsx';
import { L } from './labels.js';
import { CodeDrawer, CodesView, OffersPage, SWEET15, TABLE10 } from './screens.jsx';

export default function Code() {
  const s = useStage();
  const created = s.after(6, 24);
  const open = created ? 1 - s.prog(6, 22, 12) : s.prog(1, 18, 14);
  const focus =
    s.after(2, 14) && !s.after(3, 8) ? 'code'
      : s.after(3, 12) && !s.after(3, 42) ? 'desc'
        : s.after(3, 46) && !s.after(4, 8) ? 'value'
          : s.after(5, 12) && !s.after(5, 38) ? 'min'
            : s.after(5, 42) && !s.after(5, 62) ? 'max'
              : s.after(5, 66) && !s.after(6, 10) ? 'expires' : null;
  const st = {
    open,
    scroll: s.phone ? s.prog(6, 0, 10) * 230 : 0,
    code: s.typed('SWEET15', 2, 16, 10),
    desc: s.typed('Dessert week', 3, 12, 16),
    value: s.typed('15', 3, 46, 8),
    scopeOpen: s.after(4, 46) ? 0 : s.prog(4, 14, 8),
    scope: s.after(4, 31) ? 'category' : 'whole',
    catOpen: s.after(5, 6) ? 0 : s.prog(4, 52, 8),
    category: s.after(4, 71) ? 'Desserts' : '',
    min: s.typed('5.000', 5, 12, 10),
    max: s.typed('50', 5, 42, 8),
    expires: s.typed('2026-12-31', 5, 66, 20),
    focus,
    ready: s.after(3, 50),
    pressed: s.after(6, 16) && !s.after(6, 22),
  };
  const rows = created ? [SWEET15, TABLE10] : [TABLE10];
  return (
    <>
      <OffersPage tab="codes">
        <CodesView rows={rows} fresh={created ? 0 : -1} freshIn={s.prog(6, 30, 12)} />
      </OffersPage>
      <CodeDrawer st={st} />
      <Toast show={s.prog(6, 32, 10)}>{s.tx(L.codeCreated)}</Toast>
      <Finger
        moves={[
          [0, 30, 'code-row-0', false],
          [1, 16, 'new-code'],
          [2, 12, 'cd-code'],
          [3, 10, 'cd-desc'],
          [3, 44, 'cd-value'],
          [4, 12, 'cd-scope'],
          [4, 30, 'scope-opt-1'],
          [4, 50, 'cd-category'],
          [4, 70, 'cat-opt-3'],
          [5, 10, 'cd-min'],
          [5, 40, 'cd-max'],
          [5, 64, 'cd-expires'],
          [6, 16, 'cd-create'],
          [6, 36, 'code-row-0', false],
        ]}
      />
    </>
  );
}
