// admin.offers.seasonal — Running a seasonal offer between two dates (with the banner-only types explained).
import { Toast } from '../../../ui/kit.jsx';
import { Finger, useStage } from '../../../ui/stage.jsx';
import { L } from './labels.js';
import { CodesView, NATIONAL_DAY, OffersPage, SeasonalDrawer, SeasonalView, TABLE10 } from './screens.jsx';

export default function Seasonal() {
  const s = useStage();
  const onSeasonal = s.after(0, 32);
  const created = s.after(7, 24);
  const open = created ? 1 - s.prog(7, 22, 12) : s.prog(1, 18, 14);
  const type = s.after(4, 29) ? 'pct' : s.after(3, 41) ? 'free' : 'pct';
  const typeOpen = s.after(4, 44) ? 0 : s.after(4, 0) ? s.prog(4, 12, 8) : s.after(3, 58) ? 0 : s.prog(3, 14, 8);
  const focus =
    s.after(2, 12) && !s.after(2, 44) ? 'name'
      : s.after(2, 48) && !s.after(3, 8) ? 'nameAr'
        : s.after(4, 50) && !s.after(5, 8) ? 'value'
          : s.after(5, 14) && !s.after(5, 42) ? 'starts'
            : s.after(5, 46) && !s.after(6, 8) ? 'ends' : null;
  const st = {
    open,
    scroll: s.phone ? s.prog(6, 0, 10) * 110 : 0,
    name: s.typed('National Day', 2, 12, 14),
    nameAr: s.typed('اليوم الوطني', 2, 48, 12),
    type,
    typeOpen,
    value: s.typed('20', 4, 50, 8),
    starts: s.typed('2026-12-02', 5, 14, 20),
    ends: s.typed('2026-12-20', 5, 46, 20),
    focus,
    upload: s.after(6, 42) ? 1 : s.after(6, 18) ? 0.5 : 0,
    ready: s.after(5, 60),
    pressed: s.after(7, 16) && !s.after(7, 22),
  };
  return (
    <>
      <OffersPage tab={onSeasonal ? 'seasonal' : 'codes'}>
        {onSeasonal ? (
          <SeasonalView cards={created ? [{ ...NATIONAL_DAY, banner: true, fade: s.prog(7, 30, 12) }] : []} />
        ) : (
          <CodesView rows={[TABLE10]} />
        )}
      </OffersPage>
      <SeasonalDrawer st={st} />
      <Toast show={s.prog(7, 32, 10)}>{s.tx(L.offerCreated)}</Toast>
      <Finger
        moves={[
          [0, 30, 'tab-seasonal'],
          [1, 16, 'new-offer'],
          [2, 10, 'so-name'],
          [2, 46, 'so-name-ar'],
          [3, 12, 'so-type'],
          [3, 40, 'so-type-opt-3'],
          [3, 62, 'so-help', false],
          [4, 10, 'so-type'],
          [4, 28, 'so-type-opt-0'],
          [4, 48, 'so-value'],
          [5, 12, 'so-starts'],
          [5, 44, 'so-ends'],
          [6, 16, 'so-upload'],
          [7, 16, 'so-create'],
          [7, 36, 'offer-0', false],
        ]}
      />
    </>
  );
}
