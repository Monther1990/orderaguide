import { lazy } from 'react';
import { L } from './labels.js';

const ROLES = ['restaurant_owner', 'branch_manager', 'employee'];
const base = { app: 'pos', area: 'till-orders', route: '/pos', roles: ROLES, device: 'desktop' };

export const area = {
  id: 'till-orders',
  title: { en: 'Taking orders', ar: 'استلام الطلبات' },
  description: {
    en: 'The till shows every table on the left and the open bill on the right. Start table, takeaway, walk-in, curbside and delivery orders here, pick dish choices, and void a dish when needed.',
    ar: 'تعرض نقطة البيع كل الطاولات على جانب والفاتورة المفتوحة على الجانب الآخر. من هنا تبدأ طلبات الطاولات والسفري والزبون المباشر والسيارات والتوصيل، وتختار خيارات الأطباق، وتلغي طبقاً عند الحاجة.',
  },
};

export const topics = [
  {
    ...base,
    id: 'pos.till-orders.floor',
    icon: 'table',
    title: { en: 'The till at a glance', ar: 'نقطة البيع في لمحة' },
    subtitle: { en: 'Tables on the left, the open bill on the right', ar: 'الطاولات على جانب، والفاتورة المفتوحة على الجانب الآخر' },
    about: {
      en: 'A quick tour of the till: the tables, the bill panel, the order buttons and the top bar.',
      ar: 'جولة سريعة في نقطة البيع: الطاولات، ولوحة الفاتورة، وأزرار الطلبات، والشريط العلوي.',
    },
    labels: { addTakeaway: L.addTakeaway, calls: L.calls, printer: L.printer, closeDay: L.closeDay, fOccupied: L.fOccupied, map: L.map },
    steps: [
      { frames: 100, en: 'The till shows every table on one side and the open bill on the other.', ar: 'تعرض نقطة البيع كل الطاولات على جانب، والفاتورة المفتوحة على الجانب الآخر.' },
      { frames: 100, en: 'A red side bar means guests are seated. You see the total, minutes and guests.', ar: 'الشريط الأحمر على جانب البطاقة يعني أن هناك ضيوفاً. ترى المبلغ والدقائق وعدد الضيوف.' },
      { frames: 80, en: 'Tap a table to open its bill.', ar: 'اضغط على طاولة لتفتح فاتورتها.' },
      { frames: 90, en: '{addTakeaway} and the buttons next to it start orders without a table.', ar: '{addTakeaway} والأزرار التي بجانبه تبدأ طلبات بدون طاولة.' },
      { frames: 110, en: 'The top bar holds {calls}, {printer}, and {closeDay} for the end of the day.', ar: 'في الشريط العلوي {calls} و{printer}، و{closeDay} لنهاية اليوم.' },
      { frames: 100, en: 'Filters like {fOccupied} narrow the tables. {map} shows the room plan.', ar: 'التصفيات مثل {fOccupied} تختصر الطاولات، و{map} يعرض مخطط الصالة.' },
    ],
    component: lazy(() => import('./floor.jsx')),
  },
  {
    ...base,
    id: 'pos.till-orders.table',
    icon: 'dish',
    title: { en: 'New order at a table', ar: 'طلب جديد على طاولة' },
    subtitle: { en: 'Seat the guests, tap the dishes, send to the kitchen', ar: 'أجلس الضيوف، اختر الأطباق، وأرسلها إلى المطبخ' },
    about: {
      en: 'Start an order for guests at a free table and send it to the kitchen.',
      ar: 'ابدأ طلباً لضيوف على طاولة متاحة وأرسله إلى المطبخ.',
    },
    labels: { newOrder: L.newOrder, seatTable: L.seatTable, reviewOrderBtn: L.reviewOrderBtn, send: { en: 'Send 4 to kitchen', ar: 'Send 4 to kitchen' } },
    steps: [
      { frames: 90, en: 'Tap a free table to start an order for the guests sitting there.', ar: 'اضغط على طاولة متاحة لتبدأ طلباً للضيوف الجالسين عليها.' },
      { frames: 90, en: 'Tap {newOrder}, then tap how many guests are seated.', ar: 'اضغط {newOrder}، ثم اختر عدد الضيوف الجالسين.' },
      { frames: 80, en: 'Tap {seatTable}. The menu opens for this table.', ar: 'اضغط {seatTable}. تُفتح القائمة لهذه الطاولة.' },
      { frames: 100, en: 'Tap a dish to add it to the ticket. Tap it again for one more.', ar: 'اضغط على طبق لإضافته إلى الطلب. اضغط مرة أخرى لإضافة واحد آخر.' },
      { frames: 80, en: 'Tap {reviewOrderBtn} to check the ticket before it goes.', ar: 'اضغط {reviewOrderBtn} لتراجع الطلب قبل إرساله.' },
      { frames: 100, en: 'Tap {send}. The kitchen gets the ticket and the table turns busy.', ar: 'اضغط {send}. يصل الطلب إلى المطبخ وتصبح الطاولة مشغولة.' },
    ],
    component: lazy(() => import('./table.jsx')),
  },
  {
    ...base,
    id: 'pos.till-orders.takeaway',
    icon: 'bag',
    title: { en: 'Takeaway and walk-in', ar: 'السفري والزبون المباشر' },
    subtitle: { en: 'Orders without a table, with an automatic pickup number', ar: 'طلبات بدون طاولة برقم استلام تلقائي' },
    about: {
      en: 'Start a takeaway or walk-in ticket. It waits in the row at the top until it is paid.',
      ar: 'ابدأ طلب سفري أو زبون مباشر. ينتظر في الصف العلوي حتى يُدفع.',
    },
    labels: { addTakeaway: L.addTakeaway, createAdd: L.createAdd, addWalkin: L.addWalkin },
    steps: [
      { frames: 90, en: 'Takeaway and walk-in orders have no table. Start them from this row.', ar: 'طلبات السفري والزبون المباشر بدون طاولة. ابدأها من هذا الصف.' },
      { frames: 80, en: 'Tap {addTakeaway}. The pickup number is given by itself.', ar: 'اضغط {addTakeaway}. يُعطى رقم الاستلام تلقائياً.' },
      { frames: 90, en: 'Name and phone are optional. Type them if you like.', ar: 'الاسم ورقم الجوال اختياريان. اكتبهما إن أردت.' },
      { frames: 80, en: 'Tap {createAdd}. The menu opens for this ticket.', ar: 'اضغط {createAdd}. تُفتح القائمة لهذا الطلب.' },
      { frames: 100, en: 'Tap the dishes, then review and send them, just like a table order.', ar: 'اختر الأطباق، ثم راجعها وأرسلها، تماماً مثل طلب الطاولة.' },
      { frames: 90, en: 'The ticket waits in this row until the guest pays and collects it.', ar: 'ينتظر الطلب في هذا الصف حتى يدفع الضيف ويستلمه.' },
      { frames: 90, en: 'For a guest eating in without a table, tap {addWalkin} and do the same.', ar: 'لضيف يأكل في المطعم بدون طاولة، اضغط {addWalkin} واتبع الخطوات نفسها.' },
    ],
    component: lazy(() => import('./takeaway.jsx')),
  },
  {
    ...base,
    id: 'pos.till-orders.curbside-delivery',
    icon: 'car',
    title: { en: 'Curbside and delivery', ar: 'الاستلام من السيارة والتوصيل' },
    subtitle: { en: 'Orders for a car outside or for an address', ar: 'طلبات لسيارة في الخارج أو لعنوان' },
    about: {
      en: 'Curbside needs the car’s plate number; delivery needs the address. Then add dishes as usual.',
      ar: 'الاستلام من السيارة يحتاج رقم اللوحة، والتوصيل يحتاج العنوان. ثم أضف الأطباق كالمعتاد.',
    },
    labels: { addCurbside: L.addCurbside, createAdd: L.createAdd, addDelivery: L.addDelivery },
    steps: [
      { frames: 100, en: 'Curbside is for guests waiting in their car. Delivery goes to an address.', ar: 'الاستلام من السيارة لضيوف ينتظرون في سياراتهم، والتوصيل يذهب إلى عنوان.' },
      { frames: 90, en: 'Tap {addCurbside} and type the plate number. It is required.', ar: 'اضغط {addCurbside} واكتب رقم اللوحة، فهو مطلوب.' },
      { frames: 100, en: 'Add the car type and colour to spot it, then tap {createAdd}.', ar: 'أضف نوع السيارة ولونها ليسهل تمييزها، ثم اضغط {createAdd}.' },
      { frames: 80, en: 'Tap the dishes and send them to the kitchen as usual.', ar: 'اختر الأطباق وأرسلها إلى المطبخ كالمعتاد.' },
      { frames: 110, en: 'For a delivery, tap {addDelivery} and type the address. It is required.', ar: 'للتوصيل، اضغط {addDelivery} واكتب العنوان، فهو مطلوب.' },
      { frames: 90, en: 'Tap {createAdd}, then add the dishes the same way.', ar: 'اضغط {createAdd}، ثم أضف الأطباق بالطريقة نفسها.' },
    ],
    component: lazy(() => import('./curbside-delivery.jsx')),
  },
  {
    ...base,
    id: 'pos.till-orders.options',
    icon: 'recipe',
    title: { en: 'Options on a dish', ar: 'خيارات الطبق' },
    subtitle: { en: 'Choices, a note for the kitchen, and holding a course', ar: 'الخيارات، وملاحظة للمطبخ، وتأجيل مرحلة' },
    about: {
      en: 'Some dishes ask for a choice before they are added. You can also add a kitchen note or hold a dish.',
      ar: 'بعض الأطباق تطلب اختياراً قبل إضافتها. ويمكنك أيضاً كتابة ملاحظة للمطبخ أو تأجيل طبق.',
    },
    labels: { required: L.required, optAdd: L.optAdd, hold: L.hold },
    steps: [
      { frames: 80, en: 'Some dishes come with choices, like the type of rice.', ar: 'بعض الأطباق تأتي مع خيارات، مثل نوع الأرز.' },
      { frames: 80, en: 'Tap the dish. Its choices open in a sheet.', ar: 'اضغط على الطبق. تظهر خياراته في نافذة.' },
      { frames: 100, en: '{required} means one must be picked. Tap a choice; extras show their price.', ar: '{required} تعني أنه يجب اختيار واحد. اضغط خياراً؛ الإضافات تُظهر سعرها.' },
      { frames: 90, en: 'Use − and + for more than one, then tap {optAdd}.', ar: 'استخدم − و+ لأكثر من واحد، ثم اضغط {optAdd}.' },
      { frames: 100, en: 'Type a note for the kitchen under the dish, like no onions.', ar: 'اكتب ملاحظة للمطبخ تحت الطبق، مثل بدون بصل.' },
      { frames: 90, en: 'Tap {hold} to keep this course back. Tap it again to release it.', ar: 'اضغط {hold} لتأجيل هذه المرحلة، واضغطه مرة أخرى لإرسالها.' },
    ],
    component: lazy(() => import('./options.jsx')),
  },
  {
    ...base,
    id: 'pos.till-orders.void',
    icon: 'close',
    title: { en: 'Void a dish', ar: 'إلغاء طبق' },
    subtitle: { en: 'Take a sent dish off the bill, with a reason', ar: 'أزل طبقاً مُرسلاً من الفاتورة مع ذكر السبب' },
    about: {
      en: 'Void removes a dish that was already sent. It needs a reason and, for staff, a manager’s passcode.',
      ar: 'الإلغاء يزيل طبقاً أُرسل بالفعل. يحتاج سبباً، ورمز المدير إن كان الموظف ليس مديراً.',
    },
    labels: { void: L.void, voidItem: L.voidItem },
    steps: [
      { frames: 90, en: 'Void takes a dish off a bill after it was sent, for example if it came back.', ar: 'الإلغاء يزيل طبقاً من الفاتورة بعد إرساله، مثلاً إذا أُعيد.' },
      { frames: 80, en: 'Tap {void} on the dish’s line.', ar: 'اضغط {void} في سطر الطبق.' },
      { frames: 100, en: 'Type the reason. It shows later in the Void report.', ar: 'اكتب السبب. سيظهر لاحقاً في تقرير الإلغاءات.' },
      { frames: 100, en: 'A manager types their passcode to approve. Managers themselves skip this.', ar: 'يكتب المدير رمزه للموافقة. أما المديرون أنفسهم فلا يحتاجون ذلك.' },
      { frames: 100, en: 'Tap {voidItem}. The dish comes off and the bill total goes down.', ar: 'اضغط {voidItem}. يُزال الطبق وينقص إجمالي الفاتورة.' },
    ],
    component: lazy(() => import('./void.jsx')),
  },
];
