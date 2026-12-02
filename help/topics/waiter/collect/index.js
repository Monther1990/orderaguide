import { lazy } from 'react';
import { L } from './labels.js';

const ROLES = ['restaurant_owner', 'branch_manager', 'employee'];
const base = { app: 'waiter', area: 'collect', route: '/waiter/', roles: ROLES, device: 'phone' };

export const area = {
  id: 'collect',
  title: { en: 'Payment', ar: 'الدفع' },
  description: {
    en: 'Collect the bill at the table, in cash or by card, without walking to the till. Then free the table for the next guests.',
    ar: 'حصّل الفاتورة على الطاولة، نقداً أو بالبطاقة، دون الذهاب إلى الكاشير. ثم أخلِ الطاولة للضيوف التاليين.',
  },
};

export const topics = [
  {
    ...base,
    id: 'waiter.collect.cash',
    icon: 'receipt',
    title: { en: 'Collecting payment', ar: 'تحصيل الدفع' },
    subtitle: { en: 'Take cash, see the change, then free the table', ar: 'خذ النقد، اعرف الباقي، ثم أخلِ الطاولة' },
    about: {
      en: 'Take the payment at the table: the app works out the change and closes the bill.',
      ar: 'خذ الدفع على الطاولة: يحسب التطبيق الباقي ويغلق الفاتورة.',
    },
    labels: {
      collectBtn: L.collectLit, cash: L.cash, change: L.change, collect: L.collect,
      paymentComplete: L.paymentComplete, freeTable: L.freeTable,
    },
    steps: [
      { frames: 95, en: 'Take payment at the table from your phone, in cash or by card.', ar: 'خذ الدفع على الطاولة من هاتفك، نقداً أو بالبطاقة.' },
      { frames: 110, en: 'Open the table, check the dishes and the total, then tap {collectBtn}.', ar: 'افتح الطاولة، راجع الأطباق والإجمالي، ثم اضغط {collectBtn}.' },
      { frames: 95, en: '{cash} is chosen. Type the amount the guest gives you, like 20.', ar: '{cash} مختار. اكتب المبلغ الذي يعطيك إياه الضيف، مثل 20.' },
      { frames: 90, en: '{change} shows what to give back, here 5.930.', ar: '{change} يعرض ما تعيده للضيف، هنا 5.930.' },
      { frames: 90, en: 'Tap {collect}. The payment is saved.', ar: 'اضغط {collect}. تُحفظ الدفعة.' },
      { frames: 105, en: 'The bill shows {paymentComplete}. When the guests leave, tap {freeTable}.', ar: 'تظهر على الفاتورة {paymentComplete}. عند مغادرة الضيوف، اضغط {freeTable}.' },
      { frames: 90, en: 'T-1 is free again, ready for the next guests.', ar: 'أصبحت T-1 متاحة من جديد للضيوف التاليين.' },
    ],
    component: lazy(() => import('./cash.jsx')),
  },
  {
    ...base,
    id: 'waiter.collect.card',
    icon: 'card',
    title: { en: 'Paying by card', ar: 'الدفع بالبطاقة' },
    subtitle: { en: 'Run the card on the terminal, then record it', ar: 'مرّر البطاقة على الجهاز، ثم سجّلها' },
    about: {
      en: 'A card payment is made on the card machine, then recorded here so the bill is closed.',
      ar: 'الدفع بالبطاقة يتم على جهاز البطاقات، ثم يُسجَّل هنا لتُغلق الفاتورة.',
    },
    labels: { collectBtn: L.collectLit, card: L.card, collect: L.collect },
    steps: [
      { frames: 90, en: 'When a guest pays by card, record it here too, so the bill closes.', ar: 'عندما يدفع الضيف بالبطاقة، سجّل ذلك هنا أيضاً لتُغلق الفاتورة.' },
      { frames: 90, en: 'Open the table and tap {collectBtn}.', ar: 'افتح الطاولة واضغط {collectBtn}.' },
      { frames: 85, en: 'Tap {card}. The sheet asks you to confirm the card amount.', ar: 'اضغط {card}. تطلب منك النافذة تأكيد مبلغ البطاقة.' },
      { frames: 95, en: 'Run the card on the payment machine and wait until it is approved.', ar: 'مرّر البطاقة على جهاز الدفع وانتظر حتى تتم الموافقة.' },
      { frames: 100, en: 'Then tap {collect}. The bill is marked as paid by card.', ar: 'ثم اضغط {collect}. تُسجَّل الفاتورة كمدفوعة بالبطاقة.' },
    ],
    component: lazy(() => import('./card.jsx')),
  },
];
