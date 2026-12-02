import { lazy } from 'react';
import { L } from './labels.js';

const ROLES = ['restaurant_owner', 'branch_manager'];
const base = { app: 'admin', area: 'tables', route: '/tables', roles: ROLES };

export const area = {
  id: 'tables',
  title: { en: 'Tables & QR', ar: 'الطاولات ورموز QR' },
  description: {
    en: 'Set up the tables in your dining room here. Each table has its own QR code: guests scan it to see the menu and order straight to that table.',
    ar: 'هنا تجهّز طاولات صالتك. لكل طاولة رمز QR خاص بها: يمسحه الضيف ليرى القائمة ويطلب مباشرة إلى تلك الطاولة.',
  },
};

export const topics = [
  {
    ...base,
    id: 'admin.tables.overview',
    icon: 'table',
    title: { en: 'Your tables at a glance', ar: 'طاولاتك بنظرة واحدة' },
    subtitle: { en: 'See every table, its seats and whether it is in use', ar: 'شاهد كل طاولة ومقاعدها وهل هي مشغولة' },
    about: {
      en: 'Tables & QR lists every table in your room with its QR code, and shows which tables have guests right now.',
      ar: 'صفحة الطاولات ورموز QR تعرض كل طاولات صالتك مع رمز كل منها، وتبيّن أي الطاولات فيها ضيوف الآن.',
    },
    labels: { occupied: L.occupied, free: L.free, countVisits: L.countVisits },
    steps: [
      { frames: 90, en: 'This page lists every table in your room and the QR code that sits on it.', ar: 'هذه الصفحة تعرض كل طاولة في صالتك ورمز QR الموضوع عليها.' },
      { frames: 80, en: 'A red edge and {occupied} mean guests are seated at that table now.', ar: 'الحافة الحمراء وكلمة {occupied} تعني أن هناك ضيوفاً على الطاولة الآن.' },
      { frames: 80, en: 'A green dot and {free} mean the table is empty and ready.', ar: 'النقطة الخضراء وكلمة {free} تعني أن الطاولة فارغة وجاهزة.' },
      { frames: 70, en: 'Each card also shows how many seats the table has.', ar: 'كل بطاقة تُظهر أيضاً عدد مقاعد الطاولة.' },
      { frames: 90, en: 'Turn on {countVisits} to see how often guests scan each table’s QR.', ar: 'فعّل {countVisits} لتعرف كم مرة يمسح الضيوف رمز كل طاولة.' },
    ],
    component: lazy(() => import('./overview.jsx')),
  },
  {
    ...base,
    id: 'admin.tables.bulk-add',
    icon: 'table',
    title: { en: 'Add many tables at once', ar: 'إضافة طاولات كثيرة دفعة واحدة' },
    subtitle: { en: 'Create a whole room of tables in one go', ar: 'أنشئ طاولات الصالة كلها مرة واحدة' },
    about: {
      en: 'Bulk add creates many numbered tables together, each with its own QR code. Use it when you first set up a room.',
      ar: 'الإضافة دفعة واحدة تنشئ طاولات مرقّمة كثيرة معاً، لكل منها رمز QR خاص. استخدمها عند تجهيز الصالة أول مرة.',
    },
    labels: { bulkAdd: L.bulkAdd, create: L.create12 },
    steps: [
      { frames: 80, en: 'Tap {bulkAdd} to create several tables in one go.', ar: 'اضغط {bulkAdd} لإنشاء عدة طاولات مرة واحدة.' },
      { frames: 100, en: 'Enter how many tables you want and the seats at each one.', ar: 'أدخل عدد الطاولات التي تريدها وعدد المقاعد في كل واحدة.' },
      { frames: 80, en: 'Keep the name prefix, and choose the number to start from.', ar: 'أبقِ بادئة الاسم كما هي، واختر الرقم الذي تبدأ منه.' },
      { frames: 75, en: 'Check the preview to see the table names you will get.', ar: 'راجع المعاينة لترى أسماء الطاولات التي ستحصل عليها.' },
      { frames: 100, en: 'Tap {create}. The new tables appear, each with its own QR code.', ar: 'اضغط {create}. تظهر الطاولات الجديدة، ولكل واحدة رمز QR خاص.' },
    ],
    component: lazy(() => import('./bulk-add.jsx')),
  },
  {
    ...base,
    id: 'admin.tables.new-table',
    icon: 'table',
    title: { en: 'Add one table', ar: 'إضافة طاولة واحدة' },
    subtitle: { en: 'Add a single table, like a VIP booth', ar: 'أضف طاولة واحدة، مثل ركن كبار الضيوف' },
    about: {
      en: 'Add a single table when you put a new one in the room, then print its QR code for it.',
      ar: 'أضف طاولة واحدة عندما تضع طاولة جديدة في الصالة، ثم اطبع رمز QR الخاص بها.',
    },
    labels: { newTable: L.newTable, capacity: L.capacity, createShowQr: L.createShowQr, print: L.print },
    steps: [
      { frames: 80, en: 'Tap {newTable} to add a single table, like a VIP booth.', ar: 'اضغط {newTable} لإضافة طاولة واحدة، مثل ركن كبار الضيوف.' },
      { frames: 80, en: 'Give it a number or a name, for example VIP-1.', ar: 'أعطها رقماً أو اسماً، مثل VIP-1.' },
      { frames: 75, en: 'Set {capacity} to the number of seats it has.', ar: 'اكتب في {capacity} عدد مقاعدها.' },
      { frames: 90, en: 'Tap {createShowQr}. The table is saved and its QR code opens.', ar: 'اضغط {createShowQr}. تُحفظ الطاولة ويظهر رمز QR الخاص بها.' },
      { frames: 75, en: 'Tap {print} to print the code and put it on the new table.', ar: 'اضغط {print} لطباعة الرمز ووضعه على الطاولة الجديدة.' },
    ],
    component: lazy(() => import('./new-table.jsx')),
  },
  {
    ...base,
    id: 'admin.tables.print-qr',
    icon: 'qr',
    title: { en: 'Print or download QR codes', ar: 'طباعة رموز QR أو تنزيلها' },
    subtitle: { en: 'Put a QR on every table so guests can order', ar: 'ضع رمز QR على كل طاولة ليطلب الضيوف' },
    about: {
      en: 'Every table needs its printed QR code. Print one table’s code, or print and download all of them at once.',
      ar: 'كل طاولة تحتاج رمز QR مطبوعاً. اطبع رمز طاولة واحدة، أو اطبع الرموز كلها ونزّلها مرة واحدة.',
    },
    labels: { qr: L.qr, downloadPng: L.downloadPng, print: L.print, printAll: L.printAll, exportZip: L.exportZip },
    steps: [
      { frames: 80, en: 'Tap {qr} on a table to see the code that sits on it.', ar: 'اضغط {qr} على أي طاولة لترى الرمز الموضوع عليها.' },
      { frames: 80, en: 'Guests scan this code to open the menu and order to this table.', ar: 'يمسح الضيوف هذا الرمز ليفتحوا القائمة ويطلبوا إلى هذه الطاولة.' },
      { frames: 70, en: 'Tap {downloadPng} to save the picture on your device.', ar: 'اضغط {downloadPng} لحفظ الصورة على جهازك.' },
      { frames: 70, en: 'Or tap {print} to print it straight away.', ar: 'أو اضغط {print} لطباعته فوراً.' },
      { frames: 100, en: 'Tap {printAll} to print every table’s QR on A4 sheets.', ar: 'اضغط {printAll} لطباعة رموز كل الطاولات على أوراق A4.' },
      { frames: 80, en: 'Tap {exportZip} to download all the QR pictures at once.', ar: 'اضغط {exportZip} لتنزيل صور كل الرموز مرة واحدة.' },
    ],
    component: lazy(() => import('./print-qr.jsx')),
  },
  {
    ...base,
    id: 'admin.tables.floor-map',
    icon: 'zone',
    title: { en: 'Draw your floor map', ar: 'ارسم مخطط صالتك' },
    subtitle: { en: 'Arrange tables on a map that matches your room', ar: 'رتّب الطاولات على خريطة تشبه صالتك' },
    about: {
      en: 'The map shows each room of your restaurant with the tables where they really stand, so staff find them fast.',
      ar: 'الخريطة تعرض كل منطقة في مطعمك والطاولات في أماكنها الحقيقية، ليجدها الموظفون بسرعة.',
    },
    labels: { map: L.map, createFirstArea: L.createFirstArea, add: L.add, addDecor: L.addDecor, saveLayout: L.saveLayout },
    steps: [
      { frames: 80, en: 'Tap {map} to arrange your tables on a plan of your room.', ar: 'اضغط {map} لترتيب طاولاتك على مخطط الصالة.' },
      { frames: 100, en: 'Tap {createFirstArea}, type a name like Main Hall, then tap {add}.', ar: 'اضغط {createFirstArea}، واكتب اسماً مثل الصالة الرئيسية، ثم اضغط {add}.' },
      { frames: 80, en: 'Tap a table from the list to drop it onto the map.', ar: 'اضغط طاولة من القائمة لتضعها على الخريطة.' },
      { frames: 80, en: 'Drag each table to the place where it really stands.', ar: 'اسحب كل طاولة إلى مكانها الحقيقي في الصالة.' },
      { frames: 100, en: 'Tap a table to change its shape, number of seats or size.', ar: 'اضغط على طاولة لتغيير شكلها أو عدد مقاعدها أو حجمها.' },
      { frames: 90, en: 'Add the bar, the entrance, plants and more from {addDecor}.', ar: 'أضف البار والمدخل والنباتات وغيرها من {addDecor}.' },
      { frames: 80, en: 'Tap {saveLayout} to keep your map. Staff then see the real room.', ar: 'اضغط {saveLayout} لحفظ الخريطة، فيرى الموظفون الصالة كما هي.' },
    ],
    component: lazy(() => import('./floor-map.jsx')),
  },
  {
    ...base,
    id: 'admin.tables.remove',
    icon: 'table',
    title: { en: 'Remove a table', ar: 'إزالة طاولة' },
    subtitle: { en: 'Take away a table you no longer use', ar: 'احذف طاولة لم تعد تستخدمها' },
    about: {
      en: 'Remove a table when it leaves your room. Its past orders stay in your history.',
      ar: 'أزل الطاولة عندما تخرج من صالتك. تبقى طلباتها السابقة محفوظة في السجل.',
    },
    labels: { remove: L.remove },
    steps: [
      { frames: 80, en: 'Tap {remove} on the table you no longer use.', ar: 'اضغط {remove} على الطاولة التي لم تعد تستخدمها.' },
      { frames: 90, en: 'A table with guests seated cannot be removed; its history is kept.', ar: 'لا يمكن إزالة طاولة عليها ضيوف، ويبقى سجلها محفوظاً.' },
      { frames: 80, en: 'Tap {remove} to confirm.', ar: 'اضغط {remove} للتأكيد.' },
      { frames: 70, en: 'The table is gone from the list. Its old orders stay in your reports.', ar: 'تختفي الطاولة من القائمة، وتبقى طلباتها القديمة في التقارير.' },
    ],
    component: lazy(() => import('./remove.jsx')),
  },
];
