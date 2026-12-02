import { lazy } from 'react';
import { L } from './labels.js';

const ROLES = ['restaurant_owner', 'branch_manager', 'employee'];
const base = { app: 'special-room', area: 'room-requests', route: '/special-room/', roles: ROLES, device: 'desktop' };

export const area = {
  id: 'room-requests',
  title: { en: 'Room requests', ar: 'طلبات الغرفة' },
  description: {
    en: 'The special room screen lists every request for charcoal, hookah, water and the like, oldest first. Each card shows the table, how long it has waited and what to bring; mark it when you start and when it is done.',
    ar: 'شاشة الغرفة الخاصة تعرض كل طلب للفحم والشيشة والماء وما شابه، الأقدم أولاً. تعرض كل بطاقة الطاولة ومدة الانتظار وما يجب إحضاره؛ علِّم عليه عندما تبدأ وعندما تنتهي.',
  },
};

export const topics = [
  {
    ...base,
    id: 'special-room.room-requests.reading',
    icon: 'orders',
    title: { en: 'Reading a request', ar: 'قراءة الطلب' },
    subtitle: { en: 'Table, waiting time, who asked and what to bring', ar: 'الطاولة ووقت الانتظار ومن طلب وماذا تُحضر' },
    about: {
      en: 'Each card on the special room screen is one request. It tells you what to bring, to which table, and how long they have waited.',
      ar: 'كل بطاقة على شاشة الغرفة الخاصة طلب واحد. تخبرك ماذا تُحضر، ولأي طاولة، وكم انتظروا.',
    },
    labels: { waiting: L.statusWaiting, inProgress: L.statusPreparing },
    steps: [
      { frames: 95, en: 'This screen lists everything the special room must bring out, like charcoal and water.', ar: 'هذه الشاشة تعرض كل ما يجب أن تُخرجه الغرفة الخاصة، مثل الفحم والماء.' },
      { frames: 95, en: 'The big number is the table. The clock shows how many minutes it has waited.', ar: 'الرقم الكبير هو الطاولة. الساعة تبيّن كم دقيقة انتظر الطلب.' },
      { frames: 85, en: 'After 10 minutes the time turns red. Take that one out first.', ar: 'بعد 10 دقائق يصبح الوقت أحمر. أخرج هذا الطلب أولاً.' },
      { frames: 100, en: '{waiting} means nobody has started it yet; {inProgress} means someone is on it.', ar: '{waiting} تعني أن أحداً لم يبدأ به بعد؛ {inProgress} تعني أن أحدهم يعمل عليه.' },
      { frames: 100, en: 'Beside the tag: who asked — a guest, the till, a waiter, or a dish on an order.', ar: 'بجانب الوسم: من طلب — ضيف، أو الكاشير، أو النادل، أو طبق ضمن طلب.' },
      { frames: 100, en: 'Each line is what to bring and how many. A guest’s note shows under it.', ar: 'كل سطر هو ما يجب إحضاره وكم. تظهر ملاحظة الضيف تحته.' },
      { frames: 85, en: 'The count at the top shows how many requests are still open.', ar: 'العدد في الأعلى يبيّن كم طلباً ما زال مفتوحاً.' },
    ],
    component: lazy(() => import('./reading.jsx')),
  },
  {
    ...base,
    id: 'special-room.room-requests.start-done',
    icon: 'play',
    title: { en: 'Start and Done', ar: 'ابدأ وتم' },
    subtitle: { en: 'Show the team you are on it, then clear it when it is out', ar: 'أخبر الفريق أنك تعمل عليه، ثم أزله عند إخراجه' },
    about: {
      en: 'Two taps move a request along: one when you begin preparing it, one when it has reached the table.',
      ar: 'ضغطتان تنقلان الطلب: واحدة عندما تبدأ تحضيره، وواحدة عندما يصل إلى الطاولة.',
    },
    labels: { waiting: L.statusWaiting, inProgress: L.statusPreparing, start: L.start, done: L.done, empty: L.queueEmpty },
    steps: [
      { frames: 95, en: 'A new request rings and appears on the screen with a red {waiting} tag.', ar: 'يرنّ الطلب الجديد ويظهر على الشاشة بوسم {waiting} الأحمر.' },
      { frames: 80, en: 'When you begin preparing it, tap {start}.', ar: 'عندما تبدأ تحضيره، اضغط {start}.' },
      { frames: 95, en: 'The card turns amber and shows {inProgress}, so the team knows it is handled.', ar: 'تصبح البطاقة برتقالية وتعرض {inProgress}، فيعرف الفريق أن أحداً يتولاه.' },
      { frames: 85, en: 'When you have taken it to the table, tap {done}.', ar: 'عندما توصله إلى الطاولة، اضغط {done}.' },
      { frames: 85, en: 'The card leaves the screen and the count at the top goes down.', ar: 'تختفي البطاقة من الشاشة وينقص العدد في الأعلى.' },
      { frames: 95, en: 'A quick job? You can tap {done} straight away, without {start}.', ar: 'مهمة سريعة؟ يمكنك الضغط على {done} مباشرة، دون {start}.' },
      { frames: 95, en: 'When everything is out, the screen says {empty}', ar: 'عندما يخرج كل شيء، تعرض الشاشة {empty}' },
    ],
    component: lazy(() => import('./start-done.jsx')),
  },
];
