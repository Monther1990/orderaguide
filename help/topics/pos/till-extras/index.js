import { lazy } from 'react';
import { L } from './labels.js';

const ROLES = ['restaurant_owner', 'branch_manager', 'employee'];
const base = { app: 'pos', area: 'till-extras', route: '/pos', roles: ROLES, device: 'desktop' };

export const area = {
  id: 'till-extras',
  title: { en: 'Calls and screen tools', ar: 'النداءات وأدوات الشاشة' },
  description: {
    en: 'The helpers around the tables: guests’ calls for a waiter or the bill, filters and the room map, and the top bar’s Orders, Rush and Sound buttons.',
    ar: 'الأدوات حول الطاولات: نداءات الضيوف لطلب النادل أو الفاتورة، والتصفيات ومخطط الصالة، وأزرار الطلبات والذروة والصوت في الشريط العلوي.',
  },
};

export const topics = [
  {
    ...base,
    id: 'pos.till-extras.calls',
    icon: 'chat',
    title: { en: 'Floor calls', ar: 'نداءات الصالة' },
    subtitle: { en: 'Answer guests who call a waiter or ask for the bill', ar: 'استجب للضيوف الذين ينادون النادل أو يطلبون الفاتورة' },
    about: {
      en: 'Guests can call a waiter or ask for the bill from the table’s QR menu. The calls show here.',
      ar: 'يمكن للضيوف مناداة النادل أو طلب الفاتورة من قائمة QR على الطاولة. تظهر النداءات هنا.',
    },
    labels: { calls: L.calls, onMyWay: L.onMyWay, resolve: L.resolve },
    steps: [
      { frames: 100, en: 'Guests can call a waiter or ask for the bill from their table’s QR menu.', ar: 'يمكن للضيوف مناداة النادل أو طلب الفاتورة من قائمة QR على طاولتهم.' },
      { frames: 80, en: 'The number on {calls} shows how many are waiting. Tap it.', ar: 'الرقم على {calls} يبيّن عدد النداءات المنتظرة. اضغط عليه.' },
      { frames: 100, en: 'Each card shows the table, what the guest wants and how long ago.', ar: 'كل بطاقة تعرض الطاولة، وما يريده الضيف، ومنذ متى.' },
      { frames: 90, en: 'Tap {onMyWay} so the guest knows someone is coming.', ar: 'اضغط {onMyWay} ليعرف الضيف أن أحداً قادم.' },
      { frames: 90, en: 'When it is done, tap {resolve}. The call fades out.', ar: 'عند الانتهاء، اضغط {resolve}. يختفي النداء تدريجياً.' },
    ],
    component: lazy(() => import('./calls.jsx')),
  },
  {
    ...base,
    id: 'pos.till-extras.filters-map',
    icon: 'zone',
    title: { en: 'Filters and the map', ar: 'التصفيات والمخطط' },
    subtitle: { en: 'Find the right table fast when the room is busy', ar: 'اعثر على الطاولة المطلوبة بسرعة عند الزحام' },
    about: {
      en: 'Filters show only the tables you need. The map shows the tables placed as in your room.',
      ar: 'التصفيات تعرض الطاولات التي تحتاجها فقط، والمخطط يعرض الطاولات كما هي في صالتك.',
    },
    labels: { fOccupied: L.fOccupied, fBill: L.fBill, fCalling: L.fCalling, fAll: L.fAll, map: L.map, grid: L.grid },
    steps: [
      { frames: 80, en: 'Filters help you find tables fast when the room is busy.', ar: 'التصفيات تساعدك على إيجاد الطاولات بسرعة عند الزحام.' },
      { frames: 80, en: 'Tap {fOccupied} to see only tables with guests.', ar: 'اضغط {fOccupied} لترى الطاولات التي فيها ضيوف فقط.' },
      { frames: 90, en: '{fBill} and {fCalling} show the tables waiting for you.', ar: '{fBill} و{fCalling} تعرضان الطاولات التي تنتظرك.' },
      { frames: 70, en: 'Tap {fAll} to see every table again.', ar: 'اضغط {fAll} لترى كل الطاولات مجدداً.' },
      { frames: 90, en: 'Tap {map} to see the tables placed as in your room.', ar: 'اضغط {map} لترى الطاولات كما هي في صالتك.' },
      { frames: 100, en: 'The map is drawn in Admin under Tables & QR. {grid} always works.', ar: 'يُرسم المخطط من لوحة الإدارة في الطاولات ورموز QR، و{grid} يعمل دائماً.' },
    ],
    component: lazy(() => import('./filters-map.jsx')),
  },
  {
    ...base,
    id: 'pos.till-extras.top-bar',
    icon: 'settings',
    title: { en: 'Orders, Rush and Sound', ar: 'الطلبات والذروة والصوت' },
    subtitle: { en: 'The buttons along the top of the till', ar: 'الأزرار في أعلى نقطة البيع' },
    about: {
      en: 'The top bar shows whether orders reached the server, switches Rush on and off, and mutes this till.',
      ar: 'الشريط العلوي يبيّن إن وصلت الطلبات إلى الخادم، ويشغّل الذروة ويوقفها، ويكتم صوت هذا الجهاز.',
    },
    labels: { ordersBtn: L.ordersBtn, rush: L.rush, sound: L.sound },
    steps: [
      { frames: 80, en: 'Next to the clock, a green dot means the till is online.', ar: 'بجانب الساعة، النقطة الخضراء تعني أن نقطة البيع متصلة.' },
      { frames: 100, en: '{ordersBtn} shows whether every order has reached the server.', ar: '{ordersBtn} يبيّن إن وصلت كل الطلبات إلى الخادم.' },
      { frames: 90, en: 'Owners and managers tap {rush} at very busy times. It turns amber.', ar: 'يضغط المالك أو المدير {rush} في أوقات الزحام الشديد، فيتحول إلى اللون البرتقالي.' },
      { frames: 70, en: 'Tap it again when things calm down.', ar: 'اضغطه مرة أخرى عندما يهدأ العمل.' },
      { frames: 90, en: '{sound} rings for new orders and calls. Tapping it mutes this till only.', ar: '{sound} ينبّه للطلبات والنداءات الجديدة. الضغط عليه يكتم هذا الجهاز فقط.' },
      { frames: 80, en: 'Keep the sound on during service so no call is missed.', ar: 'أبقِ الصوت مفعّلاً أثناء العمل حتى لا يفوتك أي نداء.' },
    ],
    component: lazy(() => import('./top-bar.jsx')),
  },
];
