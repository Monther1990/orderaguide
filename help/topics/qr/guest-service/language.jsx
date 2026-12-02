// qr.guest-service.language — the language button flips the whole guest menu between English and Arabic.
import { Finger, useStage } from '../../../ui/stage.jsx';
import { BrowsePage, Fabs, GuestScreen, during } from '../guest-ordering/screens.jsx';

export default function Language() {
  const s = useStage();
  const other = s.ar ? 'en' : 'ar';
  const flipped = s.after(1, 18) && !s.after(3, 18);
  return (
    <>
      <GuestScreen lang={flipped ? other : s.lang}>
        <BrowsePage st={{ glowFeatured: during(s, 2, 10, 100) }} />
        <Fabs />
      </GuestScreen>
      <Finger
        moves={[
          [0, 24, 'lang', false],
          [1, 16, 'lang'],
          [2, 16, 'feat-0', false],
          [3, 16, 'lang'],
        ]}
      />
    </>
  );
}
