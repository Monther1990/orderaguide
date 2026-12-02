import { lazy } from 'react';
import { L } from './labels.js';

const ROLES = ['restaurant_owner', 'branch_manager', 'employee'];
const base = { app: 'pos', area: 'till-payment', route: '/pos', roles: ROLES, device: 'desktop' };

export const area = {
  id: 'till-payment',
  title: { en: 'Bills and payment', ar: 'الفواتير والدفع' },
  description: {
    en: 'Everything at the end of a meal: take cash with change, card or on account, split the bill between guests, give a quick discount, use loyalty points and print the bill.',
    ar: 'كل ما يلزم في نهاية الوجبة: استلام النقد مع الباقي، أو البطاقة، أو على الحساب، وتقسيم الفاتورة بين الضيوف، وإعطاء خصم سريع، واستخدام نقاط الولاء، وطباعة الفاتورة.',
  },
};

const recordCard = { en: 'Record 14.070 · Card', ar: 'Record 14.070 · Card' };
const chargeAccount = { en: 'Charge 14.070 · On account', ar: 'Charge 14.070 · On account' };

export const topics = [
  {
    ...base,
    id: 'pos.till-payment.cash',
    icon: 'receipt',
    title: { en: 'Cash with change', ar: 'الدفع نقداً مع الباقي' },
    subtitle: { en: 'Type what the guest hands you, give back the change', ar: 'اكتب ما يعطيك الضيف، وأعد له الباقي' },
    about: {
      en: 'Take a cash payment: the till works out the change, marks the bill paid and prints the receipt.',
      ar: 'استلم دفعة نقدية: تحسب نقطة البيع الباقي، وتعلّم الفاتورة كمدفوعة، وتطبع الإيصال.',
    },
    labels: { collect: L.collect, cash: L.cash, freeTable: L.freeTable },
    steps: [
      { frames: 100, en: 'When the guest is ready to pay, tap their table to see what they owe.', ar: 'عندما يكون الضيف جاهزاً للدفع، اضغط على طاولته لترى المبلغ المطلوب.' },
      { frames: 80, en: 'Tap {collect}. The payment sheet opens on {cash}.', ar: 'اضغط {collect}. تُفتح نافذة الدفع على {cash}.' },
      { frames: 80, en: 'Type the cash the guest hands you on the keypad.', ar: 'اكتب على لوحة الأرقام المبلغ النقدي الذي يعطيك إياه الضيف.' },
      { frames: 80, en: 'The change to give back shows in green.', ar: 'يظهر الباقي الذي تعيده للضيف باللون الأخضر.' },
      { frames: 100, en: 'Tap {collect} to finish. The bill shows paid and the receipt prints.', ar: 'اضغط {collect} للإنهاء. تظهر الفاتورة مدفوعة ويُطبع الإيصال.' },
      { frames: 100, en: 'When the guests leave, tap {freeTable} so the table shows free again.', ar: 'عندما يغادر الضيوف، اضغط {freeTable} لتظهر الطاولة متاحة من جديد.' },
    ],
    component: lazy(() => import('./cash.jsx')),
  },
  {
    ...base,
    id: 'pos.till-payment.card-account',
    icon: 'card',
    title: { en: 'Card or on account', ar: 'البطاقة أو على الحساب' },
    subtitle: { en: 'Record a card payment, or charge a company account', ar: 'سجّل دفعة بالبطاقة، أو حمّلها على حساب شركة' },
    about: {
      en: 'Record a card payment after the machine approves it, or charge the bill to a house account that pays later.',
      ar: 'سجّل دفعة البطاقة بعد موافقة الجهاز، أو حمّل الفاتورة على حساب آجل يُسدَّد لاحقاً.',
    },
    labels: { collect: L.collect, card: L.card, recordCard, onAccount: L.onAccount, chargeAccount },
    steps: [
      { frames: 90, en: 'Card and account payments start the same way: tap {collect}.', ar: 'الدفع بالبطاقة أو على الحساب يبدأ بالطريقة نفسها: اضغط {collect}.' },
      { frames: 90, en: 'For a card, tap {card}, then run the card on the payment machine.', ar: 'للبطاقة، اضغط {card}، ثم مرّر البطاقة على جهاز الدفع.' },
      { frames: 90, en: 'Once the machine approves it, tap {recordCard}.', ar: 'بعد موافقة الجهاز، اضغط {recordCard}.' },
      { frames: 80, en: 'For a company that pays later, tap {onAccount}.', ar: 'لشركة تدفع لاحقاً، اضغط {onAccount}.' },
      { frames: 90, en: 'Pick the account. You see what it owes now and its limit.', ar: 'اختر الحساب. ترى ما عليه الآن وحدّه.' },
      { frames: 100, en: 'Tap {chargeAccount}. The bill is paid and added to that account.', ar: 'اضغط {chargeAccount}. تُسجَّل الفاتورة مدفوعة وتُضاف إلى ذلك الحساب.' },
    ],
    component: lazy(() => import('./card-account.jsx')),
  },
  {
    ...base,
    id: 'pos.till-payment.split',
    icon: 'adjust',
    title: { en: 'Split the bill', ar: 'تقسيم الفاتورة' },
    subtitle: { en: 'Each guest pays for their own dishes, or shares a part', ar: 'كل ضيف يدفع ثمن أطباقه، أو يتقاسم جزءاً' },
    about: {
      en: 'Tick the dishes one guest had, then take them alone or share them in equal parts, each by cash or card.',
      ar: 'أشّر على أطباق ضيف واحد، ثم حصّلها وحدها أو قسّمها بالتساوي، كل جزء نقداً أو بالبطاقة.',
    },
    labels: { collect: L.collect, splitBill: L.splitBill, cash: L.cash, card: L.card },
    steps: [
      { frames: 90, en: 'To let a guest pay for their own dishes, tick what they had.', ar: 'ليدفع الضيف ثمن أطباقه فقط، أشّر على ما طلبه.' },
      { frames: 110, en: '{collect} now takes only the ticked dishes. To share them, tap {splitBill}.', ar: '{collect} يحصّل الآن الأطباق المؤشَّر عليها فقط. لتقسيمها، اضغط {splitBill}.' },
      { frames: 90, en: 'Tap how many people share. Each part shows under the number.', ar: 'اختر عدد الأشخاص المتقاسمين. يظهر نصيب كل شخص تحت الرقم.' },
      { frames: 100, en: 'Take each part by tapping {cash} or {card} on its line.', ar: 'حصّل كل جزء بالضغط على {cash} أو {card} في سطره.' },
      { frames: 100, en: 'When every part is paid, the split is saved and the bill shows what is left.', ar: 'عند دفع كل الأجزاء يُحفظ التقسيم، وتعرض الفاتورة المبلغ المتبقي.' },
    ],
    component: lazy(() => import('./split.jsx')),
  },
  {
    ...base,
    id: 'pos.till-payment.discount',
    icon: 'tag',
    title: { en: 'Quick discount', ar: 'الخصم السريع' },
    subtitle: { en: 'One tap on the payment sheet, no code to type', ar: 'ضغطة واحدة في نافذة الدفع، بدون كتابة رمز' },
    about: {
      en: 'Quick discount buttons appear on the payment sheet once the owner sets them up in Admin → Offers.',
      ar: 'تظهر أزرار الخصم السريع في نافذة الدفع بعد أن يُعدّها المالك من لوحة الإدارة ← العروض.',
    },
    labels: { collect: L.collect, qdRemove: L.qdRemove },
    steps: [
      { frames: 100, en: 'Quick discounts are buttons the owner sets up in Offers. Staff just tap them.', ar: 'الخصومات السريعة أزرار يُعدّها المالك في العروض، والموظف يضغطها فقط.' },
      { frames: 90, en: 'Tap {collect}. The discount buttons show at the top of the sheet.', ar: 'اضغط {collect}. تظهر أزرار الخصم أعلى النافذة.' },
      { frames: 90, en: 'Tap the discount the guest gets. It comes off the bill at once.', ar: 'اضغط الخصم الذي يستحقه الضيف. يُخصم من الفاتورة فوراً.' },
      { frames: 80, en: 'Picked the wrong one? Tap {qdRemove} next to it.', ar: 'اخترت خصماً خاطئاً؟ اضغط {qdRemove} بجانبه.' },
      { frames: 80, en: 'Then take the payment as usual.', ar: 'ثم استلم الدفعة كالمعتاد.' },
    ],
    component: lazy(() => import('./discount.jsx')),
  },
  {
    ...base,
    id: 'pos.till-payment.loyalty',
    icon: 'gift',
    title: { en: 'Loyalty at the till', ar: 'الولاء عند الكاشير' },
    subtitle: { en: 'Add the guest, earn points, redeem a reward', ar: 'أضف الضيف، اكسب النقاط، واستبدل مكافأة' },
    about: {
      en: 'Add a loyalty member to the bill by phone or card. With enough points they can take a reward off this bill.',
      ar: 'أضف عضو الولاء إلى الفاتورة برقم الجوال أو البطاقة. إن كانت نقاطه كافية يمكنه خصم مكافأة من هذه الفاتورة.',
    },
    labels: { scan: L.scan, add: L.add, emailCode: L.emailCode, redeem: L.redeem },
    steps: [
      { frames: 90, en: 'Add the guest to loyalty so this bill earns them points.', ar: 'أضف الضيف إلى برنامج الولاء لتكسبه هذه الفاتورة نقاطاً.' },
      { frames: 100, en: 'Type the guest’s phone number, or tap {scan} to read their card.', ar: 'اكتب رقم جوال الضيف، أو اضغط {scan} لقراءة بطاقته.' },
      { frames: 80, en: 'Tap {add}. Their name and points show here.', ar: 'اضغط {add}. يظهر اسمه ونقاطه هنا.' },
      { frames: 90, en: 'With enough points, tap {emailCode} to send them a code.', ar: 'إن كانت النقاط كافية، اضغط {emailCode} ليصله رمز.' },
      { frames: 100, en: 'Type the code the guest reads out, then tap {redeem}.', ar: 'اكتب الرمز الذي يقرؤه الضيف، ثم اضغط {redeem}.' },
      { frames: 100, en: 'The reward comes off the bill. New points are added once it is paid.', ar: 'تُخصم المكافأة من الفاتورة، وتُضاف النقاط الجديدة بعد الدفع.' },
    ],
    component: lazy(() => import('./loyalty.jsx')),
  },
  {
    ...base,
    id: 'pos.till-payment.print',
    icon: 'report',
    title: { en: 'Printing the bill', ar: 'طباعة الفاتورة' },
    subtitle: { en: 'Print the bill, and what to do when the printer is off', ar: 'اطبع الفاتورة، وماذا تفعل عندما تتوقف الطابعة' },
    about: {
      en: 'Print a bill for the guests, and see and resend anything that waited while the printer was off.',
      ar: 'اطبع فاتورة للضيوف، واعرض وأعد إرسال ما انتظر أثناء توقف الطابعة.',
    },
    labels: { collect: L.collect, printer: L.printer, tryAll: L.tryAll },
    steps: [
      { frames: 80, en: 'You can print the bill for the guests to check before they pay.', ar: 'يمكنك طباعة الفاتورة ليراجعها الضيوف قبل الدفع.' },
      { frames: 90, en: 'Tap the printer button next to {collect}. The bill prints straight away.', ar: 'اضغط زر الطابعة بجانب {collect}. تُطبع الفاتورة فوراً.' },
      { frames: 100, en: 'If the printer is off, the bill waits and {printer} turns red with a count.', ar: 'إذا كانت الطابعة متوقفة، تنتظر الفاتورة ويتحول {printer} إلى الأحمر مع عدد.' },
      { frames: 80, en: 'Tap {printer} to see what is waiting.', ar: 'اضغط {printer} لترى ما ينتظر الطباعة.' },
      { frames: 100, en: 'Fix the printer, then tap {tryAll} to print everything waiting.', ar: 'أصلح الطابعة، ثم اضغط {tryAll} لطباعة كل ما ينتظر.' },
      { frames: 100, en: 'These ticks print kitchen tickets on send and receipts once paid.', ar: 'هذان الخياران يطبعان تذكرة المطبخ عند الإرسال، والإيصال بعد الدفع.' },
    ],
    component: lazy(() => import('./print.jsx')),
  },
];
