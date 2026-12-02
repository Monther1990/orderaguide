import { lazy } from 'react';
import { L } from './labels.js';

const ROLES = ['restaurant_owner', 'branch_manager'];

export const area = {
  id: 'reservations',
  title: { en: 'Reservations', ar: 'الحجوزات' },
  description: {
    en: 'Reservations is your table-booking diary: see who is coming each day, write down new bookings, and mark guests as they arrive or do not come.',
    ar: 'الحجوزات هي دفتر حجز الطاولات: اعرف من سيأتي كل يوم، وسجّل الحجوزات الجديدة، وحدّث حالة الضيوف عند وصولهم أو غيابهم.',
  },
};

export const topics = [
  {
    id: 'admin.reservations.calendar',
    app: 'admin',
    area: 'reservations',
    route: '/reservations',
    icon: 'calendar',
    title: { en: 'The booking calendar', ar: 'تقويم الحجوزات' },
    subtitle: { en: 'See who is booked on each day', ar: 'اعرف من حجز في كل يوم' },
    about: {
      en: 'The calendar shows how many bookings each day has. Tap a day to see its guests, times and tables.',
      ar: 'التقويم يبيّن عدد الحجوزات في كل يوم. اضغط على يوم لترى ضيوفه وأوقاتهم وطاولاتهم.',
    },
    labels: { prev: L.prev, next: L.next },
    steps: [
      { frames: 90, en: 'Reservations is your table-booking diary: a calendar and the bookings of each day.', ar: 'الحجوزات هي دفتر حجز الطاولات: تقويم، وبجانبه حجوزات كل يوم.' },
      { frames: 80, en: 'It opens on today. Use {prev} and {next} to move between months.', ar: 'تفتح الصفحة على اليوم الحالي. استخدم {prev} و{next} للتنقل بين الأشهر.' },
      { frames: 80, en: 'A red number under a day shows how many bookings that day has.', ar: 'الرقم الأحمر تحت اليوم يبيّن عدد حجوزات ذلك اليوم.' },
      { frames: 90, en: 'Tap a day to see its bookings: guest, party size, table and time.', ar: 'اضغط على يوم لترى حجوزاته: اسم الضيف وعدد الأشخاص والطاولة والوقت.' },
      { frames: 90, en: 'The coloured edge shows the status: red pending, amber confirmed, green completed.', ar: 'الخط الملوّن على طرف البطاقة يبيّن الحالة: أحمر بالانتظار، برتقالي مؤكد، أخضر مكتمل.' },
      { frames: 90, en: 'Cancelled bookings and no-shows are faded and left out of the red number.', ar: 'الحجوزات الملغاة ومن لم يحضر تظهر باهتة ولا تُحسب في الرقم الأحمر.' },
    ],
    component: lazy(() => import('./calendar.jsx')),
    roles: ROLES,
  },
  {
    id: 'admin.reservations.add',
    app: 'admin',
    area: 'reservations',
    route: '/reservations',
    icon: 'calendar',
    title: { en: 'Making a reservation', ar: 'تسجيل حجز جديد' },
    subtitle: { en: 'Write down a table booking in under a minute', ar: 'سجّل حجز طاولة في أقل من دقيقة' },
    about: {
      en: 'When a guest calls or asks to book, write the booking here so the team knows who is coming and when.',
      ar: 'عندما يتصل ضيف أو يطلب حجزًا، سجّله هنا حتى يعرف الفريق من سيأتي ومتى.',
    },
    labels: { newRes: L.newRes, unassigned: L.unassigned, reserve: L.reserve },
    steps: [
      { frames: 70, en: 'Reservations shows every table booking, day by day.', ar: 'صفحة الحجوزات تعرض كل حجوزات الطاولات، يومًا بيوم.' },
      { frames: 70, en: 'Tap the day the guest wants to come.', ar: 'اضغط على اليوم الذي يريد الضيف الحضور فيه.' },
      { frames: 70, en: 'Tap {newRes}.', ar: 'اضغط {newRes}.' },
      { frames: 100, en: "Type the guest's name and phone number.", ar: 'اكتب اسم الضيف ورقم جواله.' },
      { frames: 90, en: 'The date is already filled in. Set the time and the party size.', ar: 'التاريخ مكتوب مسبقًا. حدّد الوقت وعدد الأشخاص.' },
      { frames: 80, en: 'Pick a table now, or leave it {unassigned}.', ar: 'اختر طاولة الآن، أو اتركها {unassigned}.' },
      { frames: 80, en: 'Add any notes, like a birthday or a high chair.', ar: 'أضف أي ملاحظة، مثل عيد ميلاد أو كرسي أطفال.' },
      { frames: 110, en: 'Tap {reserve}. The booking is saved as pending, waiting to be confirmed.', ar: 'اضغط {reserve}. يُحفظ الحجز بانتظار التأكيد.' },
    ],
    component: lazy(() => import('./add.jsx')),
    roles: ROLES,
  },
  {
    id: 'admin.reservations.manage',
    app: 'admin',
    area: 'reservations',
    route: '/reservations',
    icon: 'calendar',
    title: { en: 'Confirm, seat or cancel', ar: 'تأكيد الحجز أو إجلاس الضيف أو الإلغاء' },
    subtitle: { en: 'Move each booking along on the day', ar: 'حدّث حالة كل حجز في يومه' },
    about: {
      en: 'Each booking card has buttons for its next step, so everyone can see who is confirmed, seated or not coming.',
      ar: 'كل بطاقة حجز فيها أزرار للخطوة التالية، فيعرف الجميع من تأكّد حجزه ومن جلس ومن لن يأتي.',
    },
    labels: { confirm: L.confirm, seat: L.seat, noShow: L.noShow, cancel: L.cancel, complete: L.complete },
    steps: [
      { frames: 90, en: 'Open the day. Each booking has buttons to move it along as the evening goes.', ar: 'افتح اليوم. لكل حجز أزرار تنقله للخطوة التالية خلال المساء.' },
      { frames: 90, en: 'A pending booking needs an answer. Once agreed with the guest, tap {confirm}.', ar: 'الحجز المنتظر يحتاج ردًا. بعد الاتفاق مع الضيف، اضغط {confirm}.' },
      { frames: 90, en: 'Confirmed bookings get {seat}, {noShow} and {cancel}.', ar: 'الحجوزات المؤكدة تظهر لها أزرار {seat} و{noShow} و{cancel}.' },
      { frames: 100, en: 'When the guest arrives, tap {seat}. When they have finished, tap {complete}.', ar: 'عند وصول الضيف اضغط {seat}. وعندما ينتهي اضغط {complete}.' },
      { frames: 80, en: 'If the guest never comes, tap {noShow}. The card fades out.', ar: 'إذا لم يأتِ الضيف أبدًا، اضغط {noShow}. تصبح البطاقة باهتة.' },
      { frames: 80, en: 'If the guest calls to cancel, tap {cancel}.', ar: 'إذا اتصل الضيف ليلغي، اضغط {cancel}.' },
    ],
    component: lazy(() => import('./manage.jsx')),
    roles: ROLES,
  },
];
