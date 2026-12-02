// admin.offers.pairings — Suggesting a matching item in the guest's cart.
import { Toast } from '../../../ui/kit.jsx';
import { Finger, useStage } from '../../../ui/stage.jsx';
import { L } from './labels.js';
import { CodesView, OffersPage, PAIR_CAKE, PAIR_MACHBOOS, PairingsView, TABLE10 } from './screens.jsx';

export default function Pairings() {
  const s = useStage();
  const onPairings = s.after(0, 32);
  const created = s.after(4, 22);
  const form = created
    ? {}
    : {
        whenOpen: s.after(2, 8) ? 0 : s.prog(1, 16, 8),
        when: s.after(1, 41) ? PAIR_CAKE.from : '',
        suggestOpen: s.after(3, 8) ? 0 : s.prog(2, 14, 8),
        suggest: s.after(2, 37) ? PAIR_CAKE.to : '',
        label: s.typed(PAIR_CAKE.label, 3, 14, 18),
        labelFocus: s.after(3, 12) && !s.after(4, 10),
        ready: s.after(2, 37),
        pressed: s.after(4, 16) && !s.after(4, 22),
      };
  const list = created ? [PAIR_MACHBOOS, { ...PAIR_CAKE, fade: s.prog(4, 24, 12), fresh: !s.after(5, 40) }] : [PAIR_MACHBOOS];
  return (
    <>
      <OffersPage tab={onPairings ? 'pairings' : 'codes'}>
        {onPairings ? <PairingsView form={form} list={list} /> : <CodesView rows={[TABLE10]} />}
      </OffersPage>
      <Toast show={s.prog(4, 26, 10)}>{s.tx(L.pairingCreated)}</Toast>
      <Finger
        moves={[
          [0, 30, 'tab-pairings'],
          [1, 14, 'pr-when'],
          [1, 40, 'when-opt-2'],
          [2, 12, 'pr-suggest'],
          [2, 36, 'sug-opt-4'],
          [3, 12, 'pr-label'],
          [4, 16, 'pr-create'],
          [4, 44, 'pair-1', false],
          [5, 20, 'pair-remove-1', false],
        ]}
      />
    </>
  );
}
