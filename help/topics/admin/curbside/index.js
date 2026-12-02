import { lazy } from 'react';
import { L } from './labels.js';

const ROLES = ['restaurant_owner', 'branch_manager'];
const base = { app: 'admin', area: 'curbside', route: '/curbside', roles: ROLES };

export const area = {
  id: 'curbside',
  title: { en: 'Curbside QR', ar: 'رموز QR للسيارات' },
  description: {
    en: 'Curbside codes go at your door or in the car park. A guest scans, orders and pays from the car, and staff bring the order out.',
    ar: 'رموز السيارات توضع عند الباب أو في الموقف. يمسح الضيف الرمز ويطلب ويدفع من سيارته، ثم يوصل الموظفون الطلب إليه.',
  },
};

export const topics = [
  {
    ...base,
    id: 'admin.curbside.overview',
    icon: 'car',
    title: { en: 'How curbside ordering works', ar: 'كيف يعمل الطلب من السيارة' },
    subtitle: { en: 'Guests order to their car from a QR at your door', ar: 'يطلب الضيف إلى سيارته من رمز عند بابك' },
    about: {
      en: 'Curbside QR lets guests order and pay from their car. You make the codes here and see if each one is taking orders.',
      ar: 'رموز السيارات تتيح للضيف الطلب والدفع من سيارته. هنا تنشئ الرموز وترى هل كل رمز يستقبل الطلبات.',
    },
    labels: { live: L.live },
    steps: [
      { frames: 90, en: 'Curbside QR lets guests order and pay from their car.', ar: 'رموز السيارات تتيح للضيف أن يطلب ويدفع وهو في سيارته.' },
      { frames: 80, en: 'A guest scans your code at the door or in the car park.', ar: 'يمسح الضيف رمزك عند الباب أو في موقف السيارات.' },
      { frames: 80, en: 'They order on their phone and add their name and car.', ar: 'يطلب من جواله ويكتب اسمه وبيانات سيارته.' },
      { frames: 90, en: 'Once it is paid, the order reaches the kitchen and you bring it out.', ar: 'بعد الدفع يصل الطلب إلى المطبخ، ثم توصلونه إلى السيارة.' },
      { frames: 80, en: 'Each code shows {live} while it accepts orders.', ar: 'كل رمز يُظهر {live} ما دام يقبل الطلبات.' },
    ],
    component: lazy(() => import('./overview.jsx')),
  },
  {
    ...base,
    id: 'admin.curbside.new-code',
    icon: 'qr',
    title: { en: 'Create and print a curbside code', ar: 'إنشاء رمز سيارة وطباعته' },
    subtitle: { en: 'Make a code for each door or parking area', ar: 'أنشئ رمزاً لكل باب أو موقف' },
    about: {
      en: 'Make one code for each place guests park or wait, then print it and put it up there.',
      ar: 'أنشئ رمزاً لكل مكان يقف فيه الضيوف أو ينتظرون، ثم اطبعه وعلّقه هناك.',
    },
    labels: { newCode: L.newCode, createShowQr: L.createShowQr, print: L.print, downloadPng: L.downloadPng, close: L.close },
    steps: [
      { frames: 75, en: 'Tap {newCode} to make a new curbside QR.', ar: 'اضغط {newCode} لإنشاء رمز سيارة جديد.' },
      { frames: 90, en: 'Give it a name so you know where it hangs, like Parking Lot 2.', ar: 'أعطه اسماً لتعرف أين عُلّق، مثل موقف 2.' },
      { frames: 90, en: 'Tap {createShowQr}. The code is made and its QR opens.', ar: 'اضغط {createShowQr}. يُنشأ الرمز ويظهر رمز QR الخاص به.' },
      { frames: 70, en: 'Tap {print} to print it for your door or car park.', ar: 'اضغط {print} لطباعته لبابك أو لموقف السيارات.' },
      { frames: 75, en: 'Or tap {downloadPng} to send the picture to a print shop.', ar: 'أو اضغط {downloadPng} لإرسال الصورة إلى محل طباعة.' },
      { frames: 80, en: 'Tap {close} when you are done. The new code is in your list.', ar: 'اضغط {close} عند الانتهاء. يظهر الرمز الجديد في قائمتك.' },
    ],
    component: lazy(() => import('./new-code.jsx')),
  },
  {
    ...base,
    id: 'admin.curbside.manage-code',
    icon: 'car',
    title: { en: 'Pause, rename or share a code', ar: 'إيقاف رمز أو تغيير اسمه أو مشاركته' },
    subtitle: { en: 'Keep codes tidy without reprinting', ar: 'نظّم رموزك دون إعادة الطباعة' },
    about: {
      en: 'Each code has a switch and quick buttons. Pause it, rename it or share its link — the printed QR keeps working.',
      ar: 'لكل رمز مفتاح وأزرار سريعة. أوقفه مؤقتاً أو غيّر اسمه أو شارك رابطه — ويبقى الرمز المطبوع يعمل.',
    },
    labels: { rename: L.rename, copyLink: L.copyLink, qrPrint: L.qrPrint, share: L.share },
    steps: [
      { frames: 80, en: 'Each code has quick buttons under it to look after it.', ar: 'تحت كل رمز أزرار سريعة لإدارته.' },
      { frames: 80, en: 'Turn the switch off to pause orders from this code.', ar: 'أطفئ المفتاح لإيقاف الطلبات من هذا الرمز مؤقتاً.' },
      { frames: 110, en: 'Tap {rename} to change its name. The printed QR keeps working.', ar: 'اضغط {rename} لتغيير اسمه. يبقى الرمز المطبوع يعمل.' },
      { frames: 75, en: 'Tap {copyLink} to share the ordering link in a message.', ar: 'اضغط {copyLink} لمشاركة رابط الطلب في رسالة.' },
      { frames: 100, en: 'In {qrPrint}, tap {share} to send the code from your phone.', ar: 'من {qrPrint}، اضغط {share} لإرسال الرمز من جوالك.' },
    ],
    component: lazy(() => import('./manage-code.jsx')),
  },
  {
    ...base,
    id: 'admin.curbside.hours',
    icon: 'clock',
    title: { en: 'Set ordering hours', ar: 'تحديد أوقات الطلب' },
    subtitle: { en: 'Only take curbside orders while you are open', ar: 'استقبل طلبات السيارات فقط وأنتم مفتوحون' },
    about: {
      en: 'Choose the hours when guests can order. They are your opening hours, so they count for table QR codes too.',
      ar: 'اختر الأوقات التي يستطيع فيها الضيوف الطلب. هي أوقات عمل المطعم، فتنطبق على رموز الطاولات أيضاً.',
    },
    labels: { same: L.same, perDay: L.perDay, saveHours: L.saveHours },
    steps: [
      { frames: 80, en: 'Here you choose the hours when guests can place orders.', ar: 'هنا تختار الأوقات التي يستطيع فيها الضيوف الطلب.' },
      { frames: 75, en: 'Turn this on so no orders come in while you are closed.', ar: 'فعّل هذا الخيار حتى لا تصل طلبات وأنتم مغلقون.' },
      { frames: 90, en: 'Choose {same} and set the opening and closing time.', ar: 'اختر {same} وحدّد وقت الفتح ووقت الإغلاق.' },
      { frames: 100, en: 'Or choose {perDay} to give each day its own hours.', ar: 'أو اختر {perDay} لتعطي كل يوم أوقاته الخاصة.' },
      { frames: 90, en: 'Tap {saveHours}. These hours count for table QR codes too.', ar: 'اضغط {saveHours}. هذه الأوقات تنطبق على رموز الطاولات أيضاً.' },
    ],
    component: lazy(() => import('./hours.jsx')),
  },
  {
    ...base,
    id: 'admin.curbside.count-visits',
    icon: 'chart',
    title: { en: 'See how often each code is used', ar: 'اعرف كم يُستخدم كل رمز' },
    subtitle: { en: 'Count scans and paid orders per code', ar: 'عدّ الزيارات والطلبات المدفوعة لكل رمز' },
    about: {
      en: 'Count visits shows how many people open each code and how many of them pay for an order.',
      ar: 'عدّ الزيارات يبيّن كم شخصاً يفتح كل رمز وكم منهم يدفع ثمن طلب.',
    },
    labels: { countVisits: L.countVisits },
    steps: [
      { frames: 80, en: '{countVisits} shows how many people open each code and how many order.', ar: '{countVisits} يبيّن كم شخصاً يفتح كل رمز وكم منهم يطلب.' },
      { frames: 80, en: 'Turn it on. The printed QR stays the same — nothing to reprint.', ar: 'فعّله. يبقى الرمز المطبوع كما هو — لا حاجة لإعادة الطباعة.' },
      { frames: 75, en: 'Each code then shows its visits and its paid orders.', ar: 'بعدها يُظهر كل رمز عدد زياراته وطلباته المدفوعة.' },
      { frames: 80, en: 'Compare your codes to see which spot brings the most orders.', ar: 'قارن رموزك لتعرف أي مكان يجلب أكثر الطلبات.' },
    ],
    component: lazy(() => import('./count-visits.jsx')),
  },
];
