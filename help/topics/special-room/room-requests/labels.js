// Special room screen text, copied from the live app (EN) with the app's own Arabic
// (research/i18n/special-room-en-ar.json). One list for the whole Special room app.
// Dish names, table numbers, guest names and printer names are data: they stay as typed.
// `roomTickets` is not translated in the live app (the printer panel shows it in English).
export const L = {
  appNameShort: { en: 'Special room', ar: 'الغرفة الخاصة' },
  waitingCount: { en: '{n} waiting', ar: '{n} بالانتظار' },

  // Header
  modeScreen: { en: 'Screen', ar: 'الشاشة' },
  modeBoth: { en: 'Screen + Print', ar: 'شاشة وطباعة' },
  modePrint: { en: 'Print only', ar: 'طباعة فقط' },
  modeHint: { en: 'How this device handles requests', ar: 'كيف يتعامل هذا الجهاز مع الطلبات' },
  printers: { en: 'This device’s printers', ar: 'طابعات هذا الجهاز' },
  sound: { en: 'Sound', ar: 'الصوت' },
  muted: { en: 'Muted', ar: 'صامت' },
  langSwitch: { en: 'ع', ar: 'EN' },
  live: { en: 'Live', ar: 'متصل' },
  reconnecting: { en: 'Reconnecting', ar: 'جارٍ إعادة الاتصال' },
  signOutShort: { en: 'Out', ar: 'خروج' },
  staffName: { en: 'Maha Al Farsi', ar: 'مها الفارسي' },
  enableSound: { en: '🔔 Tap once to enable sound alerts', ar: '🔔 اضغط مرة واحدة لتفعيل التنبيهات الصوتية' },

  // Request card
  sourceQr: { en: 'Guest', ar: 'ضيف' },
  sourcePos: { en: 'Till', ar: 'الكاشير' },
  sourceWaiter: { en: 'Waiter', ar: 'النادل' },
  sourceOrderItem: { en: 'Order', ar: 'طلب' },
  minutes: { en: '{n} min', ar: '{n} دقيقة' },
  statusWaiting: { en: 'waiting', ar: 'بالانتظار' },
  statusPreparing: { en: 'in progress', ar: 'قيد التحضير' },
  start: { en: 'Start', ar: 'ابدأ' },
  done: { en: 'Done', ar: 'تم' },
  printAgain: { en: 'Print again', ar: 'طباعة مرة أخرى' },
  printAgainHint: { en: 'Print this ticket again', ar: 'إعادة طباعة هذه التذكرة' },
  reprintIcon: { en: '⎙', ar: '⎙' },
  reprinting: { en: 'Reprinting…', ar: 'جارٍ إعادة الطباعة…' },
  printFailed: { en: 'That ticket did not print — check the printer, then reprint.', ar: 'لم تُطبع هذه التذكرة — تحقق من الطابعة ثم أعد الطباعة.' },
  listSeparator: { en: ', ', ar: '، ' },

  // Queue
  queueEmpty: { en: 'Nothing waiting. The room is clear.', ar: 'لا يوجد شيء بالانتظار. الغرفة خالية.' },
  serverUnreachable: { en: 'Couldn’t reach the server.', ar: 'تعذّر الوصول إلى الخادم.' },
  retry: { en: 'Retry', ar: 'إعادة المحاولة' },

  // "Print only" list
  printerStation: { en: 'Printer station — tickets print automatically as they arrive.', ar: 'محطة طباعة — تُطبع التذاكر تلقائياً فور وصولها.' },
  table: { en: 'Table {n}', ar: 'طاولة {n}' },
  printed: { en: 'printed', ar: 'طُبعت' },

  // "This device's printers" panel
  prnIntro: { en: 'Assign a printer to each job this device prints. Saved on this device only.', ar: 'حدّد طابعة لكل مهمة يطبعها هذا الجهاز. تُحفظ على هذا الجهاز فقط.' },
  prnChecking: { en: 'Looking for QZ Tray…', ar: 'جارٍ البحث عن QZ Tray…' },
  prnRunning: { en: 'QZ Tray is running', ar: 'QZ Tray يعمل' },
  prnMissing: { en: 'QZ Tray is not running on this device', ar: 'QZ Tray لا يعمل على هذا الجهاز' },
  prnMissingHelp: {
    en: 'Install QZ Tray on this computer and open it, then press Refresh. Until then printing falls back to the browser dialog.',
    ar: 'ثبّت QZ Tray على هذا الحاسوب وشغّله، ثم اضغط تحديث. حتى ذلك الحين تُستخدم نافذة طباعة المتصفح.',
  },
  prnRefresh: { en: 'Refresh', ar: 'تحديث' },
  prnFound: { en: 'Found', ar: 'عُثر على' },
  prnCheckedAt: { en: 'checked', ar: 'آخر فحص' },
  prnSigned: { en: 'Requests are signed — QZ trusts this site', ar: 'الطلبات موقّعة — QZ يثق بهذا الموقع' },
  prnMissingPrinter: {
    en: 'Just added or renamed a printer in Windows and it is not listed? Press Refresh. If it still does not appear, restart QZ Tray — it reads the printer list once when it starts.',
    ar: 'أضفت طابعة في ويندوز أو غيّرت اسمها ولا تظهر في القائمة؟ اضغط تحديث. وإن لم تظهر بعدها، أعد تشغيل QZ Tray — فهو يقرأ قائمة الطابعات مرة واحدة عند بدء تشغيله.',
  },
  roomTickets: { en: 'Special room tickets', ar: 'Special room tickets' },
  prnNone: { en: 'No printer assigned', ar: 'لم تُحدَّد طابعة' },
  prnUseDefault: { en: 'Use this device’s default', ar: 'استخدم الطابعة الافتراضية لهذا الجهاز' },
  prnTest: { en: 'Test print', ar: 'طباعة تجريبية' },
  prnTestAr: { en: 'Test Arabic', ar: 'تجربة العربية' },
  prnTesting: { en: 'Sending…', ar: 'جارٍ الإرسال…' },
  prnSent: { en: 'Sent to', ar: 'أُرسلت إلى' },
};

export const fill = (str, vars) => str.replace(/\{(\w+)\}/g, (m, k) => (k in vars ? vars[k] : m));
