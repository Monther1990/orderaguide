import { lazy } from 'react';
import { L } from './labels.js';

const ROLES = ['restaurant_owner'];

export const area = {
  id: 'accounting',
  title: { en: 'Accounting', ar: 'المحاسبة' },
  description: {
    en: 'Accounting & Tax gives the money summary for a period — sales, discounts, VAT, tips, how guests paid — and the VAT you owe.',
    ar: 'المحاسبة والضرائب تعطي ملخص المال لفترة — المبيعات والخصومات والضريبة والإكراميات وطرق الدفع — والضريبة المستحقة عليك.',
  },
};

export const topics = [
  {
    id: 'admin.accounting.sales-summary',
    app: 'admin',
    area: 'accounting',
    route: '/accounting',
    icon: 'scale',
    title: { en: 'Sales summary', ar: 'ملخص المبيعات' },
    subtitle: { en: 'Sales, discounts, VAT and tips for any period', ar: 'المبيعات والخصومات والضريبة والإكراميات لأي فترة' },
    about: {
      en: 'Use this at month or quarter end to see exactly what was sold, given away and collected.',
      ar: 'استخدمها في نهاية الشهر أو الربع لتعرف بدقة ما بِيع وما خُصم وما حُصّل.',
    },
    labels: { d7: L.d7, d30: L.d30, d90: L.d90, totalCollected: L.totalCollected },
    steps: [
      { frames: 80, en: 'Accounting & Tax sums up the money for a period.', ar: 'المحاسبة والضرائب تلخّص المال خلال فترة.' },
      { frames: 80, en: 'Choose the period with {d7}, {d30}, {d90} or the date boxes.', ar: 'اختر الفترة بـ {d7} أو {d30} أو {d90} أو بمربعات التاريخ.' },
      { frames: 90, en: 'Gross sales minus discounts gives net sales.', ar: 'إجمالي المبيعات ناقص الخصومات يساوي صافي المبيعات.' },
      { frames: 80, en: 'VAT and tips are shown apart — they are not your income.', ar: 'الضريبة والإكراميات تظهر منفصلة — فهي ليست دخلك.' },
      { frames: 80, en: '{totalCollected} is everything taken in.', ar: '{totalCollected} هو كل ما تم تحصيله.' },
    ],
    component: lazy(() => import('./sales-summary.jsx')),
    roles: ROLES,
  },
  {
    id: 'admin.accounting.payment-methods',
    app: 'admin',
    area: 'accounting',
    route: '/accounting',
    icon: 'card',
    title: { en: 'Cash, card and online totals', ar: 'مجاميع النقد والبطاقة والإلكتروني' },
    subtitle: { en: 'Match takings to the bank and the card machine', ar: 'طابق المحصّل مع البنك وجهاز البطاقات' },
    about: {
      en: 'See how guests paid — cash, card, online or on account — to check it against your bank.',
      ar: 'اعرف كيف دفع الضيوف — نقدًا أو ببطاقة أو إلكترونيًا أو على الحساب — لتطابقه مع البنك.',
    },
    labels: { collectedBy: L.collectedBy, share: L.colShare, exportCsv: L.exportCsv },
    steps: [
      { frames: 80, en: '{collectedBy} splits the takings by how guests paid.', ar: '{collectedBy} يقسّم المحصّل حسب طريقة دفع الضيوف.' },
      { frames: 100, en: 'Compare cash, card and online with your bank and card machine.', ar: 'قارن النقد والبطاقة والدفع الإلكتروني مع البنك وجهاز البطاقات.' },
      { frames: 80, en: "{share} shows each method's part of the total.", ar: '{share} تبيّن حصة كل طريقة من الإجمالي.' },
      { frames: 80, en: 'Tap {exportCsv} for a daily file for QuickBooks or Xero.', ar: 'اضغط {exportCsv} لملف يومي يناسب QuickBooks أو Xero.' },
    ],
    component: lazy(() => import('./payment-methods.jsx')),
    roles: ROLES,
  },
  {
    id: 'admin.accounting.vat-summary',
    app: 'admin',
    area: 'accounting',
    route: '/accounting',
    icon: 'receipt',
    title: { en: 'VAT summary', ar: 'ملخص الضريبة' },
    subtitle: { en: 'VAT on sales minus the VAT you paid', ar: 'ضريبة المبيعات ناقص الضريبة التي دفعتها' },
    about: {
      en: 'Before you file VAT, this box shows how much you owe for the chosen dates.',
      ar: 'قبل تقديم الإقرار الضريبي، يبيّن هذا المربع كم عليك للتواريخ المختارة.',
    },
    labels: { vatSummary: L.vatSummary, vatNet: L.vatNet },
    steps: [
      { frames: 80, en: 'The {vatSummary} works out what you owe the tax office.', ar: '{vatSummary} يحسب ما عليك للجهة الضريبية.' },
      { frames: 70, en: 'It starts with the VAT you charged on sales.', ar: 'يبدأ بالضريبة التي حصّلتها على المبيعات.' },
      { frames: 90, en: 'VAT you refunded and VAT you paid suppliers is taken off.', ar: 'تُخصم الضريبة التي أرجعتها والضريبة التي دفعتها للموردين.' },
      { frames: 70, en: '{vatNet} is the amount to pay for this period.', ar: '{vatNet} هو المبلغ المستحق الدفع عن هذه الفترة.' },
      { frames: 80, en: 'Set the dates to your VAT period before you file.', ar: 'اضبط التواريخ على فترة الإقرار الضريبي قبل التقديم.' },
      { frames: 80, en: 'Check the figures with your accountant before filing.', ar: 'راجع الأرقام مع المحاسب قبل تقديم الإقرار.' },
    ],
    component: lazy(() => import('./vat-summary.jsx')),
    roles: ROLES,
  },
];
