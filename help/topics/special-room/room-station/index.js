import { lazy } from 'react';
import { L } from './labels.js';

const ROLES = ['restaurant_owner', 'branch_manager', 'employee'];
const base = { app: 'special-room', area: 'room-station', route: '/special-room/', roles: ROLES, device: 'desktop' };

export const area = {
  id: 'room-station',
  title: { en: 'Room device setup', ar: 'إعداد جهاز الغرفة' },
  description: {
    en: 'The top bar sets up the device in the room: whether requests show, print or both, which printer it uses, and the sound for new requests.',
    ar: 'الشريط العلوي يضبط الجهاز في الغرفة: هل تظهر الطلبات أو تُطبع أو الاثنين، وأي طابعة يستخدم، وصوت الطلبات الجديدة.',
  },
};

export const topics = [
  {
    ...base,
    id: 'special-room.room-station.print-modes',
    icon: 'receipt',
    title: { en: 'Screen, print or both', ar: 'الشاشة أو الطباعة أو الاثنين' },
    subtitle: { en: 'Choose how this device handles requests', ar: 'اختر كيف يتعامل هذا الجهاز مع الطلبات' },
    about: {
      en: 'Each device in the room chooses for itself how requests reach it: on the screen, on paper, or both.',
      ar: 'كل جهاز في الغرفة يختار بنفسه كيف تصله الطلبات: على الشاشة، أو على الورق، أو الاثنين.',
    },
    labels: { screen: L.modeScreen, both: L.modeBoth, printOnly: L.modePrint, printed: L.printed, printAgain: L.printAgain, done: L.done },
    steps: [
      { frames: 100, en: 'This button sets how this device handles requests. Each tap moves to the next one.', ar: 'هذا الزر يحدد كيف يتعامل هذا الجهاز مع الطلبات. كل ضغطة تنتقل إلى الخيار التالي.' },
      { frames: 85, en: '{screen}: requests show on this screen only. Nothing prints.', ar: '{screen}: تظهر الطلبات على هذه الشاشة فقط. لا يُطبع شيء.' },
      { frames: 95, en: 'Tap once for {both}: requests show here and also print on this device.', ar: 'اضغط مرة لـ{both}: تظهر الطلبات هنا وتُطبع أيضاً على هذا الجهاز.' },
      { frames: 95, en: 'Each card now has a ⎙ button. Tap it to print that ticket again.', ar: 'صار في كل بطاقة زر ⎙. اضغطه لطباعة تلك التذكرة مرة أخرى.' },
      { frames: 95, en: 'Tap again for {printOnly}: the screen becomes a simple list of tickets.', ar: 'اضغط مرة أخرى لـ{printOnly}: تصبح الشاشة قائمة بسيطة بالتذاكر.' },
      { frames: 100, en: 'Tickets print by themselves and show {printed}. Need a copy? Tap {printAgain}.', ar: 'تُطبع التذاكر تلقائياً وتظهر {printed}. تحتاج نسخة؟ اضغط {printAgain}.' },
      { frames: 85, en: 'When the job is out, tap {done} to clear it from the list.', ar: 'عندما تخرج المهمة، اضغط {done} لإزالتها من القائمة.' },
      { frames: 95, en: 'A manager sets the starting choice in Admin, under Settings, Kitchen.', ar: 'يضبط المدير الخيار الأساسي من لوحة الإدارة، في الإعدادات، المطبخ.' },
    ],
    component: lazy(() => import('./print-modes.jsx')),
  },
  {
    ...base,
    id: 'special-room.room-station.printer',
    icon: 'settings',
    title: { en: 'This device’s printer', ar: 'طابعة هذا الجهاز' },
    subtitle: { en: 'Pick the printer for room tickets and test it', ar: 'اختر طابعة تذاكر الغرفة وجرّبها' },
    about: {
      en: 'The room prints on its own printer, never the till’s or the kitchen’s. You choose it here, on the room’s own device.',
      ar: 'تطبع الغرفة على طابعتها الخاصة، وليس على طابعة الكاشير أو المطبخ. تختارها هنا، على جهاز الغرفة نفسه.',
    },
    labels: { printers: L.printers, refresh: L.prnRefresh, roomTickets: L.roomTickets, useDefault: L.prnUseDefault, testPrint: L.prnTest, testArabic: L.prnTestAr },
    steps: [
      { frames: 95, en: 'Each room device prints on its own printer. Set it up here, on the device itself.', ar: 'كل جهاز في الغرفة يطبع على طابعته. اضبطها هنا، على الجهاز نفسه.' },
      { frames: 95, en: 'Tap {printers}. It first checks that the print helper, QZ Tray, is running.', ar: 'اضغط {printers}. يتحقق أولاً من أن برنامج الطباعة QZ Tray يعمل.' },
      { frames: 95, en: 'Red dot? Open QZ Tray on this computer, then tap {refresh}.', ar: 'النقطة حمراء؟ شغّل QZ Tray على هذا الحاسوب، ثم اضغط {refresh}.' },
      { frames: 90, en: 'Green dot: QZ Tray is running and the printers it found are listed.', ar: 'النقطة خضراء: QZ Tray يعمل وتظهر الطابعات التي وجدها.' },
      { frames: 95, en: 'Under {roomTickets}, choose the printer for the room’s tickets.', ar: 'تحت {roomTickets}، اختر طابعة تذاكر الغرفة.' },
      { frames: 85, en: 'Or tap {useDefault} to use this computer’s usual printer.', ar: 'أو اضغط {useDefault} لاستخدام الطابعة المعتادة لهذا الحاسوب.' },
      { frames: 100, en: 'Tap {testPrint} to check it. {testArabic} checks Arabic prints clearly.', ar: 'اضغط {testPrint} لتجربتها. {testArabic} تتأكد أن العربية تُطبع بوضوح.' },
      { frames: 90, en: 'Tap {printers} again to close. The choice is saved on this device only.', ar: 'اضغط {printers} مرة أخرى للإغلاق. يُحفظ الاختيار على هذا الجهاز فقط.' },
    ],
    component: lazy(() => import('./printer.jsx')),
  },
  {
    ...base,
    id: 'special-room.room-station.sound',
    icon: 'sound',
    title: { en: 'Sound and connection', ar: 'الصوت والاتصال' },
    subtitle: { en: 'Hear new requests and know the screen is live', ar: 'اسمع الطلبات الجديدة واعرف أن الشاشة متصلة' },
    about: {
      en: 'The top bar counts open requests, rings for new ones, and tells you if the screen is still connected.',
      ar: 'الشريط العلوي يعدّ الطلبات المفتوحة، ويرنّ للجديدة، ويخبرك إن كانت الشاشة ما زالت متصلة.',
    },
    labels: { enableSound: L.enableSound, sound: L.sound, muted: L.muted },
    steps: [
      { frames: 90, en: 'The top bar shows how many requests are open, the sound and the connection.', ar: 'الشريط العلوي يعرض عدد الطلبات المفتوحة والصوت وحالة الاتصال.' },
      { frames: 90, en: 'If you see {enableSound}, tap it so new requests can ring.', ar: 'إذا رأيت {enableSound}، اضغطه لتتمكن الطلبات الجديدة من الرنين.' },
      { frames: 90, en: 'Each new request now plays a chime and appears on the screen.', ar: 'كل طلب جديد يصدر الآن رنيناً ويظهر على الشاشة.' },
      { frames: 100, en: 'Tap {sound} to mute it. It then reads {muted}; tap again to turn it on.', ar: 'اضغط {sound} لكتمه. يظهر بعدها {muted}؛ اضغط مرة أخرى لتشغيله.' },
      { frames: 100, en: 'The small dot is green when the screen is live, and red while it reconnects.', ar: 'النقطة الصغيرة خضراء عندما تكون الشاشة متصلة، وحمراء أثناء إعادة الاتصال.' },
      { frames: 90, en: 'Keep this screen open. It updates by itself, so there is no need to reload.', ar: 'أبقِ هذه الشاشة مفتوحة. تتحدّث تلقائياً، فلا داعي لإعادة التحميل.' },
    ],
    component: lazy(() => import('./sound.jsx')),
  },
];
