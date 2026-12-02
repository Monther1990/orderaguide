import { lazy } from 'react';
import { L } from '../guest-ordering/labels.js';

const base = { app: 'qr', area: 'guest-service', route: '/menu', device: 'phone' };

export const area = {
  id: 'guest-service',
  title: { en: 'Help at the table', ar: 'الخدمة على الطاولة' },
  description: {
    en: 'Two round buttons stay in the corner of the menu: the black bell calls a waiter and the white receipt asks for the bill. Guests can also switch language and rate their visit.',
    ar: 'زرّان دائريان يبقيان في زاوية القائمة: الجرس الأسود يستدعي النادل، والإيصال الأبيض يطلب الحساب. ويمكن للضيف أيضاً تغيير اللغة وتقييم زيارته.',
  },
};

export const topics = [
  {
    ...base,
    id: 'qr.guest-service.call-waiter',
    icon: 'team',
    title: { en: 'Calling the waiter', ar: 'نداء النادل' },
    subtitle: { en: 'Ring for service, with an optional note', ar: 'اطلب الخدمة مع ملاحظة اختيارية' },
    about: {
      en: 'The bell button calls a member of staff to your table, with a short note if you like.',
      ar: 'زر الجرس يستدعي أحد الموظفين إلى طاولتك، مع ملاحظة قصيرة إن أردت.',
    },
    labels: { callWaiter: L.callWaiter, ring: L.ringBell },
    steps: [
      { frames: 90, en: 'Need something? The black bell button calls a waiter to your table.', ar: 'تحتاج شيئاً؟ زر الجرس الأسود يستدعي النادل إلى طاولتك.' },
      { frames: 85, en: 'Tap the bell to open {callWaiter}.', ar: 'اضغط الجرس لتفتح {callWaiter}.' },
      { frames: 100, en: 'If you like, write what you need, like water or extra napkins.', ar: 'إن أردت، اكتب ما تحتاجه، مثل الماء أو مناديل إضافية.' },
      { frames: 90, en: 'Tap {ring}. The staff are told at once.', ar: 'اضغط {ring}. يصل التنبيه إلى الفريق فوراً.' },
      { frames: 100, en: 'The bell shows a tick. You can ring again after one minute.', ar: 'تظهر علامة صح على الجرس. يمكنك النداء مجدداً بعد دقيقة.' },
    ],
    component: lazy(() => import('./call-waiter.jsx')),
  },
  {
    ...base,
    id: 'qr.guest-service.request-bill',
    icon: 'receipt',
    title: { en: 'Asking for the bill', ar: 'طلب الحساب' },
    subtitle: { en: 'Let the staff know you are ready to pay', ar: 'أخبر الفريق أنك جاهز للدفع' },
    about: {
      en: 'The receipt button above the bell asks the staff to bring your bill to the table.',
      ar: 'زر الإيصال فوق الجرس يطلب من الفريق إحضار حسابك إلى الطاولة.',
    },
    labels: { confirmBill: L.confirmBill, staffNotified: L.staffNotified },
    steps: [
      { frames: 90, en: 'Ready to go? The white button above the bell asks for your bill.', ar: 'جاهز للمغادرة؟ الزر الأبيض فوق الجرس يطلب حسابك.' },
      { frames: 85, en: 'Tap it. A small window asks if you want your bill.', ar: 'اضغطه. تسألك نافذة صغيرة إن كنت تريد الحساب.' },
      { frames: 95, en: 'Tap {confirmBill}. A member of staff brings it to your table.', ar: 'اضغط {confirmBill}. يحضره أحد الموظفين إلى طاولتك.' },
      { frames: 100, en: 'You see {staffNotified}, and the button shows a tick for a minute.', ar: 'تظهر لك {staffNotified}، ويعرض الزر علامة صح لمدة دقيقة.' },
    ],
    component: lazy(() => import('./request-bill.jsx')),
  },
  {
    ...base,
    id: 'qr.guest-service.feedback',
    icon: 'star',
    title: { en: 'Rating your visit', ar: 'تقييم زيارتك' },
    subtitle: { en: 'Stars for the food and the service', ar: 'نجوم للطعام وللخدمة' },
    about: {
      en: 'After paying, guests can rate the visit, the food and the service, and leave a few words.',
      ar: 'بعد الدفع يستطيع الضيف تقييم الزيارة والطعام والخدمة وترك كلمات قليلة.',
    },
    labels: { shareFeedback: L.shareFeedback, food: L.foodRating, service: L.serviceRating, send: L.submitFeedback },
    steps: [
      { frames: 90, en: 'After paying, tap {shareFeedback} to tell the restaurant how it went.', ar: 'بعد الدفع، اضغط {shareFeedback} لتخبر المطعم كيف كانت زيارتك.' },
      { frames: 85, en: 'Tap the stars: one is poor, five is excellent.', ar: 'اضغط النجوم: واحدة تعني سيئ، وخمس تعني ممتاز.' },
      { frames: 95, en: 'You can also rate {food} and {service} on their own.', ar: 'يمكنك أيضاً تقييم {food} و{service} كلّاً على حدة.' },
      { frames: 100, en: 'Add a few words if you wish, then tap {send}.', ar: 'أضف كلمات قليلة إن شئت، ثم اضغط {send}.' },
      { frames: 85, en: 'Your words go straight to the restaurant. Thank you!', ar: 'تصل كلماتك مباشرة إلى المطعم. شكراً لك!' },
    ],
    component: lazy(() => import('./feedback.jsx')),
  },
  {
    ...base,
    id: 'qr.guest-service.language',
    icon: 'chat',
    title: { en: 'Arabic or English', ar: 'العربية أو الإنجليزية' },
    subtitle: { en: 'Switch the whole menu to your language', ar: 'غيّر لغة القائمة كلها' },
    about: {
      en: 'The menu works in English and Arabic. One button at the top switches everything.',
      ar: 'القائمة تعمل بالعربية والإنجليزية. زر واحد في الأعلى يغيّر كل شيء.',
    },
    labels: { lang: L.langBtn },
    steps: [
      { frames: 85, en: 'The menu works in English and in Arabic.', ar: 'القائمة تعمل بالإنجليزية وبالعربية.' },
      { frames: 85, en: 'Tap {lang} at the top of the menu.', ar: 'اضغط {lang} أعلى القائمة.' },
      { frames: 95, en: 'Every word switches, dish names and descriptions too.', ar: 'تتغيّر كل الكلمات، حتى أسماء الأطباق وأوصافها.' },
      { frames: 85, en: 'Tap the same button again to switch back at any time.', ar: 'اضغط الزر نفسه مرة أخرى للعودة في أي وقت.' },
    ],
    component: lazy(() => import('./language.jsx')),
  },
];
