import { lazy } from 'react';
import { L } from './labels.js';

const ROLES = ['restaurant_owner', 'branch_manager'];

export const area = {
  id: 'dashboard',
  title: { en: 'Dashboard', ar: 'الرئيسية' },
  description: {
    en: 'The Dashboard is the first screen after you sign in. It shows your sales, orders, average bill and cancellations, your busiest hours and who sold the most.',
    ar: 'الرئيسية هي أول شاشة بعد تسجيل الدخول. تعرض مبيعاتك وطلباتك ومتوسط الفاتورة والإلغاءات، وأكثر ساعاتك ازدحامًا، ومن باع أكثر من فريقك.',
  },
};

export const topics = [
  {
    id: 'admin.dashboard.overview',
    app: 'admin',
    area: 'dashboard',
    route: '/',
    icon: 'dashboard',
    title: { en: 'Reading the dashboard', ar: 'قراءة الرئيسية' },
    subtitle: { en: 'Sales, orders, average bill and cancellations in one look', ar: 'المبيعات والطلبات ومتوسط الفاتورة والإلغاءات بنظرة واحدة' },
    about: {
      en: 'The Dashboard shows how the restaurant is doing right now: what you sold, how many bills, and who sold the most.',
      ar: 'تعرض الرئيسية أداء المطعم الآن: كم بعت، وكم فاتورة، ومن باع أكثر من فريقك.',
    },
    labels: { today: L.today, revenue: L.revenue, orders: L.orders, avg: L.avgOrder, cancelled: L.cancelled, team: L.teamPerformance, analytics: L.analytics },
    steps: [
      { frames: 80, en: 'The Dashboard shows how your restaurant is doing. It opens on {today}.', ar: 'هذه الشاشة تعرض أداء مطعمك، وتفتح على أرقام {today}.' },
      { frames: 70, en: '{revenue} is the total you sold in the chosen period.', ar: '{revenue} هي مجموع ما بعته في الفترة المختارة.' },
      { frames: 80, en: '{orders} counts the bills; {avg} is the average amount of one bill.', ar: '{orders} هو عدد الفواتير، و{avg} هو متوسط مبلغ الفاتورة الواحدة.' },
      { frames: 70, en: '{cancelled} shows how many orders were cancelled in that period.', ar: '{cancelled} تعرض عدد الطلبات التي أُلغيت في تلك الفترة.' },
      { frames: 80, en: 'The top performer card shows who on your team sold the most.', ar: 'بطاقة الأفضل أداءً تعرض من باع أكثر من فريقك.' },
      { frames: 80, en: 'Tap {team} or {analytics} to see the full breakdown.', ar: 'اضغط {team} أو {analytics} لرؤية التفاصيل الكاملة.' },
    ],
    component: lazy(() => import('./overview.jsx')),
    roles: ROLES,
  },
  {
    id: 'admin.dashboard.period',
    app: 'admin',
    area: 'dashboard',
    route: '/',
    icon: 'calendar',
    title: { en: 'Today, 7 days or 30 days', ar: 'اليوم أو 7 أيام أو 30 يومًا' },
    subtitle: { en: 'Change the period of every number with one tap', ar: 'غيّر فترة كل الأرقام بضغطة واحدة' },
    about: {
      en: 'Three buttons at the top choose the period. Every card, both charts and the top performer follow it.',
      ar: 'ثلاثة أزرار في الأعلى تحدد الفترة، وكل البطاقات والمخططان والأفضل أداءً تتبعها.',
    },
    labels: { today: L.today, d7: L.days7, d30: L.days30 },
    steps: [
      { frames: 80, en: 'These buttons choose the period for the whole Dashboard. It starts on {today}.', ar: 'هذه الأزرار تحدد فترة كل الأرقام في الشاشة، وتبدأ على {today}.' },
      { frames: 60, en: 'Tap {d7} to see the last week.', ar: 'اضغط {d7} لترى آخر أسبوع.' },
      { frames: 70, en: 'Tap {d30} to see the whole month. All four cards change.', ar: 'اضغط {d30} لترى الشهر كاملًا. تتغير البطاقات الأربع.' },
      { frames: 70, en: 'The revenue chart now shows each day of the month.', ar: 'مخطط الإيرادات يعرض الآن كل يوم من أيام الشهر.' },
      { frames: 70, en: 'The top performer also follows the period you choose.', ar: 'الأفضل أداءً يتغير أيضًا حسب الفترة التي تختارها.' },
      { frames: 60, en: "Tap {today} to go back to today's figures.", ar: 'اضغط {today} للعودة إلى أرقام اليوم.' },
    ],
    component: lazy(() => import('./period.jsx')),
    roles: ROLES,
  },
  {
    id: 'admin.dashboard.charts',
    app: 'admin',
    area: 'dashboard',
    route: '/',
    icon: 'chart',
    title: { en: 'Busiest hours and best days', ar: 'أكثر الساعات ازدحامًا وأفضل الأيام' },
    subtitle: { en: 'Read the revenue line and the orders-by-hour bars', ar: 'اقرأ خط الإيرادات وأعمدة الطلبات حسب الساعة' },
    about: {
      en: 'The two charts show when money and orders come in, so you can plan staff, prep and deliveries.',
      ar: 'المخططان يوضحان متى تدخل الأموال والطلبات، لتخطط للموظفين والتحضير والتوريدات.',
    },
    labels: { d30: L.days30 },
    steps: [
      { frames: 80, en: 'Tap {d30}. The two charts show when money and orders come in.', ar: 'اضغط {d30}. المخططان يوضحان متى تدخل الأموال والطلبات.' },
      { frames: 70, en: "Point at a day on the line to see that day's revenue.", ar: 'أشر إلى يوم على الخط لترى إيراد ذلك اليوم.' },
      { frames: 70, en: 'Each bar is one hour of the day; a taller bar means more orders.', ar: 'كل عمود ساعة من اليوم؛ العمود الأطول يعني طلبات أكثر.' },
      { frames: 80, en: 'Your busiest hours here are 19:00 to 22:00. Plan more staff for them.', ar: 'أكثر ساعاتك ازدحامًا هنا من 19:00 إلى 22:00. جهّز موظفين أكثر لها.' },
      { frames: 70, en: 'Quiet hours, like 9:00 to 11:00, are good for prep and deliveries.', ar: 'الساعات الهادئة، مثل 9:00 إلى 11:00، مناسبة للتحضير واستلام التوريدات.' },
    ],
    component: lazy(() => import('./charts.jsx')),
    roles: ROLES,
  },
  {
    id: 'admin.dashboard.phone',
    app: 'admin',
    area: 'dashboard',
    route: '/',
    icon: 'dashboard',
    device: 'phone',
    title: { en: 'The Dashboard on your phone', ar: 'الرئيسية على هاتفك' },
    subtitle: { en: 'Same numbers, stacked for a small screen', ar: 'الأرقام نفسها، مرتبة لشاشة صغيرة' },
    about: {
      en: 'On a phone the Dashboard shows the same cards one under another, and the menu opens from the top.',
      ar: 'على الهاتف تظهر البطاقات نفسها واحدة تحت الأخرى، وتُفتح القائمة من الأعلى.',
    },
    labels: { d30: L.days30, menu: L.menuButton },
    steps: [
      { frames: 70, en: 'On a phone, the Dashboard shows the cards one under another.', ar: 'على الهاتف، تظهر البطاقات واحدة تحت الأخرى.' },
      { frames: 70, en: 'The period buttons sit under the title. Tap {d30} for the month.', ar: 'أزرار الفترة تحت العنوان. اضغط {d30} لترى الشهر.' },
      { frames: 90, en: 'Scroll down to see the charts and the top performer.', ar: 'مرّر للأسفل لترى المخططات والأفضل أداءً.' },
      { frames: 80, en: 'Tap {menu} at the top to open the menu and go to other sections.', ar: 'اضغط {menu} في الأعلى لفتح القائمة والانتقال إلى أقسام أخرى.' },
    ],
    component: lazy(() => import('./phone.jsx')),
    roles: ROLES,
  },
];
