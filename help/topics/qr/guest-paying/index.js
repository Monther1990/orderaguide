import { lazy } from 'react';
import { L } from '../guest-ordering/labels.js';

const base = { app: 'qr', area: 'guest-paying', route: '/menu', device: 'phone' };

export const area = {
  id: 'guest-paying',
  title: { en: 'Paying', ar: 'الدفع' },
  description: {
    en: 'Guests pay from their order page: online by card if the restaurant allows it, or by calling a waiter to take payment at the table. Members of the rewards club collect points too.',
    ar: 'يدفع الضيف من صفحة طلبه: إلكترونياً بالبطاقة إذا سمح المطعم بذلك، أو باستدعاء النادل لاستلام الدفع على الطاولة. وأعضاء نادي المكافآت يجمعون النقاط أيضاً.',
  },
};

export const topics = [
  {
    ...base,
    id: 'qr.guest-paying.pay-online',
    icon: 'card',
    title: { en: 'Paying online', ar: 'الدفع الإلكتروني' },
    subtitle: { en: 'Pay by card from your order page', ar: 'ادفع بالبطاقة من صفحة طلبك' },
    about: {
      en: 'Pay the bill by card from your own phone. The button shows only when the restaurant has switched it on.',
      ar: 'ادفع الحساب بالبطاقة من هاتفك. يظهر الزر فقط إذا فعّله المطعم.',
    },
    labels: { payOnline: L.payOnline, paymentConfirmed: L.paymentConfirmed, paid: L.paid, viewReceipt: L.viewReceipt },
    steps: [
      { frames: 90, en: 'You can pay from your order page, without waiting for the bill.', ar: 'يمكنك الدفع من صفحة طلبك دون انتظار الحساب.' },
      { frames: 100, en: 'Tap {payOnline}. A secure window opens where you pay by card.', ar: 'اضغط {payOnline}. تفتح نافذة آمنة تدفع فيها بالبطاقة.' },
      { frames: 90, en: 'When the payment goes through, you see {paymentConfirmed}.', ar: 'عند نجاح الدفع تظهر لك {paymentConfirmed}.' },
      { frames: 90, en: 'Your order now shows {paid}, with the amount and the time.', ar: 'يظهر في طلبك الآن {paid} مع المبلغ والوقت.' },
      { frames: 90, en: 'Tap {viewReceipt} to see your receipt and save it.', ar: 'اضغط {viewReceipt} لترى إيصالك وتحفظه.' },
    ],
    component: lazy(() => import('./pay-online.jsx')),
  },
  {
    ...base,
    id: 'qr.guest-paying.pay-waiter',
    icon: 'team',
    title: { en: 'Paying with a waiter', ar: 'الدفع عند النادل' },
    subtitle: { en: 'A member of staff comes to take payment', ar: 'يأتي أحد الموظفين لاستلام الدفع' },
    about: {
      en: 'Prefer cash or a card machine? Ask for a waiter from your order page and pay at the table.',
      ar: 'تفضّل النقد أو جهاز البطاقة؟ اطلب النادل من صفحة طلبك وادفع على الطاولة.',
    },
    labels: { payWaiter: L.payWaiter, payWaiterDone: L.payWaiterDone, orderMore: L.orderMore },
    steps: [
      { frames: 90, en: 'Rather pay with cash or card at the table? Use your order page.', ar: 'تفضّل الدفع نقداً أو بالبطاقة على الطاولة؟ استخدم صفحة طلبك.' },
      { frames: 90, en: 'Tap {payWaiter}. A member of staff is told straight away.', ar: 'اضغط {payWaiter}. يصل التنبيه إلى أحد الموظفين فوراً.' },
      { frames: 95, en: 'You see {payWaiterDone}. Pay them when they reach your table.', ar: 'تظهر لك {payWaiterDone}. ادفع له عندما يصل إلى طاولتك.' },
      { frames: 85, en: 'While you wait, you can still tap {orderMore}.', ar: 'أثناء الانتظار، ما زال بإمكانك الضغط على {orderMore}.' },
    ],
    component: lazy(() => import('./pay-waiter.jsx')),
  },
  {
    ...base,
    id: 'qr.guest-paying.rewards',
    icon: 'gift',
    title: { en: 'Earning rewards', ar: 'جمع المكافآت' },
    subtitle: { en: 'Join the rewards club from your order', ar: 'انضم إلى نادي المكافآت من طلبك' },
    about: {
      en: 'When the restaurant runs a rewards club, guests join from their order and collect points on every bill.',
      ar: 'عندما يكون لدى المطعم نادي مكافآت، ينضم الضيف من طلبه ويجمع النقاط مع كل فاتورة.',
    },
    labels: { rewards: L.rewardsName },
    steps: [
      { frames: 100, en: 'In your order, {rewards} shows how many points this order earns.', ar: 'في طلبك، يعرض {rewards} كم نقطة يكسبها هذا الطلب.' },
      { frames: 100, en: 'To join, type your email and your mobile number here.', ar: 'للانضمام، اكتب بريدك الإلكتروني ورقم جوالك هنا.' },
      { frames: 90, en: 'Send your order as usual. You join the club at the same time.', ar: 'أرسل طلبك كالمعتاد، وتنضم إلى النادي في الوقت نفسه.' },
      { frames: 100, en: 'Points are added when you pay, and a card shows what you earned.', ar: 'تُضاف النقاط عند الدفع، وتظهر بطاقة بما كسبته.' },
    ],
    component: lazy(() => import('./rewards.jsx')),
  },
];
