import { lazy } from 'react';
import { L } from './labels.js';

const ROLES = ['restaurant_owner', 'branch_manager'];

export const area = {
  id: 'feedback',
  title: { en: 'Feedback', ar: 'آراء الضيوف' },
  description: {
    en: 'After paying, guests can rate the food, the service and the visit, and leave a comment. Feedback shows it all here, so you can spot problems early.',
    ar: 'بعد الدفع يستطيع الضيوف تقييم الطعام والخدمة والزيارة وترك تعليق. كل ذلك يظهر هنا لتكتشف المشكلات مبكرًا.',
  },
};

export const topics = [
  {
    id: 'admin.feedback.overview',
    app: 'admin',
    area: 'feedback',
    route: '/feedback',
    icon: 'star',
    title: { en: 'Ratings at a glance', ar: 'التقييمات في لمحة' },
    subtitle: { en: 'Average stars and the 30-day trend', ar: 'متوسط النجوم واتجاه آخر 30 يومًا' },
    about: {
      en: 'The top of the page sums up what guests think: average stars, how many replied, and how the last 30 days went.',
      ar: 'أعلى الصفحة يلخّص رأي الضيوف: متوسط النجوم، وعدد من قيّموا، وكيف كانت آخر 30 يومًا.',
    },
    labels: { responses: L.responses },
    steps: [
      { frames: 90, en: 'Feedback shows the stars and comments guests leave after they pay.', ar: 'صفحة آراء الضيوف تعرض النجوم والتعليقات التي يتركها الضيوف بعد الدفع.' },
      { frames: 90, en: 'The top cards show the average stars for overall, food and service.', ar: 'البطاقات في الأعلى تعرض متوسط النجوم للتقييم العام والطعام والخدمة.' },
      { frames: 70, en: '{responses} is how many guests rated their visit.', ar: '{responses} هي عدد الضيوف الذين قيّموا زيارتهم.' },
      { frames: 90, en: 'The bars cover the last 30 days: taller is better, darker means more replies.', ar: 'الأعمدة تغطي آخر 30 يومًا: الأطول أفضل، والأغمق يعني ردودًا أكثر.' },
      { frames: 90, en: "Tap a bar to see that day's average and how many guests replied.", ar: 'اضغط على عمود لترى متوسط ذلك اليوم وعدد الضيوف الذين ردّوا.' },
    ],
    component: lazy(() => import('./overview.jsx')),
    roles: ROLES,
  },
  {
    id: 'admin.feedback.read',
    app: 'admin',
    area: 'feedback',
    route: '/feedback',
    icon: 'chat',
    title: { en: 'Reading guest feedback', ar: 'قراءة آراء الضيوف' },
    subtitle: { en: 'Stars and comments from every paid order', ar: 'النجوم والتعليقات من كل طلب مدفوع' },
    about: {
      en: 'Each rating is listed with its order, table and date, and the guest’s own words when they wrote any.',
      ar: 'كل تقييم يظهر مع رقم الطلب والطاولة والتاريخ، وكلمات الضيف إن كتب تعليقًا.',
    },
    labels: {},
    steps: [
      { frames: 80, en: "Below the bars is every guest's rating, newest first.", ar: 'تحت الأعمدة تجد تقييم كل ضيف، والأحدث أولًا.' },
      { frames: 80, en: 'The stars on the left are the overall rating for that visit.', ar: 'النجوم في البداية هي التقييم العام لتلك الزيارة.' },
      { frames: 80, en: 'The line under them gives separate stars for the food and the service.', ar: 'السطر تحتها يعطي نجومًا منفصلة للطعام وللخدمة.' },
      { frames: 80, en: 'On the other side: the order number, the table and the date.', ar: 'وفي الجهة الأخرى: رقم الطلب والطاولة والتاريخ.' },
      { frames: 90, en: 'Some guests also write a comment. Read it to learn what they liked or missed.', ar: 'بعض الضيوف يكتبون تعليقًا أيضًا. اقرأه لتعرف ما أعجبهم وما ينقصهم.' },
      { frames: 90, en: 'Use the order number to find that bill in Orders if you need to follow up.', ar: 'استخدم رقم الطلب لتجد الفاتورة في الطلبات إذا أردت المتابعة.' },
    ],
    component: lazy(() => import('./read.jsx')),
    roles: ROLES,
  },
  {
    id: 'admin.feedback.filter',
    app: 'admin',
    area: 'feedback',
    route: '/feedback',
    icon: 'star',
    title: { en: 'Find unhappy guests fast', ar: 'اعثر على الضيوف غير الراضين بسرعة' },
    subtitle: { en: 'Filter the list by star rating', ar: 'صفِّ القائمة حسب عدد النجوم' },
    about: {
      en: 'The star filter shows one rating at a time, so low ratings are easy to find and act on.',
      ar: 'فلتر النجوم يعرض تقييمًا واحدًا في كل مرة، فيسهل إيجاد التقييمات المنخفضة والتعامل معها.',
    },
    labels: { f2: L.f2, none: L.noneAtRating, all: L.all },
    steps: [
      { frames: 80, en: 'Use the filter to show only one star rating at a time.', ar: 'استخدم التصفية لعرض تقييم واحد فقط في كل مرة.' },
      { frames: 70, en: 'Tap {f2} to see the low ratings.', ar: 'اضغط {f2} لترى التقييمات المنخفضة.' },
      { frames: 90, en: 'Read the comment to see what went wrong, then talk to the team.', ar: 'اقرأ التعليق لتعرف ما الخطأ، ثم تحدّث مع الفريق.' },
      { frames: 90, en: 'If you see {none}, no guest gave that rating.', ar: 'إذا ظهرت عبارة {none}، فلم يعطِ أي ضيف هذا التقييم.' },
      { frames: 70, en: 'Tap {all} to see every rating again.', ar: 'اضغط {all} لترى كل التقييمات من جديد.' },
    ],
    component: lazy(() => import('./filter.jsx')),
    roles: ROLES,
  },
];
