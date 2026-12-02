import { lazy } from 'react';
import { L } from './labels.js';

const ROLES = ['restaurant_owner', 'branch_manager', 'employee'];
const base = { app: 'kds', area: 'tickets', route: '/kds/', roles: ROLES, device: 'desktop' };

export const area = {
  id: 'tickets',
  title: { en: 'Kitchen tickets', ar: 'تذاكر المطبخ' },
  description: {
    en: 'Every order the kitchen must cook shows as a ticket, oldest first. Each ticket lists the dishes, counts the waiting time, and moves from new to preparing to ready as you tap it.',
    ar: 'كل طلب يجب أن يطبخه المطبخ يظهر كتذكرة، الأقدم أولاً. تعرض كل تذكرة الأطباق، وتحسب وقت الانتظار، وتنتقل من جديد إلى قيد التحضير إلى جاهز كلما ضغطت عليها.',
  },
};

export const topics = [
  {
    ...base,
    id: 'kds.tickets.reading',
    icon: 'orders',
    title: { en: 'Reading a ticket', ar: 'قراءة التذكرة' },
    subtitle: { en: 'Table, dishes, extras and the waiting-time colours', ar: 'الطاولة والأطباق والإضافات وألوان وقت الانتظار' },
    about: {
      en: 'Each card on the kitchen screen is one order. It tells you what to cook, for whom, and how long the guest has waited.',
      ar: 'كل بطاقة على شاشة المطبخ هي طلب واحد. تخبرك ماذا تطبخ ولمن، وكم انتظر الضيف.',
    },
    labels: { urgent: L.waitUrgent, paid: L.paidFinishServe },
    steps: [
      { frames: 95, en: 'The kitchen screen shows every order to cook, one ticket each, oldest first.', ar: 'شاشة المطبخ تعرض كل طلب يجب طبخه، تذكرة لكل طلب، الأقدم أولاً.' },
      { frames: 95, en: 'The big number is the table. Under it are the ticket number and the time.', ar: 'الرقم الكبير هو الطاولة. تحته رقم التذكرة ووقت الطلب.' },
      { frames: 95, en: 'Each line is one dish and how many to make. Extras show under it with a +.', ar: 'كل سطر طبق واحد وعدد ما يجب تحضيره. تظهر الإضافات تحته بعلامة +.' },
      { frames: 105, en: 'The clock counts from the order time: green, then amber, then red.', ar: 'الساعة تعدّ من وقت الطلب: أخضر، ثم برتقالي، ثم أحمر.' },
      { frames: 90, en: '{urgent} in red means the guest has waited too long. Cook it first.', ar: '{urgent} بالأحمر يعني أن الضيف انتظر طويلاً. حضّره أولاً.' },
      { frames: 95, en: 'A green {paid} tag means the guest has paid. Finish and serve.', ar: 'وسم {paid} الأخضر يعني أن الضيف دفع. أكمل الطلب وقدّمه.' },
    ],
    component: lazy(() => import('./reading.jsx')),
  },
  {
    ...base,
    id: 'kds.tickets.start-ready',
    icon: 'pot',
    title: { en: 'Start preparing → Ready', ar: 'ابدأ التحضير ← جاهز' },
    subtitle: { en: 'Tell everyone when you start cooking and when food is done', ar: 'أخبر الجميع متى بدأت الطبخ ومتى جهز الطعام' },
    about: {
      en: 'Two taps move a ticket along: one when you start cooking, one when the food is ready.',
      ar: 'ضغطتان تنقلان التذكرة: واحدة عندما تبدأ الطبخ، وأخرى عندما يجهز الطعام.',
    },
    labels: { new: L.statusNew, start: L.startPreparing, preparing: L.statusPreparing, ready: L.markReady },
    steps: [
      { frames: 95, en: 'New orders drop onto the board with a red {new} tag and a sound.', ar: 'تصل الطلبات الجديدة إلى الشاشة بوسم {new} أحمر وصوت تنبيه.' },
      { frames: 85, en: 'When you start cooking a ticket, tap {start}.', ar: 'عندما تبدأ طبخ تذكرة، اضغط {start}.' },
      { frames: 90, en: 'The ticket turns amber and shows {preparing}, so everyone knows it is cooking.', ar: 'تصبح التذكرة برتقالية وتظهر {preparing}، ليعرف الجميع أنها تُطبخ.' },
      { frames: 85, en: 'When every dish on it is done, tap {ready}.', ar: 'عندما تنتهي كل أطباقها، اضغط {ready}.' },
      { frames: 105, en: 'The ticket turns green, then leaves the screen. The food is ready to serve.', ar: 'تصبح التذكرة خضراء ثم تختفي من الشاشة. الطعام جاهز للتقديم.' },
    ],
    component: lazy(() => import('./start-ready.jsx')),
  },
  {
    ...base,
    id: 'kds.tickets.sold-out',
    icon: 'dish',
    title: { en: 'Mark a dish sold out', ar: 'تعليم طبق كنافد' },
    subtitle: { en: 'Stop a dish selling everywhere, straight from a ticket', ar: 'أوقف بيع طبق في كل مكان، مباشرة من التذكرة' },
    about: {
      en: 'When the kitchen runs out of a dish, hold its name on any ticket to take it off sale at once.',
      ar: 'عندما ينفد طبق في المطبخ، اضغط مطولاً على اسمه في أي تذكرة لإيقاف بيعه فوراً.',
    },
    labels: { cancel: L.cancel, confirm86: L.confirm86Action },
    steps: [
      { frames: 90, en: 'Ran out of a dish? You can stop it selling right from a ticket.', ar: 'نفد طبق؟ يمكنك إيقاف بيعه مباشرة من التذكرة.' },
      { frames: 90, en: 'Press and hold the dish name until it turns pink.', ar: 'اضغط مطولاً على اسم الطبق حتى يصبح وردياً.' },
      { frames: 100, en: 'A box asks you to confirm. The dish will leave the guest menu, POS and waiter app.', ar: 'تظهر نافذة للتأكيد. سيختفي الطبق من قائمة الضيوف والكاشير وتطبيق النادل.' },
      { frames: 85, en: 'Pressed the wrong dish? Tap {cancel} and nothing changes.', ar: 'ضغطت على طبق خطأ؟ اضغط {cancel} ولن يتغير شيء.' },
      { frames: 90, en: 'Tap {confirm86}. Guests and staff can no longer order it.', ar: 'اضغط {confirm86}. لن يستطيع الضيوف ولا الموظفون طلبه بعد الآن.' },
    ],
    component: lazy(() => import('./sold-out.jsx')),
  },
];
