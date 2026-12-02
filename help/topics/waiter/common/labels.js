// Waiter app screen text, copied from the live app (EN) with the app's own Arabic
// (research/i18n/waiter-en-ar.json — same keys; placeholders filled in). A few strings are
// hard-coded in English inside the live app ("Collect · ", "Cash", "Card", the card-payment line):
// they stay English in Arabic too, exactly as the app shows them.
// Dish, table and restaurant names are the restaurant's own data: they stay as typed.
export const W = {
  brand: { en: 'Saffron Table UAT', ar: 'Saffron Table UAT' },
  appName: { en: 'Waiter', ar: 'النادل' },
  langBtn: { en: 'ع', ar: 'EN' },
  staff: { en: 'Demo Waiter', ar: 'نادل تجريبي' },
  signOutShort: { en: 'Out', ar: 'خروج' },

  // Bottom tabs
  tabTables: { en: 'Tables', ar: 'الطاولات' },
  tabMap: { en: 'Map', ar: 'المخطط' },
  tabCurbside: { en: 'Curbside', ar: 'السيارات' },
  tabCalls: { en: 'Calls', ar: 'النداءات' },
  tabOrders: { en: 'Orders', ar: 'الطلبات' },
  tabMenu: { en: 'Menu', ar: 'القائمة' },

  // Tables grid + table sheet
  free: { en: 'free', ar: 'متاحة' },
  minutesShort: { en: '{n} min', ar: '{n} دقيقة' },
  paxSuffix: { en: ' · {n} pax', ar: ' · {n} ضيف' },
  dotBill: { en: ' · bill', ar: ' · فاتورة' },
  dotCalling: { en: ' · calling', ar: ' · تنادي' },
  guests: { en: '{n} guests', ar: '{n} ضيوف' },
  seatGuests: { en: 'Seat guests', ar: 'إجلاس الضيوف' },
  nothingOrdered: { en: 'Nothing ordered on this table yet.', ar: 'لم يُطلب شيء على هذه الطاولة بعد.' },
  tableFreeHint: { en: 'The table is free — start an order below.', ar: 'الطاولة متاحة — ابدأ طلباً بالأسفل.' },
  newOrderBtn: { en: 'New order', ar: 'طلب جديد' },
  requestBill: { en: 'Request bill', ar: 'طلب الفاتورة' },
  close: { en: 'Close', ar: 'إغلاق' },
  subtotal: { en: 'Subtotal', ar: 'المجموع الفرعي' },
  tax: { en: 'Tax', ar: 'الضريبة' },
  taxPct: { en: 'Tax (5%)', ar: 'الضريبة (5%)' },
  total: { en: 'Total', ar: 'الإجمالي' },
  outstanding: { en: 'Outstanding', ar: 'المتبقي' },
  paid: { en: 'Paid', ar: 'المدفوع' },
  loyalty: { en: 'Loyalty', ar: 'الولاء' },
  scanLoyaltyCard: { en: 'Scan loyalty card', ar: 'مسح بطاقة الولاء' },
  email: { en: 'Email', ar: 'البريد الإلكتروني' },
  phone: { en: 'Phone', ar: 'رقم الجوال' },
  nameOptional: { en: 'Name (optional)', ar: 'الاسم (اختياري)' },
  phoneOptional: { en: 'Phone (optional)', ar: 'رقم الجوال (اختياري)' },
  addBtn: { en: 'Add', ar: 'إضافة' },
  collectLit: { en: 'Collect', ar: 'Collect' }, // literal English in the live table sheet
  tickItems: { en: 'Tick items to collect or split per guest.', ar: 'أشّر على الأصناف للتحصيل أو التقسيم لكل ضيف.' },
  served: { en: 'Served', ar: 'قُدّم' },
  statusPreparing: { en: 'preparing', ar: 'قيد التحضير' },
  statusPending: { en: 'pending', ar: 'قيد الانتظار' },
  statusReady: { en: 'ready', ar: 'جاهز' },
  paymentComplete: { en: 'Payment complete ✓', ar: 'اكتمل الدفع ✓' },
  freeTable: { en: 'Free table', ar: 'إخلاء الطاولة' },
  tableFreed: { en: 'Table freed.', ar: 'تم إخلاء الطاولة.' },
  paidCash: { en: 'paid · cash ✓', ar: 'مدفوع · نقداً ✓' },
  paidCard: { en: 'paid · card ✓', ar: 'مدفوع · بطاقة ✓' },

  // Guests sheet
  tableNumber: { en: 'Table {n}', ar: 'طاولة {n}' },
  seatThisTable: { en: 'Seat this table', ar: 'إجلاس على هذه الطاولة' },
  howManyGuests: { en: 'How many guests?', ar: 'كم عدد الضيوف؟' },
  thirteenOrMore: { en: '13 or more', ar: '13 أو أكثر' },
  clear: { en: 'Clear', ar: 'مسح' },
  addGuestDetails: { en: '+ Add guest name or phone', ar: '+ إضافة اسم الضيف أو رقمه' },
  skip: { en: 'Skip', ar: 'تخطٍ' },
  seatTable: { en: 'Seat table', ar: 'إجلاس' },
  cancel: { en: 'Cancel', ar: 'إلغاء' },
  save: { en: 'Save', ar: 'حفظ' },
  chooseSeated: { en: 'Choose how many are sitting here to carry on to the menu.', ar: 'اختر عدد الجالسين هنا للمتابعة إلى القائمة.' },

  // Order builder
  newOrder: { en: 'New order', ar: 'طلب جديد' },
  searchMenu: { en: 'Search the menu…', ar: 'ابحث في القائمة…' },
  allCategories: { en: 'All', ar: 'الكل' },
  tapDishes: { en: 'Tap dishes to add', ar: 'اضغط على الأطباق للإضافة' },
  reviewOrder: { en: 'Review order', ar: 'مراجعة الطلب' },
  reviewBar: { en: 'Review order · {n} ·', ar: 'مراجعة الطلب · {n} ·' },
  optRequired: { en: 'Required', ar: 'مطلوب' },
  optAdd: { en: 'Add', ar: 'إضافة' },
  hold: { en: 'Hold', ar: 'تأجيل' },
  remove: { en: 'Remove', ar: 'إزالة' },
  kitchenNote: { en: 'Note for the kitchen…', ar: 'ملاحظة للمطبخ…' },
  editOrder: { en: 'Edit order', ar: 'تعديل الطلب' },
  sendCollect: { en: 'Send & collect payment', ar: 'إرسال وتحصيل الدفع' },
  sendN: { en: 'Send {n} to kitchen', ar: 'إرسال {n} إلى المطبخ' },
  sentToKitchen: { en: 'Sent to kitchen.', ar: 'أُرسل إلى المطبخ.' },
  payLater: { en: 'Pay later', ar: 'الدفع لاحقاً' },
  collect: { en: 'Collect', ar: 'تحصيل' },
  carStep: { en: 'Car details', ar: 'بيانات السيارة' },
  back: { en: 'Back', ar: 'رجوع' },

  // Payment sheet
  collectPayment: { en: 'Collect payment', ar: 'تحصيل الدفعة' },
  cash: { en: 'Cash', ar: 'Cash' }, // literal English in the live payment sheet
  card: { en: 'Card', ar: 'Card' }, // literal English in the live payment sheet
  tendered: { en: 'Tendered', ar: 'المبلغ المستلم' },
  change: { en: 'Change', ar: 'الباقي' },
  cardLineA: { en: 'Confirm card payment of ', ar: 'Confirm card payment of ' },
  cardLineB: { en: ' — tap Collect after the terminal approves.', ar: ' — tap Collect after the terminal approves.' },
  paymentCollected: { en: 'Payment collected.', ar: 'تم استلام الدفعة.' },

  // Calls
  allQuiet: { en: 'All quiet on the floor.', ar: 'لا توجد نداءات في الصالة.' },
  callTypeBill: { en: 'Bill', ar: 'الفاتورة' },
  callTypeWaiter: { en: 'Waiter', ar: 'النادل' },
  agoNow: { en: 'now', ar: 'الآن' },
  agoMinutes: { en: '{n} min ago', ar: 'قبل {n} دقيقة' },
  callPending: { en: 'pending', ar: 'قيد الانتظار' },
  callOnWay: { en: 'on the way', ar: 'في الطريق' },
  callResolved: { en: 'resolved', ar: 'تم' },
  onMyWay: { en: 'On my way', ar: 'أنا في الطريق' },
  resolveCall: { en: 'Resolve', ar: 'إنهاء' },
  tableCalling: { en: 'Table {table} is calling', ar: 'طاولة {table} تناديك' },
  billRequested: { en: 'Bill requested', ar: 'طلب الفاتورة' },

  // Orders (ready at the pass)
  serve: { en: 'serve', ar: 'serve' }, // literal English in the live Orders tab
  deliver: { en: 'Deliver', ar: 'تقديم' },
  delivered: { en: 'Delivered.', ar: 'تم التقديم.' },
  nothingAtPass: { en: 'Nothing waiting at the pass.', ar: 'لا يوجد شيء بانتظار التسليم.' },

  // Menu tab + other systems
  searchPlaceholder: { en: 'Search…', ar: 'بحث…' },
  osysNewNamed: { en: '+ New Talabat order', ar: '+ طلب Talabat جديد' },
  osysTitleNamed: { en: 'New Talabat order', ar: 'طلب Talabat جديد' },
  osysHint: { en: 'The other system already took the payment. This records the sale so the kitchen, the stock and the reports see it.', ar: 'النظام الآخر استلم المبلغ بالفعل. هذا التسجيل يجعل المطبخ والمخزون والتقارير ترى الطلب.' },
  osysRef: { en: 'Their order number', ar: 'رقم الطلب لديهم' },
  osysRefOptional: { en: 'optional', ar: 'اختياري' },
  osysRefHint: { en: 'What that platform calls this order — worth having when they ring about it.', ar: 'الرقم الذي يسمّي به تلك المنصة هذا الطلب — مفيد عند الاتصال بشأنه.' },
  osysStart: { en: 'Add the items', ar: 'إضافة الأصناف' },
  osysSend: { en: 'Send to kitchen', ar: 'إرسال للمطبخ' },
  osysPaidThere: { en: 'Already paid on Talabat', ar: 'مدفوع مسبقاً عبر Talabat' },
  osysTodayNamed: { en: 'Talabat orders today · {n}', ar: 'طلبات Talabat اليوم · {n}' },

  // Curbside
  curbNewOrder: { en: '+ New curbside order', ar: '+ طلب استلام من السيارة' },
  curbNoCars: { en: 'No cars waiting.', ar: 'لا توجد سيارات بالانتظار.' },
  curbPlate: { en: 'Plate number', ar: 'رقم اللوحة' },
  curbCarType: { en: 'Car — type / colour (optional)', ar: 'السيارة — النوع / اللون (اختياري)' },
  curbCustomerName: { en: 'Customer name (optional)', ar: 'اسم الزبون (اختياري)' },
  curbPhone: { en: 'Mobile number (optional)', ar: 'رقم الهاتف (اختياري)' },
  curbPhoneHint: { en: 'With a number, the customer joins the loyalty programme automatically and can receive offers later.', ar: 'مع الرقم، ينضم الزبون لبرنامج الولاء تلقائياً ويمكن إرسال العروض له لاحقاً.' },
  curbAddMember: { en: '★ Add loyalty member', ar: '★ إضافة عضو ولاء' },
  curbOpen: { en: 'open', ar: 'مفتوح' },
  curbPreparing: { en: 'preparing', ar: 'قيد التحضير' },
  curbReady: { en: 'READY', ar: 'جاهز' },
  unpaid: { en: 'unpaid', ar: 'غير مدفوع' },
  paidTick: { en: 'paid ✓', ar: 'مدفوع ✓' },
  payFirst: { en: 'Collect payment before handing over', ar: 'حصّل الدفع قبل تسليم الطلب' },
  deliveredToCar: { en: 'Delivered to car', ar: 'سُلّم إلى السيارة' },
  deliveredToCarToast: { en: 'Delivered to car.', ar: 'سُلّم إلى السيارة.' },
  splitBill: { en: 'Split bill', ar: 'تقسيم الفاتورة' },
  cancelOrder: { en: 'Cancel order', ar: 'إلغاء الطلب' },
};

/** Fill {placeholders} in an already-picked screen string. */
export const fill = (str, vars) => str.replace(/\{(\w+)\}/g, (m, k) => (k in vars ? vars[k] : m));
/** Same, on a {en, ar} label — returns a new {en, ar}. */
export const fillL = (l, vars) => ({ en: fill(l.en, vars), ar: fill(l.ar ?? l.en, vars) });
