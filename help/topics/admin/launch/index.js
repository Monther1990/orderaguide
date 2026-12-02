import { lazy } from 'react';
import { L } from './labels.js';

const ROLES = ['restaurant_owner', 'branch_manager'];
const base = { app: 'admin', area: 'launch', route: '/launch', roles: ROLES };

export const area = {
  id: 'launch',
  title: { en: 'Open app', ar: 'فتح التطبيقات' },
  description: {
    en: 'Open app is the door from the admin to your working screens: the till, the kitchen screen, the waiter app and the special room.',
    ar: 'صفحة فتح التطبيقات هي الباب من الإدارة إلى شاشات العمل: الكاشير، وشاشة المطبخ، وتطبيق النادل، والغرفة الخاصة.',
  },
};

export const topics = [
  {
    ...base,
    id: 'admin.launch.open-app',
    icon: 'launch',
    title: { en: 'Open the POS, kitchen or waiter app', ar: 'فتح الكاشير أو المطبخ أو تطبيق النادل' },
    subtitle: { en: 'Jump from the admin into a working screen in one tap', ar: 'انتقل من الإدارة إلى شاشة عمل بضغطة واحدة' },
    about: {
      en: 'Each card opens one of your restaurant’s working apps in a new tab, and you stay signed in to the admin.',
      ar: 'كل بطاقة تفتح أحد تطبيقات العمل في مطعمك في تبويب جديد، وتبقى مسجّل الدخول في الإدارة.',
    },
    labels: { pos: L.pos, kds: L.kds, waiter: L.waiter, special: L.special },
    steps: [
      { frames: 80, en: 'This page opens the working screens of your restaurant.', ar: 'هذه الصفحة تفتح شاشات العمل في مطعمك.' },
      { frames: 80, en: 'Each app opens in a new tab, so you stay signed in here.', ar: 'كل تطبيق يُفتح في تبويب جديد، فتبقى مسجّل الدخول هنا.' },
      { frames: 90, en: 'Tap {pos} for the till: floor map, orders and payments.', ar: 'اضغط {pos} لفتح الكاشير: مخطط الصالة والطلبات والمدفوعات.' },
      { frames: 80, en: 'Tap {kds} for the live tickets your cooks follow.', ar: 'اضغط {kds} لتذاكر الطلبات المباشرة التي يتابعها الطباخون.' },
      { frames: 80, en: 'Tap {waiter} for tables, guest calls and ready-order delivery.', ar: 'اضغط {waiter} للطاولات ونداءات الضيوف وتسليم الطلبات الجاهزة.' },
      { frames: 80, en: 'Tap {special} for the charcoal, hookah and prep station.', ar: 'اضغط {special} لمحطة الفحم والشيشة والتحضير.' },
    ],
    component: lazy(() => import('./open-app.jsx')),
  },
  {
    ...base,
    id: 'admin.launch.sidebar',
    icon: 'launch',
    title: { en: 'Find “Open app” in the menu', ar: 'أين تجد «فتح التطبيقات» في القائمة' },
    subtitle: { en: 'Where to find the app launcher', ar: 'مكان صفحة فتح التطبيقات' },
    about: {
      en: 'Open app sits at the very bottom of the admin menu. Use it whenever you need the till or the kitchen screen.',
      ar: 'فتح التطبيقات في آخر قائمة الإدارة. استخدمه كلما احتجت الكاشير أو شاشة المطبخ.',
    },
    labels: { openApp: L.navLaunch },
    steps: [
      { frames: 90, en: '{openApp} sits at the very bottom of the admin menu.', ar: '{openApp} موجود في آخر قائمة الإدارة.' },
      { frames: 70, en: 'Tap {openApp} to see every working screen you can open.', ar: 'اضغط {openApp} لترى كل شاشات العمل التي يمكنك فتحها.' },
      { frames: 70, en: 'Pick the app you need on this device.', ar: 'اختر التطبيق الذي تحتاجه على هذا الجهاز.' },
      { frames: 80, en: 'Staff see the same cards when they sign in, to choose where they work.', ar: 'يرى الموظفون البطاقات نفسها عند الدخول، ليختاروا مكان عملهم.' },
    ],
    component: lazy(() => import('./sidebar.jsx')),
  },
];
