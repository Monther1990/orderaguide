// Guest QR menu screen text, copied from the live guest menu (Saffron Table UAT, table T-1).
// Arabic = the guest app's own strings (research/i18n/qr-en-ar.json); dish and section names are the
// restaurant's own data (EN + AR from its menu). Shared by all qr/* areas.
export const L = {
  // Header / welcome
  // The restaurant's own name in each language (admin Settings → Restaurant: "Name (Arabic)").
  brand: { en: 'Saffron Table UAT', ar: 'مائدة الزعفران التجريبية' },
  table: { en: 'Table T-1', ar: 'طاولة T-1' },
  sector: { en: 'Restaurant', ar: 'مطعم' },
  langBtn: { en: 'العربية', ar: 'English' },
  viewFullMenu: { en: 'View full menu', ar: 'عرض القائمة كاملة' },
  searchMenu: { en: 'Search the menu', ar: 'ابحث في القائمة' },
  oneFound: { en: '1 found', ar: '1 نتيجة' },
  featured: { en: 'Featured', ar: 'مختارات' },
  min: { en: 'min', ar: 'دقيقة' },
  yourOrder: { en: 'Your order', ar: 'طلبك' },
  oneItem: { en: '1 item', ar: 'صنف واحد' },
  twoItems: { en: '2 items', ar: '2 أصناف' },
  itemsN: { en: '{n} items', ar: '{n} أصناف' },
  callWaiter: { en: 'Call waiter', ar: 'نداء النادل' },
  requestBill: { en: 'Request the bill', ar: 'طلب الحساب' },

  // Dish sheet
  kcal: { en: 'kcal', ar: 'سعرة' },
  nuts: { en: 'Nuts', ar: 'Nuts' },
  macros: { en: 'Protein 42.0g · Carbs 72.0g · Fat 22.0g', ar: 'Protein 42.0g · Carbs 72.0g · Fat 22.0g' },
  required: { en: 'Required', ar: 'مطلوب' },
  quantity: { en: 'Quantity', ar: 'الكمية' },
  addToOrder: { en: 'Add to order', ar: 'أضِف إلى الطلب' },

  // Cart
  // A cart pairing set up by the restaurant (Offers): its headline is restaurant data, shown as typed.
  completeWith: { en: 'Complete it with Saffron Karak', ar: 'Complete it with Saffron Karak' },
  discountCode: { en: 'Discount code', ar: 'رمز الخصم' },
  apply: { en: 'Apply', ar: 'تطبيق' },
  orderNotes: { en: 'Notes for the kitchen', ar: 'ملاحظات للمطبخ' },
  orderNotesHint: { en: 'Allergies, preferences…', ar: 'حساسية، تفضيلات…' },
  addTip: { en: 'Add a tip', ar: 'إضافة إكرامية' },
  noTip: { en: 'No tip', ar: 'بدون إكرامية' },
  rewardsName: { en: 'Saffron Rewards', ar: 'Saffron Rewards' },
  cartLoyaltyPitch: { en: 'Earn 2 points per OMR on this order — add your email to join.', ar: 'اكسب 2 نقطة لكل ريال في هذا الطلب — أضف بريدك الإلكتروني للانضمام.' },
  loyaltyEmail: { en: 'Email address', ar: 'البريد الإلكتروني' },
  loyaltyPhone: { en: 'Mobile number', ar: 'رقم الجوال' },
  subtotal: { en: 'Subtotal', ar: 'المجموع الفرعي' },
  tax: { en: 'Tax', ar: 'الضريبة' },
  tip: { en: 'Tip', ar: 'الإكرامية' },
  total: { en: 'Total', ar: 'الإجمالي' },
  placeOrder: { en: 'Place order', ar: 'إرسال الطلب' },
  paymentComingSoon: { en: 'Online payment arrives soon — pay at the counter for now.', ar: 'الدفع الإلكتروني قريباً — تفضّل بالدفع عند الكاونتر حالياً.' },

  // Review
  reviewOrderTitle: { en: 'Review your order', ar: 'راجع طلبك' },
  reviewOrderBody: { en: 'One last look before it goes to the kitchen.', ar: 'نظرة أخيرة قبل أن يذهب إلى المطبخ.' },
  confirmNoteFinal: {
    en: 'Once you confirm, this order is sent and can no longer be cancelled from your phone. Please check it over — a member of staff can help if something isn’t right.',
    ar: 'بعد التأكيد يُرسل الطلب ولا يمكن إلغاؤه من هاتفك. يرجى مراجعته — يسعد أحد الموظفين بمساعدتك إذا كان هناك خطأ.',
  },
  confirmPlace: { en: 'Confirm order', ar: 'تأكيد الطلب' },
  confirmBack: { en: 'Not yet — back to my cart', ar: 'ليس بعد — العودة إلى السلة' },
  orderPlaced: { en: 'Order placed', ar: 'تم إرسال الطلب' },

  // Order status
  orderStatus: { en: 'Order status', ar: 'حالة الطلب' },
  orderNumber: { en: 'Order', ar: 'طلب' },
  placed: { en: 'Placed', ar: 'تم الاستلام' },
  confirmed: { en: 'Confirmed', ar: 'مؤكَّد' },
  preparing: { en: 'Preparing', ar: 'قيد التحضير' },
  ready: { en: 'Ready', ar: 'جاهز' },
  readyIn: { en: 'Ready in', ar: 'جاهز خلال' },
  paid: { en: 'Paid', ar: 'مدفوع' },
  payOnline: { en: 'Pay online', ar: 'الدفع إلكترونياً' },
  payProcessing: { en: 'Opening secure payment…', ar: 'جارٍ فتح الدفع الآمن…' },
  paymentConfirmed: { en: 'Payment confirmed', ar: 'تم تأكيد الدفع' },
  payWaiter: { en: 'Pay with a waiter', ar: 'الدفع عند النادل' },
  payWaiterSent: { en: 'A member of staff is on the way to take your payment.', ar: 'أحد الموظفين في طريقه إليك لاستلام الدفع.' },
  payWaiterDone: { en: 'A waiter is on the way', ar: 'النادل في الطريق إليك' },
  payWaiterDoneBody: { en: 'Pay them at the table — no need to pay online.', ar: 'ادفع له عند الطاولة — لا حاجة للدفع عبر الإنترنت.' },
  orderMore: { en: 'Order more', ar: 'اطلب المزيد' },
  viewReceipt: { en: 'View receipt', ar: 'عرض الإيصال' },
  shareFeedback: { en: 'Share your impressions', ar: 'شاركنا انطباعك' },

  // Loyalty reward card
  pointsEarnedKicker: { en: 'Reward earned', ar: 'مكافأة مكتسبة' },
  pointsEarnedUnit: { en: 'points', ar: 'نقطة' },
  pointsEarnedAdded: { en: 'added to your account', ar: 'أُضيفت إلى رصيدك' },
  pointsBalanceNow: { en: 'New balance · 10 points', ar: 'رصيدك الجديد · 10 نقطة' },

  // Call waiter / bill
  staffOnTheWay: { en: 'A team member is on the way', ar: 'أحد أفراد الفريق في الطريق إليك' },
  bellNotePlaceholder: { en: 'Extra napkins, water, a high chair… (optional)', ar: 'مناديل، ماء، كرسي أطفال… (اختياري)' },
  ringBell: { en: 'Ring for service', ar: 'طلب الخدمة' },
  closeSheet: { en: 'Close', ar: 'إغلاق' },
  staffNotified: { en: 'Staff notified', ar: 'تم إبلاغ الفريق' },
  billConfirmQuestion: { en: 'Would you like us to bring your bill?', ar: 'هل ترغب في إحضار الحساب؟' },
  confirmBill: { en: 'Yes, request the bill', ar: 'نعم، اطلب الحساب' },

  // Feedback
  howWasIt: { en: 'How was everything?', ar: 'كيف كان كل شيء؟' },
  foodRating: { en: 'The food', ar: 'الطعام' },
  serviceRating: { en: 'The service', ar: 'الخدمة' },
  commentHint: { en: 'A few words, if you wish…', ar: 'كلمات قليلة، إن شئت…' },
  submitFeedback: { en: 'Send', ar: 'إرسال' },
  skip: { en: 'Skip', ar: 'تخطّي' },
  thankYou: { en: 'Thank you.', ar: 'شكراً لك.' },
  feedbackReceived: { en: 'Your impressions help us refine every detail.', ar: 'انطباعاتك تساعدنا على صقل كل التفاصيل.' },
  backToMenu: { en: 'Back to menu', ar: 'العودة إلى القائمة' },
};

