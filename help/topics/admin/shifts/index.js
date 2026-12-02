import { lazy } from 'react';
import { L } from './labels.js';

const ROLES = ['restaurant_owner', 'branch_manager'];

export const area = {
  id: 'shifts',
  title: { en: 'Shifts', ar: 'الورديات' },
  description: {
    en: 'Shifts shows each cashier shift with its takings and cash difference. Day Close is where you count the drawer and close the day.',
    ar: 'صفحة الورديات تعرض كل وردية كاشير مع ما حصّلته وفرق النقد. وفي إقفال اليوم تعدّ الدرج وتُقفل اليوم.',
  },
};

export const topics = [
  {
    id: 'admin.shifts.z-report',
    app: 'admin',
    area: 'shifts',
    route: '/shifts',
    icon: 'clock',
    title: { en: 'Shift history & Z-report', ar: 'سجل الورديات وتقرير Z' },
    subtitle: { en: 'See what one shift took and whether the cash matched', ar: 'اعرف ما حصّلته الوردية وهل طابق النقد' },
    about: {
      en: 'After a cashier closes their shift, check here what it took and whether the cash they counted matched.',
      ar: 'بعد أن يُغلق الكاشير ورديته، راجع هنا ما حصّلته وهل طابق النقد الذي عدّه.',
    },
    labels: { discrepancy: L.colDiscrepancy, zReport: L.zReport, exportPdf: L.exportPdf, close: L.close },
    steps: [
      { frames: 80, en: 'Shifts lists every cashier shift with its cash, card and difference.', ar: 'الورديات تعرض كل وردية كاشير مع النقد والبطاقة والفرق.' },
      { frames: 100, en: "Tap the date box and pick a day to see only that day's shifts.", ar: 'اضغط مربع التاريخ واختر يومًا لترى ورديات ذلك اليوم فقط.' },
      { frames: 80, en: "A red number under {discrepancy} means the counted cash didn't match.", ar: 'الرقم الأحمر تحت {discrepancy} يعني أن النقد المعدود لم يطابق.' },
      { frames: 75, en: 'Tap {zReport} on a shift to open its summary.', ar: 'اضغط {zReport} على الوردية لفتح ملخصها.' },
      { frames: 100, en: 'It shows the opening cash, sales, tips, refunds and the cash counted.', ar: 'يعرض النقد الافتتاحي والمبيعات والإكراميات والمبالغ المستردة والنقد المعدود.' },
      { frames: 70, en: 'Tap {exportPdf} to keep or print a copy.', ar: 'اضغط {exportPdf} لحفظ نسخة أو طباعتها.' },
      { frames: 70, en: 'Tap {close} to go back to the list.', ar: 'اضغط {close} للرجوع إلى القائمة.' },
    ],
    component: lazy(() => import('./z-report.jsx')),
    roles: ROLES,
    // The Z-report link is not on the phone layout of /shifts.
    device: 'desktop',
  },
  {
    id: 'admin.shifts.day-close',
    app: 'admin',
    area: 'shifts',
    route: '/shifts',
    icon: 'clock',
    title: { en: 'Closing the day', ar: 'إقفال اليوم' },
    subtitle: { en: "Count the drawer and lock the day's totals", ar: 'عُدّ الدرج وثبّت إجماليات اليوم' },
    about: {
      en: 'At the end of the day, compare what the system expects with the cash you counted, then close the day.',
      ar: 'في نهاية اليوم، قارن ما يتوقعه النظام بالنقد الذي عددته، ثم أقفل اليوم.',
    },
    labels: { dayClose: L.dayClose, expected: L.expectedDrawer, cashInDrawer: L.cashInDrawer, closeDay: L.closeToday, recentCloses: L.recentCloses },
    steps: [
      { frames: 80, en: '{dayClose} adds up everything the branch took today.', ar: '{dayClose} يجمع كل ما حصّله الفرع اليوم.' },
      { frames: 90, en: 'Check the totals: collected, cash, card, online, tips and refunds.', ar: 'راجع الإجماليات: المحصّل والنقد والبطاقة والإلكتروني والإكراميات والاستردادات.' },
      { frames: 80, en: '{expected} is the float plus cash, minus refunds.', ar: '{expected} هو الرصيد الافتتاحي مع النقد، ناقص الاستردادات.' },
      { frames: 80, en: "Open tabs move to tomorrow — they don't stop you closing.", ar: 'الحسابات المفتوحة تنتقل إلى الغد — ولا تمنعك من الإقفال.' },
      { frames: 100, en: 'Type the cash you counted in {cashInDrawer}, and the card machine total.', ar: 'اكتب النقد الذي عددته في {cashInDrawer}، ومجموع جهاز البطاقات.' },
      { frames: 90, en: 'Add a note if something was short or over.', ar: 'أضف ملاحظة إن كان هناك نقص أو زيادة.' },
      { frames: 110, en: 'Tap {closeDay}. The day joins {recentCloses} below.', ar: 'اضغط {closeDay}. يُضاف اليوم إلى {recentCloses} في الأسفل.' },
    ],
    component: lazy(() => import('./day-close.jsx')),
    roles: ROLES,
  },
  {
    id: 'admin.shifts.recent-closes',
    app: 'admin',
    area: 'shifts',
    route: '/shifts',
    icon: 'report',
    title: { en: 'Past day closes', ar: 'الإقفالات السابقة' },
    subtitle: { en: 'Compare expected and counted cash for past days', ar: 'قارن النقد المتوقع بالمعدود في الأيام السابقة' },
    about: {
      en: 'Look back at days already closed: what was expected in the drawer, what was counted, and the gap.',
      ar: 'راجع الأيام التي أُقفلت: ما كان متوقعًا في الدرج، وما عُدّ فعلًا، والفرق بينهما.',
    },
    labels: { recentCloses: L.recentCloses, variance: L.colVariance, onAccount: L.onAccount, void: L.void },
    steps: [
      { frames: 90, en: '{recentCloses} lists every day that was closed at this branch.', ar: '{recentCloses} تعرض كل يوم أُقفل في هذا الفرع.' },
      { frames: 90, en: 'Compare expected and counted cash — {variance} shows the gap.', ar: 'قارن النقد المتوقع بالمعدود — {variance} يبيّن الفرق.' },
      { frames: 110, en: "Pick a past date to see that day's full totals again.", ar: 'اختر تاريخًا سابقًا لترى إجماليات ذلك اليوم كاملة.' },
      { frames: 80, en: "Sales put on a customer's credit account show as {onAccount}.", ar: 'المبيعات المسجّلة على حساب العميل الآجل تظهر في {onAccount}.' },
      { frames: 90, en: 'Tap {void} only to reopen a day that was closed by mistake.', ar: 'اضغط {void} فقط لإعادة فتح يوم أُقفل بالخطأ.' },
    ],
    component: lazy(() => import('./recent-closes.jsx')),
    roles: ROLES,
  },
];
