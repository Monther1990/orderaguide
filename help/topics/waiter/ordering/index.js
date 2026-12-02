import { lazy } from 'react';
import { L, fillL } from './labels.js';

const ROLES = ['restaurant_owner', 'branch_manager', 'employee'];
const base = { app: 'waiter', area: 'ordering', route: '/waiter/', roles: ROLES, device: 'phone' };

export const area = {
  id: 'ordering',
  title: { en: 'Orders', ar: 'الطلبات' },
  description: {
    en: 'Take orders at the table by dish photo, serve what the kitchen has ready, and record orders that came from delivery apps.',
    ar: 'خذ الطلبات على الطاولة من صور الأطباق، وقدّم ما جهّزه المطبخ، وسجّل الطلبات القادمة من تطبيقات التوصيل.',
  },
};

export const topics = [
  {
    ...base,
    id: 'waiter.ordering.take-order',
    icon: 'dish',
    title: { en: 'Taking an order with photos', ar: 'أخذ الطلب بالصور' },
    subtitle: { en: 'Tap dishes, choose options, add a note, send', ar: 'اضغط الأطباق، اختر الخيارات، أضف ملاحظة، أرسل' },
    about: {
      en: 'Take the order at the table on your phone. The kitchen gets it the moment you send it.',
      ar: 'خذ الطلب على الطاولة من هاتفك. يصل إلى المطبخ لحظة إرساله.',
    },
    labels: { newOrder: L.newOrderBtn, seatTable: L.seatTable, add: L.optAdd, reviewOrder: L.reviewOrder, sendN: fillL(L.sendN, { n: 2 }) },
    steps: [
      { frames: 100, en: 'Take the order at the table by tapping the dishes on their photos.', ar: 'خذ الطلب على الطاولة بالضغط على صور الأطباق.' },
      { frames: 120, en: 'Open the table, tap {newOrder}, tap how many guests, then {seatTable}.', ar: 'افتح الطاولة، اضغط {newOrder}، اختر عدد الضيوف، ثم {seatTable}.' },
      { frames: 90, en: 'Tap a dish photo to add it. A red number shows how many you added.', ar: 'اضغط صورة الطبق لإضافته. يظهر رقم أحمر بعدد ما أضفت.' },
      { frames: 110, en: 'If a dish has choices, like the rice here, pick one and tap {add}.', ar: 'إذا كان للطبق خيارات، مثل الأرز هنا، اختر واحداً واضغط {add}.' },
      { frames: 90, en: 'Tap {reviewOrder} at the bottom to check the order.', ar: 'اضغط {reviewOrder} في الأسفل لمراجعة الطلب.' },
      { frames: 105, en: 'Type a note for the kitchen under a dish, for example no onions.', ar: 'اكتب ملاحظة للمطبخ تحت الطبق، مثلاً بدون بصل.' },
      { frames: 105, en: 'Tap {sendN}. The kitchen gets the order straight away.', ar: 'اضغط {sendN}. يصل الطلب إلى المطبخ فوراً.' },
    ],
    component: lazy(() => import('./take-order.jsx')),
  },
  {
    ...base,
    id: 'waiter.ordering.serve',
    icon: 'orders',
    title: { en: 'Serving ready dishes', ar: 'تقديم الأطباق الجاهزة' },
    subtitle: { en: 'See what the kitchen has ready and mark it served', ar: 'اعرف ما جهّزه المطبخ وسجّله كمقدَّم' },
    about: {
      en: 'The Orders tab lists every order the kitchen has finished, so nothing waits too long at the pass.',
      ar: 'تبويب الطلبات يعرض كل طلب أنهاه المطبخ، حتى لا ينتظر شيء طويلاً عند منطقة التسليم.',
    },
    labels: { orders: L.tabOrders, deliver: L.deliver },
    steps: [
      { frames: 90, en: '{orders} lists dishes the kitchen has ready, waiting at the pass.', ar: '{orders} تعرض الأطباق التي جهّزها المطبخ وتنتظر عند منطقة التسليم.' },
      { frames: 90, en: 'Each card shows the table, the kitchen ticket and the time.', ar: 'كل بطاقة تعرض الطاولة وتذكرة المطبخ والوقت.' },
      { frames: 90, en: 'Carrying one dish? Tap its line and it gets a tick.', ar: 'تحمل طبقاً واحداً؟ اضغط على سطره فتظهر عليه علامة ✓.' },
      { frames: 90, en: 'Tap {deliver} when the whole order is on the table.', ar: 'اضغط {deliver} عندما يصبح الطلب كله على الطاولة.' },
      { frames: 90, en: 'The card leaves the list and the number on {orders} goes down.', ar: 'تختفي البطاقة من القائمة وينقص الرقم على {orders}.' },
    ],
    component: lazy(() => import('./serve.jsx')),
  },
  {
    ...base,
    id: 'waiter.ordering.other-system',
    icon: 'bag',
    title: { en: 'Order from another system', ar: 'طلب من نظام آخر' },
    subtitle: { en: 'Record a Talabat order for the kitchen and stock', ar: 'سجّل طلب Talabat للمطبخ والمخزون' },
    about: {
      en: 'For orders paid on an app like Talabat. The button shows only when your restaurant has other systems turned on.',
      ar: 'للطلبات المدفوعة في تطبيق مثل Talabat. يظهر الزر فقط إذا كانت الأنظمة الأخرى مفعّلة في مطعمك.',
    },
    labels: { menu: L.tabMenu, newOsys: L.osysNewNamed, theirRef: L.osysRef, addItems: L.osysStart, reviewOrder: L.reviewOrder, osysSend: L.osysSend },
    steps: [
      { frames: 100, en: 'Talabat orders are already paid. Record them here so the kitchen sees them.', ar: 'طلبات Talabat مدفوعة مسبقاً. سجّلها هنا ليراها المطبخ.' },
      { frames: 85, en: 'On {menu}, tap {newOsys} at the top.', ar: 'في {menu}، اضغط {newOsys} في الأعلى.' },
      { frames: 100, en: 'Talabat is already picked. Type {theirRef} from their app.', ar: 'Talabat مختار مسبقاً. اكتب {theirRef} من تطبيقهم.' },
      { frames: 95, en: 'Tap {addItems}, then tap the dishes like any other order.', ar: 'اضغط {addItems}، ثم اضغط الأطباق كأي طلب آخر.' },
      { frames: 100, en: 'Tap {reviewOrder}. It says the order is already paid on Talabat.', ar: 'اضغط {reviewOrder}. يظهر أن الطلب مدفوع مسبقاً عبر Talabat.' },
      { frames: 90, en: 'Tap {osysSend}. Kitchen, stock and reports all see the sale.', ar: 'اضغط {osysSend}. يرى المطبخ والمخزون والتقارير هذا البيع.' },
      { frames: 95, en: 'Today’s Talabat orders are listed at the top, if one needs cancelling.', ar: 'طلبات Talabat اليوم تظهر في الأعلى، إن احتجت إلى إلغاء أحدها.' },
    ],
    component: lazy(() => import('./other-system.jsx')),
  },
];
