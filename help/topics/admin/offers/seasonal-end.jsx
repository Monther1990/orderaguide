// admin.offers.seasonal-end — Reading the offer cards and ending a running offer early.
import { Finger, useStage } from '../../../ui/stage.jsx';
import { EndOfferDialog, KARAK_WEEK, NATIONAL_DAY, OffersPage, SeasonalView } from './screens.jsx';

export default function SeasonalEnd() {
  const s = useStage();
  const ended = s.after(2, 26);
  const dlg = s.after(2, 24) ? 1 - s.prog(2, 24, 10) : s.prog(1, 22, 12);
  const cards = [{ ...NATIONAL_DAY, banner: true, badge: ended ? 'ended' : 'left' }, KARAK_WEEK];
  return (
    <>
      <OffersPage tab="seasonal">
        <SeasonalView cards={cards} />
      </OffersPage>
      <EndOfferDialog open={dlg} pressed={s.after(2, 20) && !s.after(2, 24)} />
      <Finger
        moves={[
          [0, 30, 'offer-0', false],
          [0, 64, 'offer-1', false],
          [1, 20, 'end-now-0'],
          [2, 20, 'dlg-end'],
          [2, 38, 'offer-0', false],
          [3, 20, 'offer-0', false],
        ]}
      />
    </>
  );
}
