import { lazy } from 'react';
import { L } from './labels.js';

const ROLES = ['restaurant_owner', 'branch_manager', 'employee'];
const base = { app: 'waiter', area: 'floor', route: '/waiter/', roles: ROLES, device: 'phone' };

export const area = {
  id: 'floor',
  title: { en: 'Tables', ar: 'الطاولات' },
  description: {
    en: 'The Tables tab is the waiter’s home: every table with its bill and time. Tap a table to seat guests, order or collect.',
    ar: 'تبويب الطاولات هو الشاشة الرئيسية للنادل: كل طاولة مع فاتورتها ووقتها. اضغط على طاولة لإجلاس الضيوف أو الطلب أو التحصيل.',
  },
};

export const topics = [
  {
    ...base,
    id: 'waiter.floor.overview',
    icon: 'table',
    title: { en: 'The waiter screen', ar: 'شاشة النادل' },
    subtitle: { en: 'Read the table cards and the tabs at the bottom', ar: 'اقرأ بطاقات الطاولات والتبويبات في الأسفل' },
    about: {
      en: 'The Tables tab shows every table of your floor: who is seated, the bill so far and for how long.',
      ar: 'تبويب الطاولات يعرض كل طاولات الصالة: أين يجلس الضيوف، والفاتورة حتى الآن، ومنذ متى.',
    },
    labels: { tables: L.tabTables, calls: L.tabCalls, orders: L.tabOrders, curbside: L.tabCurbside, menu: L.tabMenu, free: L.free },
    steps: [
      { frames: 90, en: 'This is your home screen: every table on your floor, in one place.', ar: 'هذه شاشتك الرئيسية: كل طاولات الصالة في مكان واحد.' },
      { frames: 105, en: 'A red edge means guests are seated. It shows the bill, the minutes and the guests.', ar: 'الحافة الحمراء تعني أن الضيوف جالسون. تعرض الفاتورة والدقائق وعدد الضيوف.' },
      { frames: 80, en: 'Tables marked {free} are empty and ready for new guests.', ar: 'الطاولات المكتوب عليها {free} فارغة وجاهزة لضيوف جدد.' },
      { frames: 110, en: 'The tabs at the bottom move you between {tables}, {calls}, {orders} and more.', ar: 'التبويبات في الأسفل تنقلك بين {tables} و{calls} و{orders} وغيرها.' },
      { frames: 95, en: '{curbside} is for cars waiting outside. {menu} shows dishes and prices.', ar: '{curbside} للسيارات المنتظرة في الخارج. و{menu} تعرض الأطباق والأسعار.' },
      { frames: 90, en: 'The number on {orders} counts orders ready to serve.', ar: 'الرقم على {orders} يعدّ الطلبات الجاهزة للتقديم.' },
      { frames: 95, en: 'The green dot means you are online. New calls and orders arrive by themselves.', ar: 'النقطة الخضراء تعني أنك متصل. النداءات والطلبات الجديدة تصل وحدها.' },
    ],
    component: lazy(() => import('./overview.jsx')),
  },
  {
    ...base,
    id: 'waiter.floor.seat',
    icon: 'team',
    title: { en: 'Seating a table', ar: 'إجلاس الضيوف على طاولة' },
    subtitle: { en: 'Choose a free table and say how many guests', ar: 'اختر طاولة متاحة وحدّد عدد الضيوف' },
    about: {
      en: 'Seat guests as they sit down, so the whole team sees the table is taken and how many are there.',
      ar: 'سجّل جلوس الضيوف فور وصولهم، ليرى الفريق كله أن الطاولة مشغولة وكم عدد الضيوف.',
    },
    labels: { seatGuests: L.seatGuests, addGuestDetails: L.addGuestDetails, seatTable: L.seatTable, close: L.close },
    steps: [
      { frames: 90, en: 'When guests sit down, mark the table as taken so everyone knows.', ar: 'عندما يجلس الضيوف، سجّل الطاولة كمشغولة ليعرف الجميع.' },
      { frames: 80, en: 'Tap a free table, here T-3, to open it.', ar: 'اضغط على طاولة متاحة، هنا T-3، لفتحها.' },
      { frames: 80, en: 'Tap {seatGuests} under the table number.', ar: 'اضغط {seatGuests} تحت رقم الطاولة.' },
      { frames: 80, en: 'Tap how many guests are sitting, for example 4.', ar: 'اضغط عدد الضيوف الجالسين، مثلاً 4.' },
      { frames: 105, en: 'For a regular guest, tap {addGuestDetails} to note a name.', ar: 'لضيف دائم، اضغط {addGuestDetails} لتسجيل اسمه.' },
      { frames: 95, en: 'Tap {seatTable}. The table now shows the number of guests.', ar: 'اضغط {seatTable}. تعرض الطاولة الآن عدد الضيوف.' },
      { frames: 100, en: 'Tap {close}. T-3 now has a red edge, a timer and the guests.', ar: 'اضغط {close}. أصبح لـ T-3 حافة حمراء ومؤقت وعدد الضيوف.' },
    ],
    component: lazy(() => import('./seat.jsx')),
  },
];
