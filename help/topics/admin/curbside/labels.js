// Curbside QR screen text, copied from the live app (EN) with the app's own Arabic
// (research/i18n/admin-en-ar.json). A missing `ar` falls back to English.
export const L = {
  title: { en: 'Curbside QR', ar: 'رموز QR للسيارات' },
  newCode: { en: 'New code', ar: 'رمز جديد' },
  step1: { en: 'A guest scans the code at your door or parking.', ar: 'يمسح الضيف الرمز عند الباب أو في موقف السيارات.' },
  step2: { en: 'They order from their phone and add their name and car.', ar: 'يطلب من جواله ويضيف اسمه وبيانات سيارته.' },
  step3: { en: 'The order reaches the kitchen once it is paid — you bring it to the car.', ar: 'يصل الطلب إلى المطبخ بعد الدفع — وتوصلونه إلى السيارة.' },
  yourCodes: { en: 'Your codes', ar: 'رموزك' },
  countVisits: { en: 'Count visits', ar: 'عدّ الزيارات' },
  countVisitsHelp: {
    en: 'See how many people open each code and how many of them order. The printed QR stays exactly the same — nothing to reprint.',
    ar: 'اعرف كم شخصاً يفتح كل رمز وكم منهم يطلب. رمز QR المطبوع يبقى كما هو تماماً — لا حاجة لإعادة الطباعة.',
  },
  visits: { en: 'visits', ar: 'زيارة' },
  paidOrders: { en: 'paid orders', ar: 'طلب مدفوع' },
  since: { en: 'Since 2 Dec 2026', ar: 'منذ 2 ديسمبر 2026' },
  branch: { en: 'Muscat Waterfront' },
  live: { en: 'Taking orders', ar: 'يستقبل الطلبات' },
  paused: { en: 'Paused', ar: 'متوقف' },
  qrPrint: { en: 'QR & print', ar: 'الرمز والطباعة' },
  copyLink: { en: 'Copy link', ar: 'نسخ الرابط' },
  rename: { en: 'Rename', ar: 'إعادة تسمية' },
  linkCopied: { en: 'Link copied.', ar: 'تم نسخ الرابط.' },

  // Hours
  hoursTitle: { en: 'When curbside takes orders', ar: 'متى يستقبل الاستلام من السيارة الطلبات' },
  hoursEnable: { en: 'Only take orders during opening hours', ar: 'استقبال الطلبات خلال أوقات العمل فقط' },
  hoursHint: {
    en: 'Off means guests can order at any time, day or night. On, the menu still shows outside these hours but nothing can be ordered — and it tells the guest when you open again. Times are your local time in Muscat.',
    ar: 'عند الإيقاف يمكن للضيوف الطلب في أي وقت ليلاً أو نهاراً. وعند التفعيل تبقى القائمة ظاهرة خارج هذه الأوقات لكن لا يمكن الطلب — ويُخبَر الضيف بموعد فتحكم القادم. الأوقات بتوقيت مسقط المحلي.',
  },
  hoursShared: {
    en: 'These are the restaurant’s opening hours — they apply to table QR codes as well, so guests can never order from one entrance while the other says you are closed. Changing them here changes them everywhere.',
    ar: 'هذه أوقات عمل المطعم — وتنطبق أيضاً على رموز QR للطاولات، حتى لا يتمكن الضيف من الطلب من مدخل بينما يقول الآخر إنكم مغلقون. تغييرها هنا يغيّرها في كل مكان.',
  },
  same: { en: 'Same every day', ar: 'نفس الأوقات كل يوم' },
  perDay: { en: 'Different by day', ar: 'تختلف حسب اليوم' },
  everyDay: { en: 'Every day', ar: 'كل يوم' },
  overnight: {
    en: 'A closing time earlier than the opening time means you serve past midnight — 18:00 to 02:00 stays open until two in the morning.',
    ar: 'إذا كان وقت الإغلاق أبكر من وقت الفتح فهذا يعني أنكم تعملون بعد منتصف الليل — من 18:00 إلى 02:00 تبقون مفتوحين حتى الثانية فجراً.',
  },
  days: [
    { en: 'Saturday', ar: 'السبت' }, { en: 'Sunday', ar: 'الأحد' }, { en: 'Monday', ar: 'الإثنين' }, { en: 'Tuesday', ar: 'الثلاثاء' },
    { en: 'Wednesday', ar: 'الأربعاء' }, { en: 'Thursday', ar: 'الخميس' }, { en: 'Friday', ar: 'الجمعة' },
  ],
  unsaved: { en: 'Unsaved changes', ar: 'تغييرات غير محفوظة' },
  cancel: { en: 'Cancel', ar: 'إلغاء' },
  saveHours: { en: 'Save hours', ar: 'حفظ الأوقات' },
  saved: { en: 'Saved.' },
  branchLabel: { en: 'Branch', ar: 'الفرع' },
  allBranches: { en: 'All branches', ar: 'كل الفروع' },

  // Dialogs
  newTitle: { en: 'New curbside code', ar: 'رمز سيارة جديد' },
  labelOpt: { en: 'Label (optional)', ar: 'التسمية (اختياري)' },
  labelPh: { en: 'Front Door · Parking Lot 2', ar: 'الباب الأمامي · موقف 2' },
  createShowQr: { en: 'Create & show QR', ar: 'إنشاء وعرض رمز QR' },
  close: { en: 'Close', ar: 'إغلاق' },
  created: { en: 'Curbside code created.', ar: 'تم إنشاء رمز السيارة.' },
  downloadPng: { en: 'Download PNG', ar: 'تنزيل PNG' },
  print: { en: 'Print', ar: 'طباعة' },
  share: { en: 'Share…', ar: 'مشاركة…' },
  renameBody: { en: 'Only the name you see here changes. The QR keeps working — nothing needs reprinting.', ar: 'يتغيّر الاسم الظاهر هنا فقط. الرمز يستمر بالعمل — ولا حاجة لإعادة طباعة أي شيء.' },
  save: { en: 'Save', ar: 'حفظ' },
};
