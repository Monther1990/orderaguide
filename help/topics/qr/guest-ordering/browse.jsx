// qr.guest-ordering.browse — welcome page → full menu → featured → search → section chip → open a dish.
import { Finger, useStage } from '../../../ui/stage.jsx';
import { BrowsePage, DishSheet, Fabs, GuestScreen, TocPage, during, useScroll } from './screens.jsx';

export default function Browse() {
  const s = useStage();
  const onMenu = s.after(1, 32);
  const tocScroll = useScroll([[1, 0, 'view-full', 14, 640]]);
  const searching = s.after(3, 24) && !s.after(4, 14);
  const pageScroll = useScroll([[4, 42, 'sec-mains', 18, 150]]);
  const st = {
    count: 0,
    focus: s.after(3, 16) && !s.after(4, 14),
    search: searching ? s.typed('karak', 3, 24, 9) : '',
    chip: 'mains',
    glowFeatured: during(s, 2, 10, 90),
    pressCard: during(s, 5, 14, 20) ? 'machboos' : null,
  };
  return (
    <>
      <GuestScreen>
        {onMenu ? (
          <>
            <BrowsePage scroll={searching ? 0 : pageScroll} st={st} />
            <Fabs />
          </>
        ) : (
          <TocPage scroll={tocScroll} glowTable={during(s, 0, 20, 95)} pressView={during(s, 1, 30, 36)} />
        )}
        <DishSheet open={s.prog(5, 18, 14)} />
      </GuestScreen>
      <Finger
        moves={[
          [0, 30, 'toc-table', false],
          [1, 30, 'view-full'],
          [2, 16, 'feat-0', false],
          [3, 14, 'search'],
          [4, 12, 'search-clear'],
          [4, 40, 'chip-mains'],
          [5, 14, 'card-machboos'],
        ]}
      />
    </>
  );
}
