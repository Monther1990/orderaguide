// Tables & QR screen text, copied from the live app (EN) with the app's own Arabic
// (research/i18n/admin-en-ar.json). A missing `ar` falls back to English.
export const L = {
  title: { en: 'Tables & QR', ar: 'الطاولات ورموز QR' },
  grid: { en: 'Grid', ar: 'الشبكة' },
  map: { en: 'Map', ar: 'الخريطة' },
  printAll: { en: 'Print all', ar: 'طباعة الكل' },
  working: { en: 'Working…', ar: 'جارٍ العمل…' },
  exportZip: { en: 'Export ZIP', ar: 'تصدير ZIP' },
  exported8: { en: '8 QR codes exported.', ar: 'تم تصدير 8 من رموز QR.' },
  bulkAdd: { en: 'Bulk add', ar: 'إضافة دفعة' },
  newTable: { en: 'New table', ar: 'طاولة جديدة' },

  countVisits: { en: 'Count visits', ar: 'عدّ الزيارات' },
  countVisitsHelp: {
    en: 'See how many guests open each table’s QR and how many paid orders they place from it. The printed QR stays exactly the same — nothing to reprint.',
    ar: 'اعرف كم ضيفاً يفتح رمز كل طاولة وكم طلباً مدفوعاً يطلبون منه. رمز QR المطبوع يبقى كما هو تماماً — لا حاجة لإعادة الطباعة.',
  },

  seats4: { en: '4 seats', ar: '4 مقاعد' },
  seats6: { en: '6 seats', ar: '6 مقاعد' },
  occupied: { en: 'Occupied', ar: 'مشغولة' },
  free: { en: 'Free', ar: 'متاحة' },
  qr: { en: 'QR', ar: 'QR' },
  remove: { en: 'Remove', ar: 'إزالة' },
  close: { en: 'Close', ar: 'إغلاق' },
  cancel: { en: 'Cancel', ar: 'إلغاء' },

  // New table
  numberName: { en: 'Table number / name', ar: 'رقم الطاولة / اسمها' },
  numberPh: { en: 'T-13 or VIP-1', ar: 'T-13 أو VIP-1' },
  capacity: { en: 'Capacity', ar: 'السعة' },
  createShowQr: { en: 'Create & show QR', ar: 'إنشاء وعرض رمز QR' },
  tableCreated: { en: 'Table created.', ar: 'تم إنشاء الطاولة.' },

  // Bulk add
  bulkTitle: { en: 'Bulk add tables', ar: 'إضافة طاولات دفعة واحدة' },
  howMany: { en: 'How many', ar: 'كم العدد' },
  capacityEach: { en: 'Capacity each', ar: 'سعة كل طاولة' },
  prefix: { en: 'Naming prefix', ar: 'بادئة التسمية' },
  startFrom: { en: 'Start from', ar: 'يبدأ من' },
  preview: { en: 'Preview', ar: 'معاينة' },
  create10: { en: 'Create 10 tables', ar: 'إنشاء 10 طاولة' },
  create12: { en: 'Create 12 tables', ar: 'إنشاء 12 طاولة' },
  bulkHint: { en: 'Use “Export ZIP” to download all QRs.', ar: 'استخدم «تصدير ZIP» لتنزيل جميع رموز QR.' },

  // QR dialog
  downloadPng: { en: 'Download PNG', ar: 'تنزيل PNG' },
  print: { en: 'Print', ar: 'طباعة' },
  scanToOrder: { en: 'Scan to order', ar: 'امسح للطلب' },

  // Remove
  removeBody: { en: 'Open sessions block removal; history is kept.', ar: 'تمنع الجلسات المفتوحة الإزالة، وسيبقى السجل محفوظاً.' },

  // Floor map
  addArea: { en: '+ Area', ar: '+ منطقة' },
  areaName: { en: 'Area name', ar: 'اسم المنطقة' },
  add: { en: 'Add', ar: 'إضافة' },
  saved: { en: 'Saved', ar: 'تم الحفظ' },
  saveLayout: { en: 'Save layout', ar: 'حفظ المخطط' },
  deleteArea: { en: 'Delete area', ar: 'حذف المنطقة' },
  noAreas: { en: 'No areas yet.', ar: 'لا مناطق بعد.' },
  noAreasBody: {
    en: 'Create an area (e.g. “Main Hall”, “Terrace”) to start arranging tables on a map.',
    ar: 'أنشئ منطقة (مثل «الصالة الرئيسية» أو «التراس») لبدء ترتيب الطاولات على الخريطة.',
  },
  createFirstArea: { en: '+ Create first area', ar: '+ إنشاء أول منطقة' },
  selectHint: { en: 'Select a table or object to edit it. Drag items on the map to move them.', ar: 'حدد طاولة أو عنصراً لتعديله. اسحب العناصر على الخريطة لتحريكها.' },
  tablesToPlace: { en: 'Tables to place' },
  addDecor: { en: 'Add decor', ar: 'إضافة ديكور' },
  seats: { en: 'Seats', ar: 'المقاعد' },
  shape: { en: 'Shape', ar: 'الشكل' },
  rectangle: { en: 'rectangle' },
  circle: { en: 'circle' },
  square: { en: 'square' },
  width: { en: 'Width', ar: 'العرض' },
  height: { en: 'Height', ar: 'الارتفاع' },
  rotation: { en: 'Rotation', ar: 'الدوران' },
  removeFromMap: { en: 'Remove from map', ar: 'إزالة من الخريطة' },
  decor: [
    { en: 'Wall', ar: 'جدار' }, { en: 'Pillar', ar: 'عمود' }, { en: 'Divider', ar: 'فاصل' }, { en: 'Door', ar: 'باب' },
    { en: 'Window', ar: 'نافذة' }, { en: 'Entrance', ar: 'مدخل' }, { en: 'Bar', ar: 'بار' }, { en: 'Counter', ar: 'كاونتر' },
    { en: 'Host stand', ar: 'منصة الاستقبال' }, { en: 'Kitchen', ar: 'مطبخ' }, { en: 'Station', ar: 'محطة' }, { en: 'Buffet', ar: 'بوفيه' },
    { en: 'Restroom', ar: 'دورة مياه' }, { en: 'Stairs', ar: 'درج' }, { en: 'Plant', ar: 'نبتة' }, { en: 'Sofa', ar: 'أريكة' },
    { en: 'Stage', ar: 'منصة' }, { en: 'TV', ar: 'تلفاز' }, { en: 'Zone', ar: 'قسم' }, { en: 'Text', ar: 'نص' },
  ],
  bar: { en: 'Bar', ar: 'بار' },
  entrance: { en: 'Entrance', ar: 'مدخل' },
  mainHall: { en: 'Main Hall', ar: 'الصالة الرئيسية' },
};
