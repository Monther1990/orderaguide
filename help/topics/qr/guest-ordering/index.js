import { lazy } from 'react';
import { L } from './labels.js';

// Guest QR menu: anyone at the table may use it, so no roles. Always shown on the iPhone frame.
const base = { app: 'qr', area: 'guest-ordering', route: '/menu', device: 'phone' };

export const area = {
  id: 'guest-ordering',
  title: { en: 'Ordering from the table', ar: 'الطلب من الطاولة' },
  description: {
    en: 'Guests scan the QR code on their table to open the menu on their own phone. They choose dishes, send the order straight to the kitchen and follow it, with no app and no sign-in.',
    ar: 'يمسح الضيف رمز QR على طاولته فتفتح القائمة على هاتفه. يختار الأطباق ويرسل الطلب مباشرة إلى المطبخ ويتابعه، دون تطبيق ودون تسجيل دخول.',
  },
};

export const topics = [
  {
    ...base,
    id: 'qr.guest-ordering.browse',
    icon: 'qr',
    title: { en: 'Browsing the menu', ar: 'تصفّح القائمة' },
    subtitle: { en: 'Sections, featured dishes and search', ar: 'الأقسام والأطباق المختارة والبحث' },
    about: {
      en: 'Scanning the table’s QR code opens the menu. Find a dish by section, among the featured picks or by search.',
      ar: 'مسح رمز QR على الطاولة يفتح القائمة. ابحث عن الطبق في الأقسام أو في المختارات أو بالبحث.',
    },
    labels: { viewFull: L.viewFullMenu, featured: L.featured, search: L.searchMenu },
    steps: [
      { frames: 100, en: 'Scan the QR code on your table. The menu opens, already linked to your table.', ar: 'امسح رمز QR على طاولتك. تفتح القائمة مرتبطة بطاولتك مباشرة.' },
      { frames: 90, en: 'Tap a section to start there, or {viewFull} to see every dish.', ar: 'اضغط قسماً لتبدأ منه، أو {viewFull} لترى كل الأطباق.' },
      { frames: 90, en: 'Dishes marked {featured} are the kitchen’s picks, with photo and price.', ar: 'الأطباق الموسومة {featured} هي اختيارات المطبخ، مع الصورة والسعر.' },
      { frames: 100, en: 'Looking for something? Type it in {search}.', ar: 'تبحث عن شيء؟ اكتبه في {search}.' },
      { frames: 100, en: 'Or tap a section name at the top to jump straight to its dishes.', ar: 'أو اضغط اسم قسم في الأعلى لتنتقل إلى أطباقه مباشرة.' },
      { frames: 90, en: 'Tap any dish to see its photo, details and choices.', ar: 'اضغط أي طبق لترى صورته وتفاصيله وخياراته.' },
    ],
    component: lazy(() => import('./browse.jsx')),
  },
  {
    ...base,
    id: 'qr.guest-ordering.dish',
    icon: 'dish',
    title: { en: 'Choosing a dish', ar: 'اختيار طبق' },
    subtitle: { en: 'Choices, allergens and how many', ar: 'الخيارات والحساسية والكمية' },
    about: {
      en: 'Each dish opens with its photo, price, calories, allergens and the choices you can make.',
      ar: 'كل طبق يفتح بصورته وسعره وسعراته ومسبّبات الحساسية والخيارات المتاحة لك.',
    },
    labels: { nuts: L.nuts, required: L.required, quantity: L.quantity, addToOrder: L.addToOrder },
    steps: [
      { frames: 90, en: 'A dish opens with its photo, a short description and the price.', ar: 'يفتح الطبق بصورته ووصف قصير وسعره.' },
      { frames: 95, en: 'Check the allergen tag, like {nuts}, and the calories before you choose.', ar: 'تحقّق من وسم الحساسية مثل {nuts} ومن السعرات قبل أن تختار.' },
      { frames: 100, en: 'Choices marked {required} must be picked before the dish can be added.', ar: 'الخيارات الموسومة {required} يجب اختيارها قبل إضافة الطبق.' },
      { frames: 90, en: 'Tap your choice. Any extra cost shows beside it and joins the price.', ar: 'اضغط اختيارك. أي تكلفة إضافية تظهر بجانبه وتُضاف إلى السعر.' },
      { frames: 85, en: 'Set how many you want next to {quantity}.', ar: 'حدّد العدد الذي تريده بجانب {quantity}.' },
      { frames: 100, en: 'Tap {addToOrder}. The dish waits in your order at the bottom.', ar: 'اضغط {addToOrder}. ينتظرك الطبق في طلبك أسفل الشاشة.' },
    ],
    component: lazy(() => import('./dish.jsx')),
  },
  {
    ...base,
    id: 'qr.guest-ordering.place-order',
    icon: 'bag',
    title: { en: 'Sending your order', ar: 'إرسال طلبك' },
    subtitle: { en: 'Check it, add a note for the kitchen, send it', ar: 'راجعه وأضف ملاحظة للمطبخ ثم أرسله' },
    about: {
      en: 'Your order collects everything you added. Check it, add a note or a tip, then send it to the kitchen.',
      ar: 'طلبك يجمع كل ما أضفته. راجعه وأضف ملاحظة أو إكرامية، ثم أرسله إلى المطبخ.',
    },
    labels: { yourOrder: L.yourOrder, notes: L.orderNotes, placeOrder: L.placeOrder, confirm: L.confirmPlace },
    steps: [
      { frames: 90, en: 'Everything you add waits in {yourOrder} at the bottom of the menu.', ar: 'كل ما تضيفه ينتظرك في {yourOrder} أسفل القائمة.' },
      { frames: 85, en: 'Tap it to open your order. Change amounts with minus and plus.', ar: 'اضغطه لتفتح طلبك. غيّر الكميات بزرّي الناقص والزائد.' },
      { frames: 100, en: 'Write allergies or wishes for the cooks in {notes}.', ar: 'اكتب الحساسية أو رغباتك للطهاة في {notes}.' },
      { frames: 100, en: 'Add a tip if you like, and check the total.', ar: 'أضف إكرامية إن أحببت، وتحقّق من الإجمالي.' },
      { frames: 95, en: 'Tap {placeOrder}. You get one last look before it goes to the kitchen.', ar: 'اضغط {placeOrder}. تظهر لك نظرة أخيرة قبل أن يذهب إلى المطبخ.' },
      { frames: 110, en: 'Tap {confirm}. The order is sent and can’t be cancelled from your phone.', ar: 'اضغط {confirm}. يُرسل الطلب ولا يمكن إلغاؤه من هاتفك.' },
      { frames: 90, en: 'Your order page opens and shows what the kitchen is doing.', ar: 'تفتح صفحة طلبك وتعرض ما يفعله المطبخ الآن.' },
    ],
    component: lazy(() => import('./place-order.jsx')),
  },
  {
    ...base,
    id: 'qr.guest-ordering.order-status',
    icon: 'clock',
    title: { en: 'Following your order', ar: 'متابعة طلبك' },
    subtitle: { en: 'See when it is confirmed, cooking and ready', ar: 'اعرف متى يُؤكَّد ويُحضَّر ويجهز' },
    about: {
      en: 'After sending, your order page follows the kitchen by itself and lists what you ordered.',
      ar: 'بعد الإرسال، تتابع صفحة طلبك المطبخ تلقائياً وتعرض ما طلبته.',
    },
    labels: { placed: L.placed, confirmed: L.confirmed, preparing: L.preparing, ready: L.ready, orderMore: L.orderMore },
    steps: [
      { frames: 90, en: 'This page shows your order number and your table.', ar: 'هذه الصفحة تعرض رقم طلبك وطاولتك.' },
      { frames: 110, en: 'The dots light up as it moves: {placed}, {confirmed}, {preparing}, {ready}.', ar: 'تضيء النقاط مع تقدّمه: {placed}، {confirmed}، {preparing}، {ready}.' },
      { frames: 90, en: 'While it cooks, you see about how many minutes are left.', ar: 'أثناء التحضير ترى كم دقيقة تبقّت تقريباً.' },
      { frames: 90, en: 'Below, check your dishes and the total of the bill.', ar: 'في الأسفل راجع أطباقك وإجمالي الحساب.' },
      { frames: 90, en: 'Want more? Tap {orderMore} and add dishes the same way.', ar: 'تريد المزيد؟ اضغط {orderMore} وأضف الأطباق بالطريقة نفسها.' },
    ],
    component: lazy(() => import('./order-status.jsx')),
  },
];