// Sections (restaurant data, EN + AR from its menu).
export const CATS = [
  { id: 'mains', n: 9, name: { en: 'Signature Mains', ar: 'الأطباق الرئيسية' } },
  { id: 'small', n: 3, name: { en: 'Small Plates', ar: 'المقبلات' } },
  { id: 'desserts', n: 3, name: { en: 'Desserts', ar: 'الحلويات' } },
  { id: 'drinks', n: 3, name: { en: 'Beverages', ar: 'المشروبات' } },
  { id: 'room', n: 1, name: { en: 'Special Room Services', ar: 'خدمات الغرفة الخاصة' } },
];

// Dishes shown (restaurant data). art = which placeholder picture to draw.
export const DISH = {
  machboos: {
    art: 'machboos', price: 4.5, mins: 16,
    name: { en: 'Saffron Chicken Machboos', ar: 'مكبوس الدجاج بالزعفران' },
    desc: { en: 'Saffron basmati rice with roasted chicken, caramelised onion and toasted cashews.', ar: 'أرز بسمتي بالزعفران مع دجاج مشوي وبصل مكرمل وكاجو محمص.' },
    chef: { en: 'Marinated overnight and finished with saffron stock.', ar: 'متبل طوال الليل ويطهى بمرق الزعفران.' },
    group: { en: 'Rice Choice', ar: 'اختيار الأرز' },
    options: [
      { name: { en: 'Saffron Rice', ar: 'Saffron Rice' }, add: 0 },
      { name: { en: 'Brown Rice', ar: 'Brown Rice' }, add: 0.3 },
    ],
  },
  shuwa: {
    art: 'shuwa', price: 6.9, mins: 13,
    name: { en: 'Slow-Cooked Lamb Shuwa', ar: 'شوّا لحم مطهو ببطء' },
    desc: { en: 'Omani spiced lamb shoulder, slow-cooked until tender and served with saffron rice.', ar: 'كتف لحم متبل على الطريقة العُمانية ومطهو ببطء مع أرز الزعفران.' },
  },
  mishkak: {
    art: null, price: 4.8, mins: 15,
    name: { en: 'Chargrilled Mishkak Platter', ar: 'صحن مشكاك مشوي' },
    desc: null,
  },
  hammour: {
    art: 'hammour', price: 7.9, mins: 19,
    name: { en: 'Hammour in Spinach Cream', ar: 'هامور بكريمة السبانخ' },
    desc: { en: 'Pan-seared hammour fillet in a light spinach and garlic cream.', ar: 'فيليه هامور محمر بصلصة كريمة السبانخ والثوم.' },
  },
  prawns: {
    art: 'prawns', price: 6.8, mins: 15,
    name: { en: 'Grilled Tiger Prawns', ar: 'روبيان نمر مشوي' },
    desc: { en: 'Tiger prawns grilled with garlic butter and lemon, saffron rice.', ar: 'روبيان نمر مشوي بزبدة الثوم والليمون مع أرز الزعفران.' },
  },
  taouk: {
    art: 'taouk', price: 4.2, mins: 15,
    name: { en: 'Shish Taouk Plate', ar: 'صحن شيش طاووق' },
    desc: { en: 'Garlic-marinated chicken breast with grilled vegetables.', ar: 'صدر دجاج متبل بالثوم مع خضار مشوية.' },
  },
  karak: {
    art: 'karak', price: 0.7, mins: 4,
    name: { en: 'Saffron Karak', ar: 'كرك بالزعفران' },
    desc: { en: 'Creamy spiced karak tea infused with saffron and cardamom.', ar: 'شاي كرك كريمي بالزعفران والهيل.' },
  },
};

/** Fill {n}-style placeholders of a label: fill(L.itemsN, { n: 3 }). */
export function fill(o, vars) {
  const r = {};
  for (const k of Object.keys(o)) r[k] = o[k].replace(/\{(\w+)\}/g, (m, v) => (v in vars ? vars[v] : m));
  return r;
}
