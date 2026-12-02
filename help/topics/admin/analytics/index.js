import { lazy } from 'react';
import { L } from './labels.js';

const ROLES = ['restaurant_owner'];

export const area = {
  id: 'analytics',
  title: { en: 'Analytics', ar: 'التحليلات' },
  description: {
    en: 'Analytics shows how the restaurant is doing over a period: money taken, orders, the average bill, busy hours and best-selling dishes.',
    ar: 'التحليلات تعرض أداء المطعم خلال فترة: المال المحصّل والطلبات ومتوسط الفاتورة وساعات الازدحام والأطباق الأكثر مبيعًا.',
  },
};

export const topics = [
  {
    id: 'admin.analytics.overview',
    app: 'admin',
    area: 'analytics',
    route: '/analytics',
    icon: 'chart',
    title: { en: 'Reading analytics', ar: 'قراءة التحليلات' },
    subtitle: { en: 'Revenue, orders, average bill and guests at a glance', ar: 'الإيراد والطلبات ومتوسط الفاتورة والضيوف بنظرة واحدة' },
    about: {
      en: 'The tiles at the top sum up the chosen period, and the charts show how it went day by day.',
      ar: 'المربعات في الأعلى تلخّص الفترة المختارة، والرسوم تبيّن كيف سارت يومًا بيوم.',
    },
    labels: { revenue: L.revenue, orders: L.orders },
    steps: [
      { frames: 80, en: 'Analytics shows how the restaurant is doing over a period.', ar: 'التحليلات تعرض أداء المطعم خلال فترة تختارها.' },
      { frames: 80, en: '{revenue} is the money taken; {orders} is how many bills were paid.', ar: '{revenue} هو المال المحصّل، و{orders} عدد الفواتير المدفوعة.' },
      { frames: 80, en: 'Check the average bill and how much each guest spends.', ar: 'راجع متوسط الفاتورة وكم ينفق كل ضيف.' },
      { frames: 80, en: 'See how much you gave away in discounts and loyalty points.', ar: 'اعرف كم منحت من خصومات ونقاط ولاء.' },
      { frames: 100, en: 'The revenue line shows which days were strongest.', ar: 'خط الإيراد يبيّن أقوى الأيام.' },
    ],
    component: lazy(() => import('./overview.jsx')),
    roles: ROLES,
  },
  {
    id: 'admin.analytics.change-period',
    app: 'admin',
    area: 'analytics',
    route: '/analytics',
    icon: 'calendar',
    title: { en: 'Changing the period', ar: 'تغيير الفترة' },
    subtitle: { en: 'Last week, month or quarter — or your own dates', ar: 'آخر أسبوع أو شهر أو ربع سنة — أو تواريخ تختارها' },
    about: {
      en: 'Every number on this page follows the dates at the top. Change them to compare any period.',
      ar: 'كل رقم في هذه الصفحة يتبع التواريخ في الأعلى. غيّرها لتقارن أي فترة.',
    },
    labels: { d7: L.d7, d30: L.d30, d90: L.d90, exportPdf: L.exportPdf },
    steps: [
      { frames: 70, en: 'Use the quick buttons {d7}, {d30} or {d90} to switch the period.', ar: 'استخدم الأزرار السريعة {d7} أو {d30} أو {d90} لتغيير الفترة.' },
      { frames: 70, en: 'Tap {d7} to see just the last seven days.', ar: 'اضغط {d7} لترى آخر سبعة أيام فقط.' },
      { frames: 90, en: 'Or tap the first date box and pick your own start day.', ar: 'أو اضغط مربع التاريخ الأول واختر يوم البداية بنفسك.' },
      { frames: 80, en: 'Every tile and chart updates to the dates you picked.', ar: 'تتحدّث كل المربعات والرسوم حسب التواريخ التي اخترتها.' },
      { frames: 70, en: 'Tap {exportPdf} to save or share this view.', ar: 'اضغط {exportPdf} لحفظ هذه الصفحة أو مشاركتها.' },
    ],
    component: lazy(() => import('./change-period.jsx')),
    roles: ROLES,
  },
  {
    id: 'admin.analytics.busy-times',
    app: 'admin',
    area: 'analytics',
    route: '/analytics',
    icon: 'clock',
    title: { en: 'Busiest hours and best dishes', ar: 'ساعات الذروة وأفضل الأطباق' },
    subtitle: { en: 'Plan staff and stock from real demand', ar: 'خطّط للموظفين والمخزون حسب الطلب الفعلي' },
    about: {
      en: 'See when guests order most and which dishes sell best, so you can plan staff and buying.',
      ar: 'اعرف متى يطلب الضيوف أكثر وما الأطباق الأكثر مبيعًا، لتخطط للموظفين والمشتريات.',
    },
    labels: { ordersByHour: L.ordersByHour, peakHours: L.peakHours, topDishes: L.topDishes },
    steps: [
      { frames: 80, en: '{ordersByHour} shows when guests order most.', ar: '{ordersByHour} يبيّن متى يطلب الضيوف أكثر.' },
      { frames: 80, en: 'Taller bars mean busier hours — plan more staff for them.', ar: 'الأعمدة الأطول تعني ساعات أكثر ازدحامًا — خطّط لموظفين أكثر فيها.' },
      { frames: 80, en: 'The {peakHours} grid shows the busiest day and hour together.', ar: 'جدول {peakHours} يجمع أكثر الأيام والساعات ازدحامًا.' },
      { frames: 70, en: 'Darker squares mean more orders at that time.', ar: 'المربعات الأغمق تعني طلبات أكثر في ذلك الوقت.' },
      { frames: 90, en: '{topDishes} ranks what sells most — keep these in stock.', ar: '{topDishes} يرتّب الأكثر مبيعًا — احرص على توفرها في المخزون.' },
    ],
    component: lazy(() => import('./busy-times.jsx')),
    roles: ROLES,
  },
];
