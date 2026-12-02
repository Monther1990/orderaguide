import { lazy } from 'react';
import { L } from './labels.js';

const ROLES = ['restaurant_owner', 'branch_manager'];
const base = { app: 'admin', area: 'offers', route: '/offers', roles: ROLES };

export const area = {
  id: 'offers',
  title: { en: 'Offers', ar: 'العروض' },
  description: {
    en: 'Offers give guests a better price or a reason to order more: discount codes, quick discounts for staff, seasonal offers between two dates, and pairings in the cart.',
    ar: 'العروض تمنح الضيوف سعرًا أفضل أو سببًا ليطلبوا أكثر: رموز خصم، وخصم سريع للموظفين، وعروض موسمية بين تاريخين، واقتراحات أصناف في السلة.',
  },
};

export const topics = [
  {
    ...base,
    id: 'admin.offers.code',
    icon: 'tag',
    title: { en: 'Create a discount code', ar: 'إنشاء رمز خصم' },
    subtitle: { en: 'A code guests or cashiers enter for money off', ar: 'رمز يُدخله الضيف أو الكاشير ليحصل على خصم' },
    about: {
      en: 'Discount codes take money off a bill. You choose the value, what it covers, a minimum bill, a limit and an end date.',
      ar: 'رموز الخصم تخفّض مبلغ الفاتورة. أنت تحدّد القيمة وما يشمله الرمز وأقل مبلغ للفاتورة وحد الاستخدام وتاريخ الانتهاء.',
    },
    labels: { newCode: L.newCode, generate: L.generate, scope: L.scope, createCode: L.createCode },
    steps: [
      { frames: 90, en: 'Discount codes take money off a bill when a guest or cashier uses the code.', ar: 'رموز الخصم تخفّض مبلغ الفاتورة عندما يستخدم الضيف أو الكاشير الرمز.' },
      { frames: 75, en: 'Tap {newCode} to make a new one.', ar: 'اضغط {newCode} لإنشاء رمز جديد.' },
      { frames: 90, en: 'Type a code guests can remember, or tap {generate} for a random one.', ar: 'اكتب رمزًا يسهل على الضيوف تذكّره، أو اضغط {generate} لرمز عشوائي.' },
      { frames: 110, en: 'Add a description, then set the value: a percent, or a fixed rial amount.', ar: 'أضف وصفًا، ثم حدّد القيمة: نسبة مئوية أو مبلغًا ثابتًا بالريال.' },
      { frames: 120, en: 'Under {scope}, limit it to one category or one item if you like.', ar: 'من {scope} يمكنك حصره في فئة واحدة أو صنف واحد إن أردت.' },
      { frames: 120, en: 'Set a minimum bill, how many times it can be used, and an end date.', ar: 'حدّد أقل مبلغ للفاتورة، وعدد مرات الاستخدام، وتاريخ الانتهاء.' },
      { frames: 110, en: 'Tap {createCode}. The code works straight away.', ar: 'اضغط {createCode}. يعمل الرمز فورًا.' },
    ],
    component: lazy(() => import('./code.jsx')),
  },
  {
    ...base,
    id: 'admin.offers.quick',
    icon: 'receipt',
    title: { en: 'Quick discount for staff', ar: 'خصم سريع للموظفين' },
    subtitle: { en: 'One tap at payment, no code to type', ar: 'ضغطة واحدة عند الدفع دون كتابة رمز' },
    about: {
      en: 'A quick discount is a button waiters and cashiers tap before payment. No code and no manager needed, and reports show who gave it.',
      ar: 'الخصم السريع زر يضغطه النادل أو الكاشير قبل الدفع، دون رمز ودون مدير، وتُظهر التقارير من منحه.',
    },
    labels: { newCode: L.newCode, quick: L.quick, caption: L.caption, createCode: L.createCode },
    steps: [
      { frames: 90, en: 'Quick discounts are buttons staff tap at payment. Start with {newCode}.', ar: 'الخصم السريع زر يضغطه الموظف عند الدفع. ابدأ بـ {newCode}.' },
      { frames: 80, en: 'Tick {quick}.', ar: 'فعّل {quick}.' },
      { frames: 85, en: 'The code fills itself. Staff never type it — it is only for your records.', ar: 'يُملأ الرمز تلقائيًا. لا يكتبه الموظفون أبدًا، فهو للسجلات فقط.' },
      { frames: 75, en: 'Set the discount, for example 10%.', ar: 'حدّد قيمة الخصم، مثلًا 10%.' },
      { frames: 100, en: 'Write the {caption}: staff see it on the button, guests see it on the bill.', ar: 'اكتب {caption}: يراه الموظف على الزر ويراه الضيف في الفاتورة.' },
      { frames: 110, en: 'Tap {createCode}. The button now shows at the till, table and curbside sheets.', ar: 'اضغط {createCode}. يظهر الزر الآن في نقطة البيع وشاشة الطاولة وبطاقة السيارة.' },
    ],
    component: lazy(() => import('./quick.jsx')),
  },
  {
    ...base,
    id: 'admin.offers.manage-codes',
    icon: 'refund',
    title: { en: 'Remove or reopen a code', ar: 'إيقاف رمز أو إعادة فتحه' },
    subtitle: { en: 'Stop a code, or bring it back', ar: 'أوقف رمزًا أو أعده للعمل' },
    about: {
      en: 'Stop a code that should no longer work, or reopen a stopped or expired one. Its history always stays in the reports.',
      ar: 'أوقف رمزًا لم يعد يجب أن يعمل، أو أعد فتح رمز موقوف أو منتهٍ. يبقى سجله دائمًا في التقارير.',
    },
    labels: { remove: L.remove, reopen: L.reopen },
    steps: [
      { frames: 100, en: 'Each code shows how many times it was used and until when it works.', ar: 'يعرض كل رمز عدد مرات استخدامه وحتى متى يعمل.' },
      { frames: 80, en: 'To stop a code, tap {remove}.', ar: 'لإيقاف رمز، اضغط {remove}.' },
      { frames: 100, en: 'Confirm with {remove}. Its history stays in the reports.', ar: 'أكّد بـ {remove}. يبقى سجله في التقارير.' },
      { frames: 90, en: 'A faded code is stopped or expired. Tap {reopen} to bring it back.', ar: 'الرمز الباهت موقوف أو منتهٍ. اضغط {reopen} لإعادته.' },
      { frames: 90, en: 'For an expired code, pick a new end date, or leave it empty for no end.', ar: 'للرمز المنتهي اختر تاريخ انتهاء جديدًا، أو اتركه فارغًا بلا نهاية.' },
      { frames: 100, en: 'Tap {reopen}. Guests and staff can use it again from now.', ar: 'اضغط {reopen}. يستطيع الضيوف والموظفون استخدامه من جديد الآن.' },
    ],
    component: lazy(() => import('./manage-codes.jsx')),
  },
  {
    ...base,
    id: 'admin.offers.seasonal',
    icon: 'calendar',
    title: { en: 'Run a seasonal offer', ar: 'تشغيل عرض موسمي' },
    subtitle: { en: 'An automatic offer between two dates', ar: 'عرض تلقائي بين تاريخين' },
    about: {
      en: 'A seasonal offer, like National Day or Ramadan, comes off every order by itself between two dates, or shows a banner on the guest menu.',
      ar: 'العرض الموسمي، مثل اليوم الوطني أو رمضان، يُخصم تلقائيًا من كل طلب بين تاريخين، أو يظهر كلافتة في قائمة الضيف.',
    },
    labels: { seasonal: L.tabSeasonal, newOffer: L.newOffer, free: L.sFree, bogo: L.sBogo, pct: L.sPercentage, upload: L.upload, createOffer: L.createOffer },
    steps: [
      { frames: 90, en: 'Open {seasonal}: these offers apply by themselves between two dates.', ar: 'افتح {seasonal}: هذه العروض تُطبَّق تلقائيًا بين تاريخين.' },
      { frames: 70, en: 'Tap {newOffer}.', ar: 'اضغط {newOffer}.' },
      { frames: 100, en: 'Give it a name in English and in Arabic.', ar: 'اكتب اسم العرض بالإنجليزية وبالعربية.' },
      { frames: 110, en: '{free} and {bogo} only show a banner to guests. Prices do not change.', ar: '{free} و{bogo} يظهران كلافتة للضيوف فقط، ولا تتغير الأسعار.' },
      { frames: 100, en: 'For money off, choose {pct} and type the value, for example 20.', ar: 'للخصم من السعر اختر {pct} واكتب القيمة، مثلًا 20.' },
      { frames: 100, en: 'Pick the start and end dates. The offer comes off every bill in between.', ar: 'اختر تاريخ البداية والنهاية. يُخصم العرض من كل فاتورة بينهما.' },
      { frames: 90, en: 'Tap {upload} to add a banner picture for the guest menu.', ar: 'اضغط {upload} لإضافة صورة لافتة لقائمة الضيف.' },
      { frames: 110, en: 'Tap {createOffer}. The card counts the days left.', ar: 'اضغط {createOffer}. تعرض البطاقة الأيام المتبقية.' },
    ],
    component: lazy(() => import('./seasonal.jsx')),
  },
  {
    ...base,
    id: 'admin.offers.seasonal-end',
    icon: 'clock',
    title: { en: 'End an offer early', ar: 'إنهاء عرض قبل موعده' },
    subtitle: { en: 'Read the offer cards and stop one now', ar: 'اقرأ بطاقات العروض وأوقف أحدها الآن' },
    about: {
      en: 'Each seasonal offer has a card with its dates and the days left. You can end a running offer before its last day.',
      ar: 'لكل عرض موسمي بطاقة فيها تواريخه والأيام المتبقية. يمكنك إنهاء عرض جارٍ قبل آخر يوم له.',
    },
    labels: { endNow: L.endNow, endOffer: L.endOffer, ended: L.ended },
    steps: [
      { frames: 100, en: 'Each offer card shows its dates, its value and how many days are left.', ar: 'تعرض كل بطاقة عرض تواريخه وقيمته وعدد الأيام المتبقية.' },
      { frames: 80, en: 'To stop a running offer early, tap {endNow}.', ar: 'لإيقاف عرض جارٍ قبل موعده، اضغط {endNow}.' },
      { frames: 90, en: 'Tap {endOffer}. It leaves the guest menu straight away.', ar: 'اضغط {endOffer}. يختفي من قائمة الضيف فورًا.' },
      { frames: 80, en: 'The card stays on the page, faded and marked {ended}.', ar: 'تبقى البطاقة في الصفحة باهتة وعليها {ended}.' },
    ],
    component: lazy(() => import('./seasonal-end.jsx')),
  },
  {
    ...base,
    id: 'admin.offers.pairings',
    icon: 'dish',
    title: { en: 'Suggest a pairing', ar: 'اقتراح صنف مرافق' },
    subtitle: { en: 'Help guests add the right side or drink', ar: 'ساعد الضيف على إضافة الطبق الجانبي أو المشروب المناسب' },
    about: {
      en: 'Pairings show a gentle suggestion in the guest\'s cart, like a karak with the machboos, so they order a little more.',
      ar: 'الاقترانات تعرض اقتراحًا لطيفًا في سلة الضيف، مثل كرك مع المكبوس، ليطلب أكثر قليلًا.',
    },
    labels: { pairings: L.tabPairings, whenCart: L.whenCart, suggest: L.suggest, pairsWith: L.pairsWith, createPairing: L.createPairing, remove: L.remove },
    steps: [
      { frames: 90, en: 'Open {pairings}: they suggest a matching item in the guest\'s cart.', ar: 'افتح {pairings}: تقترح على الضيف صنفًا يناسب ما في سلته.' },
      { frames: 100, en: 'Under {whenCart}, pick the dish — or a whole category — that starts it.', ar: 'من {whenCart} اختر الطبق، أو فئة كاملة، الذي يُظهر الاقتراح.' },
      { frames: 80, en: 'Under {suggest}, pick what the guest should add.', ar: 'من {suggest} اختر ما تقترح على الضيف إضافته.' },
      { frames: 90, en: 'Write your own label, or leave it empty to use {pairsWith}.', ar: 'اكتب عبارتك الخاصة، أو اتركها فارغة لتظهر {pairsWith}.' },
      { frames: 90, en: 'Tap {createPairing}. It appears in the list.', ar: 'اضغط {createPairing}. يظهر في القائمة.' },
      { frames: 80, en: 'To stop a suggestion, tap {remove} on its line.', ar: 'لإيقاف اقتراح، اضغط {remove} في سطره.' },
    ],
    component: lazy(() => import('./pairings.jsx')),
  },
];
