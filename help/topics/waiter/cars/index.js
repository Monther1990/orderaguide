import { lazy } from 'react';
import { L } from './labels.js';

const ROLES = ['restaurant_owner', 'branch_manager', 'employee'];
const base = { app: 'waiter', area: 'cars', route: '/waiter/', roles: ROLES, device: 'phone' };

export const area = {
  id: 'cars',
  title: { en: 'Curbside', ar: 'السيارات' },
  description: {
    en: 'Curbside is for guests who stay in their car. Take the order with the car’s plate, then hand it over when the kitchen is done.',
    ar: 'السيارات للضيوف الذين يبقون في سياراتهم. خذ الطلب مع رقم اللوحة، ثم سلّمه عندما ينتهي المطبخ.',
  },
};

export const topics = [
  {
    ...base,
    id: 'waiter.cars.new-car',
    icon: 'car',
    title: { en: 'New curbside car', ar: 'سيارة جديدة للاستلام' },
    subtitle: { en: 'Take an order for a guest waiting in their car', ar: 'خذ طلب ضيف ينتظر في سيارته' },
    about: {
      en: 'Order for a guest in the car park: the dishes first, then the car’s plate so the team can find it.',
      ar: 'اطلب لضيف في موقف السيارات: الأطباق أولاً، ثم رقم لوحة السيارة ليجدها الفريق.',
    },
    labels: { curbside: L.tabCurbside, newCurb: L.curbNewOrder, reviewOrder: L.reviewOrder, carStep: L.carStep, plate: L.curbPlate, payLater: L.payLater, collect: L.collect },
    steps: [
      { frames: 90, en: '{curbside} is for guests who order from their car outside.', ar: '{curbside} للضيوف الذين يطلبون من سياراتهم في الخارج.' },
      { frames: 110, en: 'Tap {newCurb}, then tap the dishes the guest wants.', ar: 'اضغط {newCurb}، ثم اضغط الأطباق التي يريدها الضيف.' },
      { frames: 100, en: 'Tap {reviewOrder}, then {carStep} to say which car it is.', ar: 'اضغط {reviewOrder}، ثم {carStep} لتحديد السيارة.' },
      { frames: 110, en: 'Type the {plate}, like 12345 AB, and tap a chip for the car make.', ar: 'اكتب {plate}، مثل 12345 AB، واضغط على نوع السيارة.' },
      { frames: 95, en: 'A mobile number is optional. With it, the guest joins your loyalty programme.', ar: 'رقم الهاتف اختياري. معه، ينضم الضيف إلى برنامج الولاء.' },
      { frames: 100, en: 'Tap {payLater} to send it to the kitchen, or {collect} to take payment now.', ar: 'اضغط {payLater} لإرساله إلى المطبخ، أو {collect} لأخذ الدفع الآن.' },
      { frames: 90, en: 'The car now waits in the list with its plate and pickup number.', ar: 'تنتظر السيارة الآن في القائمة برقم لوحتها ورقم الاستلام.' },
    ],
    component: lazy(() => import('./new-car.jsx')),
  },
  {
    ...base,
    id: 'waiter.cars.deliver',
    icon: 'car',
    title: { en: 'Delivering to a car', ar: 'التسليم إلى السيارة' },
    subtitle: { en: 'Collect, then hand the order over when it is ready', ar: 'حصّل المبلغ، ثم سلّم الطلب عندما يجهز' },
    about: {
      en: 'When a curbside order is ready, take the payment and mark it delivered as you hand it over.',
      ar: 'عندما يجهز طلب السيارة، خذ الدفع وسجّل التسليم عند إعطائه للضيف.',
    },
    labels: { payFirst: L.payFirst, collect: L.collect, card: L.card, deliveredToCar: L.deliveredToCar, noCars: L.curbNoCars },
    steps: [
      { frames: 90, en: 'When the kitchen finishes a car’s order, its card turns green and pulses.', ar: 'عندما ينهي المطبخ طلب سيارة، تصبح بطاقتها خضراء وتنبض.' },
      { frames: 80, en: 'Tap the car card to open its order.', ar: 'اضغط بطاقة السيارة لفتح طلبها.' },
      { frames: 95, en: 'Not paid yet? The sheet says {payFirst}.', ar: 'لم يُدفع بعد؟ تظهر عبارة {payFirst}.' },
      { frames: 115, en: 'Tap {collect}, choose {card} or cash, and collect the money.', ar: 'اضغط {collect}، اختر {card} أو نقداً، وحصّل المبلغ.' },
      { frames: 95, en: 'Now tap {deliveredToCar} as you hand the bag to the guest.', ar: 'الآن اضغط {deliveredToCar} وأنت تسلّم الكيس للضيف.' },
      { frames: 90, en: 'The car leaves the list. {noCars} means everyone is served.', ar: 'تختفي السيارة من القائمة. {noCars} تعني أن الجميع استلموا طلباتهم.' },
    ],
    component: lazy(() => import('./deliver.jsx')),
  },
];
