import { lazy } from 'react';
import { L } from './labels.js';

const ROLES = ['restaurant_owner', 'branch_manager', 'employee'];
const base = { app: 'pos', area: 'till-shift', route: '/pos', roles: ROLES, device: 'desktop' };

export const area = {
  id: 'till-shift',
  title: { en: 'Shift and day', ar: 'الوردية واليوم' },
  description: {
    en: 'Each cashier opens a shift with the cash in the drawer and closes it with a count and a Z-report. At closing time the manager closes the whole day.',
    ar: 'يفتح كل كاشير ورديته بالنقد الموجود في الدرج، ويغلقها بعدّ الدرج وتقرير Z. وفي نهاية العمل يُقفل المدير اليوم كله.',
  },
};

export const topics = [
  {
    ...base,
    id: 'pos.till-shift.open',
    icon: 'clock',
    title: { en: 'Opening your shift', ar: 'فتح الوردية' },
    subtitle: { en: 'Count the drawer before the first order', ar: 'عُدّ الدرج قبل أول طلب' },
    about: {
      en: 'Before the first order, the till asks for the cash in the drawer so the shift can be checked later.',
      ar: 'قبل أول طلب، تطلب نقطة البيع النقد الموجود في الدرج لتتم مراجعة الوردية لاحقاً.',
    },
    labels: { shiftDay: L.shiftDay, shiftNight: L.shiftNight, openShift: L.openShift },
    steps: [
      { frames: 80, en: 'Before the first order, the till asks you to open your shift.', ar: 'قبل أول طلب، تطلب منك نقطة البيع فتح ورديتك.' },
      { frames: 100, en: 'Count the cash in the drawer and type it as the opening cash.', ar: 'عُدّ النقد في الدرج واكتبه كنقد افتتاحي.' },
      { frames: 90, en: 'Tap {shiftDay} or {shiftNight}, or type your own name for the shift.', ar: 'اضغط {shiftDay} أو {shiftNight}، أو اكتب اسماً خاصاً للوردية.' },
      { frames: 90, en: 'Tap {openShift}. Your shift starts and the till is ready.', ar: 'اضغط {openShift}. تبدأ ورديتك وتصبح نقطة البيع جاهزة.' },
      { frames: 90, en: 'The top bar now shows how long your shift has been open.', ar: 'يعرض الشريط العلوي الآن مدة فتح ورديتك.' },
    ],
    component: lazy(() => import('./open.jsx')),
  },
  {
    ...base,
    id: 'pos.till-shift.close-shift',
    icon: 'clock',
    title: { en: 'Closing your shift', ar: 'إغلاق الوردية' },
    subtitle: { en: 'Count the drawer and read your Z-report', ar: 'عُدّ الدرج واقرأ تقرير Z' },
    about: {
      en: 'At the end of your shift, count the drawer. The Z-report then shows your sales and any cash difference.',
      ar: 'في نهاية ورديتك، عُدّ الدرج. يعرض تقرير Z بعدها مبيعاتك وأي فرق في النقد.',
    },
    labels: { closeShift: L.closeShift, done: L.done },
    steps: [
      { frames: 80, en: 'At the end of your shift, count the drawer and close it here.', ar: 'في نهاية ورديتك، عُدّ الدرج وأغلق الوردية من هنا.' },
      { frames: 80, en: 'Tap {closeShift} at the top.', ar: 'اضغط {closeShift} في الأعلى.' },
      { frames: 90, en: 'Count the cash in the drawer and type the total.', ar: 'عُدّ النقد في الدرج واكتب المجموع.' },
      { frames: 80, en: 'Tap {closeShift} to finish. The Z-report opens.', ar: 'اضغط {closeShift} للإنهاء. يُفتح تقرير Z.' },
      { frames: 100, en: 'It shows your sales, the cash expected and the cash you counted.', ar: 'يعرض مبيعاتك، والنقد المتوقع، والنقد الذي عددته.' },
      { frames: 100, en: 'A difference other than 0.000 shows in red. Tap {done}.', ar: 'أي فرق غير 0.000 يظهر بالأحمر. اضغط {done}.' },
    ],
    component: lazy(() => import('./close-shift.jsx')),
  },
  {
    ...base,
    id: 'pos.till-shift.close-day',
    icon: 'calendar',
    roles: ['restaurant_owner', 'branch_manager'],
    title: { en: 'Closing the day', ar: 'إقفال اليوم' },
    subtitle: { en: 'Check today’s takings and lock the day', ar: 'راجع إيرادات اليوم وأقفله' },
    about: {
      en: 'At closing time the manager checks today’s money, counts the drawer and closes the day.',
      ar: 'في نهاية العمل يراجع المدير أموال اليوم، ويعدّ الدرج، ويُقفل اليوم.',
    },
    labels: { closeDay: L.closeDay, expectedInDrawer: L.expectedInDrawer, countedCash: L.countedCash },
    steps: [
      { frames: 80, en: 'At closing time, the manager closes the day from the till.', ar: 'في نهاية العمل، يُقفل المدير اليوم من نقطة البيع.' },
      { frames: 100, en: 'Tap {closeDay}. Today’s money is added up for you.', ar: 'اضغط {closeDay}. تُجمع أموال اليوم تلقائياً.' },
      { frames: 90, en: '{expectedInDrawer} is the cash that should be in the drawer now.', ar: '{expectedInDrawer} هو النقد الذي يجب أن يكون في الدرج الآن.' },
      { frames: 100, en: 'Tables still open carry into tomorrow, so you can still close.', ar: 'الطاولات المفتوحة تُرحّل إلى الغد، لذلك يمكنك الإقفال.' },
      { frames: 100, en: 'Count the drawer and type it under {countedCash}. A match shows in green.', ar: 'عُدّ الدرج واكتب المبلغ في {countedCash}. التطابق يظهر بالأخضر.' },
      { frames: 90, en: 'Tap {closeDay} to lock the day’s totals.', ar: 'اضغط {closeDay} لتثبيت إجماليات اليوم.' },
    ],
    component: lazy(() => import('./close-day.jsx')),
  },
];
