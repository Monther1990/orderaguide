// Kitchen Display (KDS) screen text, copied from the live app (EN) with the app's own Arabic
// (research/i18n/kds-en-ar.json; `kitchen` and `items_other` read from the live bundle).
// Dish, zone, branch and table names are the restaurant's own data: they stay as typed.
export const L = {
  brand: { en: 'Saffron Table UAT', ar: 'Saffron Table UAT' },
  kitchen: { en: 'Kitchen', ar: 'المطبخ' },
  branch: { en: 'Muscat Waterfront', ar: 'Muscat Waterfront' },
  allZones: { en: 'All zones', ar: 'كل الأقسام' },
  hotKitchen: { en: 'Hot Kitchen', ar: 'المطبخ الساخن' },
  zone: { en: 'zone', ar: 'القسم' },

  // Header
  modeScreen: { en: 'Screen', ar: 'الشاشة' },
  modeBoth: { en: 'Screen + Print', ar: 'شاشة وطباعة' },
  modePrint: { en: 'Print only', ar: 'طباعة فقط' },
  modeHint: { en: 'How this station receives orders — click to change', ar: 'كيف تستقبل هذه المحطة الطلبات — اضغط للتغيير' },
  printer: { en: 'Printer', ar: 'الطابعة' },
  langSwitch: { en: 'ع', ar: 'EN' },
  soundOn: { en: 'Sound on', ar: 'الصوت مفعّل' },
  muted: { en: 'Muted', ar: 'صامت' },
  signOutShort: { en: 'Out', ar: 'خروج' },
  staffName: { en: 'Maha Al Farsi', ar: 'مها الفارسي' },
  enableSound: { en: '🔔 Tap once to enable sound alerts for new orders', ar: '🔔 اضغط مرة واحدة لتفعيل تنبيهات الطلبات الجديدة' },
  live: { en: 'Live', ar: 'متصل' },
  reconnecting: { en: 'Reconnecting — polling continues', ar: 'جارٍ إعادة الاتصال — التحديث مستمر' },

  // Ticket
  statusNew: { en: 'new', ar: 'جديد' },
  statusPreparing: { en: 'preparing', ar: 'قيد التحضير' },
  statusReady: { en: 'ready', ar: 'جاهز' },
  waitUrgent: { en: 'URGENT', ar: 'عاجل' },
  waitDelayed: { en: 'DELAYED', ar: 'متأخر' },
  waitWaiting: { en: 'WAITING', ar: 'بالانتظار' },
  typeTakeaway: { en: 'takeaway', ar: 'سفري' },
  typeCurbside: { en: 'curbside', ar: 'من السيارة' },
  paidFinishServe: { en: 'Paid · finish & serve', ar: 'مدفوع · أكمل وقدّم' },
  onHold: { en: 'On hold', ar: 'مؤجّل' },
  startPreparing: { en: 'Start preparing', ar: 'ابدأ التحضير' },
  markReady: { en: 'Mark ready', ar: 'جاهز' },
  holdTo86: { en: 'Hold to mark sold out (86)', ar: 'اضغط مطولاً لتعليمه كنافد' },
  confirm86Title: { en: 'Mark “{item}” as sold out?', ar: 'تعليم "{item}" كنافد؟' },
  confirm86Body: { en: 'It disappears from the guest menu, POS and waiter app instantly.', ar: 'سيختفي فوراً من قائمة الضيوف ومن الكاشير وتطبيق النادل.' },
  confirm86Action: { en: '86 it', ar: 'تأكيد النفاد' },
  cancel: { en: 'Cancel', ar: 'إلغاء' },

  // Toasts
  itemRemoved: { en: '{item} removed', ar: 'حُذف {item}' },
  waiterCalled: { en: 'Table {table} — waiter called', ar: 'طاولة {table} — طلب النادل' },
  billRequested: { en: 'Table {table} — bill requested', ar: 'طاولة {table} — طلب الفاتورة' },
  orderVoided: { en: 'Order voided', ar: 'أُلغي الطلب' },

  // Empty board
  emptyBoard: { en: 'No orders yet this evening.', ar: 'لا توجد طلبات حتى الآن.' },
  emptyZone: { en: 'Nothing for {zone} right now.', ar: 'لا يوجد شيء لـ{zone} حالياً.' },

  // Print station ("Print only" mode)
  printerStation: { en: '🖨 Printer station', ar: '🖨 محطة الطباعة' },
  printerStationHint: { en: 'New orders print automatically on this device — keep this tab open.', ar: 'تُطبع الطلبات الجديدة تلقائياً على هذا الجهاز — أبقِ هذه الصفحة مفتوحة.' },
  testPrint: { en: 'Test print', ar: 'طباعة تجريبية' },
  print: { en: 'Print', ar: 'طباعة' },
  printAgain: { en: 'Print again', ar: 'طباعة مرة أخرى' },
  printedHeading: { en: 'Printed', ar: 'المطبوعة' },
  allPrinted: { en: 'All tickets printed.', ar: 'طُبعت كل التذاكر.' },
  waitingForOrders: { en: 'Waiting for orders…', ar: 'بانتظار الطلبات…' },
  items_1: { en: '1 item', ar: 'صنف واحد' },
  items_2: { en: '2 items', ar: 'صنفان' },
  items_few: { en: '{n} items', ar: '{n} أصناف' },
};

export const fill = (str, vars) => str.replace(/\{(\w+)\}/g, (m, k) => (k in vars ? vars[k] : m));
