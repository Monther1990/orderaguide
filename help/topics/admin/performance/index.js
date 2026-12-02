import { lazy } from 'react';
import { L } from './labels.js';

const ROLES = ['restaurant_owner'];

export const area = {
  id: 'performance',
  title: { en: 'Team performance', ar: 'أداء الفريق' },
  description: {
    en: 'Team performance ranks your staff by the sales they rang up, with their guest rating and how fast they serve ready dishes.',
    ar: 'أداء الفريق يرتّب موظفيك حسب المبيعات التي سجّلوها، مع تقييم الضيوف لهم وسرعة تقديمهم للأطباق الجاهزة.',
  },
};

export const topics = [
  {
    id: 'admin.performance.ranking',
    app: 'admin',
    area: 'performance',
    route: '/performance',
    icon: 'star',
    title: { en: 'Who sells the most', ar: 'من يبيع أكثر' },
    subtitle: { en: 'Staff ranked by the sales they rang up', ar: 'الموظفون مرتّبون حسب المبيعات التي سجّلوها' },
    about: {
      en: 'See which staff bring in the most sales, to reward them or to spot who needs help.',
      ar: 'اعرف أي الموظفين يجلبون أكثر المبيعات، لتكافئهم أو لتعرف من يحتاج إلى مساعدة.',
    },
    labels: { days7: L.days7, days30: L.days30 },
    steps: [
      { frames: 80, en: 'Team performance ranks your staff by the sales they entered.', ar: 'أداء الفريق يرتّب موظفيك حسب المبيعات التي أدخلوها.' },
      { frames: 80, en: "The red bar shows each person's share of sales at a glance.", ar: 'الشريط الأحمر يبيّن حصة كل شخص من المبيعات بنظرة سريعة.' },
      { frames: 90, en: 'Compare orders, revenue and the average bill for each person.', ar: 'قارن الطلبات والإيراد ومتوسط الفاتورة لكل شخص.' },
      { frames: 70, en: 'Tap {days7} or {days30} to change the period.', ar: 'اضغط {days7} أو {days30} لتغيير الفترة.' },
      { frames: 80, en: 'Sales count for whoever entered the order.', ar: 'تُحسب المبيعات لمن أدخل الطلب.' },
    ],
    component: lazy(() => import('./ranking.jsx')),
    roles: ROLES,
  },
  {
    id: 'admin.performance.service-quality',
    app: 'admin',
    area: 'performance',
    route: '/performance',
    icon: 'clock',
    title: { en: 'Service rating and speed', ar: 'تقييم الخدمة والسرعة' },
    subtitle: { en: 'Guest ratings and how fast dishes reach the table', ar: 'تقييمات الضيوف وسرعة وصول الأطباق إلى الطاولة' },
    about: {
      en: 'Check how guests rate each person and how long ready food waits before they serve it.',
      ar: 'اعرف كيف يقيّم الضيوف كل شخص، وكم ينتظر الطعام الجاهز قبل أن يقدّمه.',
    },
    labels: { service: L.colService, delivered: L.colDelivered, avgDelivery: L.colAvgDelivery, team: L.navTeam },
    steps: [
      { frames: 90, en: "{service} shows the guests' average rating for each person.", ar: '{service} تعرض متوسط تقييم الضيوف لكل شخص.' },
      { frames: 80, en: 'More filled stars mean happier guests.', ar: 'النجوم الممتلئة الأكثر تعني ضيوفًا أكثر رضا.' },
      { frames: 80, en: '{delivered} counts the dishes they marked as served.', ar: '{delivered} يعدّ الأطباق التي سجّلها كمقدَّمة.' },
      { frames: 80, en: '{avgDelivery} is how long ready food waited — lower is better.', ar: '{avgDelivery} هو مدة انتظار الطعام الجاهز — الأقل أفضل.' },
      { frames: 90, en: 'Use this to reward top staff, or set their commission in {team}.', ar: 'استخدم هذا لمكافأة المتميزين، أو لتحديد عمولتهم في {team}.' },
    ],
    component: lazy(() => import('./service-quality.jsx')),
    roles: ROLES,
  },
];
