// qr.guest-service.feedback — after paying: Share your impressions → stars → comment → Send → Thank you.
import { Finger, useStage } from '../../../ui/stage.jsx';
import { FeedbackPage, Fabs, GuestScreen, StatusPage, during, useScroll } from '../guest-ordering/screens.jsx';

export default function Feedback() {
  const s = useStage();
  const scroll = useScroll([[0, 4, 'share-feedback', 14, 620]]);
  const onForm = s.after(0, 40);
  const st = {
    overall: s.after(1, 18) ? 5 : 0,
    food: s.after(2, 16) ? 5 : 0,
    service: s.after(2, 42) ? 4 : 0,
    comment: s.typed(s.ar ? 'مكبوس رائع، شكراً لكم!' : 'Lovely machboos, thank you!', 3, 18, 18),
    focus: s.after(3, 14) && !s.after(3, 66),
    pressed: during(s, 3, 70, 76),
    thanks: s.prog(4, 0, 12),
  };
  return (
    <>
      <GuestScreen>
        {onForm ? (
          <FeedbackPage st={s.after(4, 0) ? { thanks: st.thanks } : st} />
        ) : (
          <>
            <StatusPage scroll={scroll} st={{ at: 3, paid: true, pressFeedback: during(s, 0, 34, 40) }} />
            <Fabs />
          </>
        )}
      </GuestScreen>
      <Finger
        moves={[
          [0, 34, 'share-feedback'],
          [1, 16, 'star-5'],
          [2, 14, 'food-5'],
          [2, 40, 'service-4'],
          [3, 12, 'fb-comment'],
          [3, 70, 'fb-send'],
        ]}
      />
    </>
  );
}
