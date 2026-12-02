import { lazy } from 'react';
import { L } from './labels.js';

const ROLES = ['restaurant_owner', 'branch_manager', 'employee'];
const base = { app: 'kds', area: 'station', route: '/kds/', roles: ROLES, device: 'desktop' };

export const area = {
  id: 'station',
  title: { en: 'Your kitchen station', ar: 'محطتك في المطبخ' },
  description: {
    en: 'The top bar sets up this screen for your station: which zone it shows, whether tickets show, print or both, and the sound for new orders.',
    ar: 'الشريط العلوي يضبط هذه الشاشة لمحطتك: أي قسم تعرض، وهل تظهر التذاكر أو تُطبع أو الاثنين معاً، وصوت الطلبات الجديدة.',
  },
};

export const topics = [
  {
    ...base,
    id: 'kds.station.zones',
    icon: 'zone',
    title: { en: 'Zones: see only your dishes', ar: 'الأقسام: اعرض أطباقك فقط' },
    subtitle: { en: 'Show one station, like the hot kitchen, on this screen', ar: 'اعرض محطة واحدة، مثل المطبخ الساخن، على هذه الشاشة' },
    about: {
      en: 'If your kitchen is split into zones, each screen can show only the dishes its station cooks.',
      ar: 'إذا كان مطبخك مقسّماً إلى أقسام، يمكن لكل شاشة أن تعرض فقط الأطباق التي تحضّرها محطتها.',
    },
    labels: { allZones: L.allZones, hotKitchen: L.hotKitchen },
    steps: [
      { frames: 90, en: 'Zones let each cooking station see only the dishes it makes.', ar: 'الأقسام تتيح لكل محطة طبخ أن ترى فقط الأطباق التي تحضّرها.' },
      { frames: 85, en: '{allZones} shows every ticket from the whole kitchen.', ar: '{allZones} يعرض كل تذاكر المطبخ كله.' },
      { frames: 85, en: 'Tap your station, for example {hotKitchen}.', ar: 'اضغط على محطتك، مثلاً {hotKitchen}.' },
      { frames: 100, en: 'Only tickets with your dishes stay. Other dishes fade so you can skip them.', ar: 'تبقى فقط التذاكر التي فيها أطباقك. تبهت الأطباق الأخرى لتتجاوزها.' },
      { frames: 90, en: 'The coloured dot shows which station a dish belongs to.', ar: 'النقطة الملوّنة تبيّن إلى أي محطة ينتمي الطبق.' },
      { frames: 100, en: 'Tap {allZones} to see the whole kitchen again. The screen remembers your choice.', ar: 'اضغط {allZones} لترى المطبخ كله من جديد. تتذكر الشاشة اختيارك.' },
      { frames: 95, en: 'A manager sets up zones and their dishes in Admin, under Kitchen zones.', ar: 'يضبط المدير الأقسام وأطباقها من لوحة الإدارة، في أقسام المطبخ.' },
    ],
    component: lazy(() => import('./zones.jsx')),
  },
  {
    ...base,
    id: 'kds.station.print-modes',
    icon: 'receipt',
    title: { en: 'Print modes', ar: 'أوضاع الطباعة' },
    subtitle: { en: 'Show tickets on screen, print them, or both', ar: 'اعرض التذاكر على الشاشة، أو اطبعها، أو الاثنين' },
    about: {
      en: 'Each kitchen screen chooses for itself how it gets orders: on the screen, on paper, or both.',
      ar: 'كل شاشة مطبخ تختار بنفسها كيف تستقبل الطلبات: على الشاشة، أو على الورق، أو الاثنين.',
    },
    labels: { screen: L.modeScreen, both: L.modeBoth, printOnly: L.modePrint, print: L.print, printAgain: L.printAgain, testPrint: L.testPrint },
    steps: [
      { frames: 100, en: 'This button sets how this screen gets orders. Each tap moves to the next one.', ar: 'هذا الزر يحدد كيف تستقبل هذه الشاشة الطلبات. كل ضغطة تنتقل إلى الخيار التالي.' },
      { frames: 85, en: '{screen}: tickets show only on this screen. Nothing prints.', ar: '{screen}: تظهر التذاكر على هذه الشاشة فقط. لا يُطبع شيء.' },
      { frames: 95, en: 'Tap once for {both}: tickets show here and also print on this device.', ar: 'اضغط مرة لـ{both}: تظهر التذاكر هنا وتُطبع أيضاً على هذا الجهاز.' },
      { frames: 95, en: 'Tap again for {printOnly}: the screen becomes a print station.', ar: 'اضغط مرة أخرى لـ{printOnly}: تصبح الشاشة محطة طباعة.' },
      { frames: 100, en: 'New orders print by themselves. Any not printed yet wait here; tap {print}.', ar: 'تُطبع الطلبات الجديدة تلقائياً. ما لم يُطبع بعد ينتظر هنا؛ اضغط {print}.' },
      { frames: 85, en: 'Need another copy for the pass? Tap {printAgain}.', ar: 'تحتاج نسخة أخرى؟ اضغط {printAgain}.' },
      { frames: 100, en: 'Tap {testPrint} to check the printer. Keep this screen open during service.', ar: 'اضغط {testPrint} لتجربة الطابعة. أبقِ هذه الشاشة مفتوحة أثناء العمل.' },
    ],
    component: lazy(() => import('./print-modes.jsx')),
  },
  {
    ...base,
    id: 'kds.station.sound',
    icon: 'sound',
    title: { en: 'Sound and alerts', ar: 'الصوت والتنبيهات' },
    subtitle: { en: 'Hear new orders and know the screen is connected', ar: 'اسمع الطلبات الجديدة واعرف أن الشاشة متصلة' },
    about: {
      en: 'The top bar rings for new orders, shows the time, and tells you if the screen is still connected.',
      ar: 'الشريط العلوي يرنّ للطلبات الجديدة، ويعرض الوقت، ويخبرك إن كانت الشاشة ما زالت متصلة.',
    },
    labels: { enableSound: L.enableSound, soundOn: L.soundOn, muted: L.muted },
    steps: [
      { frames: 90, en: 'The top bar shows the time, the sound setting and the connection.', ar: 'الشريط العلوي يعرض الوقت وإعداد الصوت وحالة الاتصال.' },
      { frames: 90, en: 'Tap {enableSound} so new orders can ring.', ar: 'اضغط {enableSound} لتتمكن الطلبات الجديدة من الرنين.' },
      { frames: 90, en: 'Each new order now plays a sound and drops onto the board.', ar: 'كل طلب جديد يصدر الآن صوتاً ويظهر على الشاشة.' },
      { frames: 100, en: 'Tap {soundOn} to mute alerts. It then reads {muted}; tap again to undo.', ar: 'اضغط {soundOn} لكتم التنبيهات. يظهر بعدها {muted}؛ اضغط مرة أخرى للتراجع.' },
      { frames: 100, en: 'The dot by the clock is green when live, and red while it reconnects.', ar: 'النقطة بجانب الساعة خضراء عند الاتصال، وحمراء أثناء إعادة الاتصال.' },
      { frames: 100, en: 'Pop-up notes tell you when a table calls or a dish is taken off an order.', ar: 'تظهر ملاحظات منبثقة عندما تنادي طاولة أو يُحذف طبق من طلب.' },
    ],
    component: lazy(() => import('./sound.jsx')),
  },
];
