import { lazy } from 'react';
import { L } from './labels.js';

const ROLES = ['restaurant_owner', 'branch_manager', 'employee'];
const base = { app: 'waiter', area: 'guest-calls', route: '/waiter/', roles: ROLES, device: 'phone' };

export const area = {
  id: 'guest-calls',
  title: { en: 'Calls', ar: 'النداءات' },
  description: {
    en: 'Guests can call a waiter or ask for the bill from the menu on their phone. Each call lands here until someone answers it.',
    ar: 'يستطيع الضيوف نداء النادل أو طلب الفاتورة من القائمة على هواتفهم. يظهر كل نداء هنا حتى يُجاب عليه.',
  },
};

export const topics = [
  {
    ...base,
    id: 'waiter.guest-calls.calls',
    icon: 'chat',
    title: { en: 'Calls & bill requests', ar: 'النداءات وطلبات الفاتورة' },
    subtitle: { en: 'Answer guests who call you or ask for the bill', ar: 'استجب للضيوف الذين ينادونك أو يطلبون الفاتورة' },
    about: {
      en: 'The Calls tab collects every call and bill request, so you can tell the guest you are coming.',
      ar: 'تبويب النداءات يجمع كل نداء وطلب فاتورة، لتُعلم الضيف أنك قادم.',
    },
    labels: { calling: { en: 'calling', ar: 'تنادي' }, bill: { en: 'bill', ar: 'فاتورة' }, calls: L.tabCalls, onMyWay: L.onMyWay, resolve: L.resolveCall },
    steps: [
      { frames: 95, en: 'When guests call you or ask for the bill from their phone, you get an alert.', ar: 'عندما يناديك الضيوف أو يطلبون الفاتورة من هواتفهم، يصلك تنبيه.' },
      { frames: 100, en: 'On the floor, the table shows {calling}. A bill request shows {bill}.', ar: 'في الصالة، تظهر على الطاولة {calling}. وطلب الفاتورة يظهر {bill}.' },
      { frames: 80, en: 'Tap {calls} to see every call and how long ago it came.', ar: 'اضغط {calls} لترى كل النداءات ومنذ متى وصلت.' },
      { frames: 100, en: 'A red edge is a waiter call. An amber edge is a bill request.', ar: 'الحافة الحمراء نداء للنادل. والحافة البرتقالية طلب فاتورة.' },
      { frames: 90, en: 'Tap {onMyWay} so the guest knows someone is coming.', ar: 'اضغط {onMyWay} ليعرف الضيف أن أحداً قادم.' },
      { frames: 95, en: 'When it is done, tap {resolve}. The call fades and moves down.', ar: 'عند الانتهاء، اضغط {resolve}. يبهت النداء وينزل للأسفل.' },
      { frames: 95, en: 'A bill request means the guest is ready to pay: open the table and collect.', ar: 'طلب الفاتورة يعني أن الضيف جاهز للدفع: افتح الطاولة وحصّل المبلغ.' },
    ],
    component: lazy(() => import('./calls.jsx')),
  },
];
