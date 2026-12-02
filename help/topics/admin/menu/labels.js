// Menu (/dishes) screen text, copied from the live app. AR = the app's own Arabic strings
// (research/i18n/admin-en-ar.json); a missing `ar` falls back to English (check-i18n lists them).
// Strings the live app shows in Arabic even in the English UI carry the same text in `ar`.
import { NAV, S } from '../../../ui/strings.js';

export const L = {
  menu: NAV.find((n) => n.id === 'menu').label,

  // Categories column
  allItems: { en: 'All items', ar: 'كل الأصناف' },
  catNamePh: { en: 'Category name (English)…', ar: 'اسم الفئة (بالإنجليزية)…' },
  catNameArPh: { en: 'اسم القسم (عربي) — اختياري', ar: 'اسم القسم (عربي) — اختياري' },
  addCategory: { en: 'Add category', ar: 'إضافة فئة' },
  dragHint: { en: 'Drag to reorder — guests see this order.', ar: 'اسحب لإعادة الترتيب — هذا الترتيب يراه الضيوف.' },

  // Edit category dialog
  editCategory: { en: 'Edit category', ar: 'تعديل الفئة' },
  nameEnglish: { en: 'Name (English)', ar: 'الاسم (بالإنجليزية)' },
  nameArabicCat: { en: 'الاسم (عربي)', ar: 'الاسم (عربي)' },
  optionalAr: { en: 'اختياري', ar: 'اختياري' },
  printsOn: { en: 'Prints on', ar: 'تُطبع على' },
  pKitchenDefault: { en: 'Kitchen (default)', ar: 'المطبخ (الافتراضي)' },
  pKitchen: { en: 'Kitchen tickets', ar: 'تذاكر المطبخ' },
  pBar: { en: 'Bar tickets', ar: 'تذاكر البار' },
  pDessert: { en: 'Dessert tickets', ar: 'تذاكر الحلويات' },
  pRoom: { en: 'Special room tickets', ar: 'تذاكر الغرفة الخاصة' },
  pLabels: { en: 'Labels', ar: 'الملصقات' },
  printsHelp: {
    en: 'Send this section to its own printer — drinks to the bar, desserts to the pass. Everything else keeps printing in the kitchen. If the printer you pick is not set up, the ticket still prints in the kitchen rather than nowhere.',
    ar: 'أرسل هذا القسم إلى طابعته الخاصة — المشروبات إلى البار والحلويات إلى قسم التقديم. يبقى ما عداه يُطبع في المطبخ. وإذا لم تكن الطابعة المختارة مُعدّة، تُطبع التذكرة في المطبخ بدل ألا تُطبع إطلاقًا.',
  },
  cancel: S.cancel,
  save: S.save,

  // Remove category
  removeCatTitle: { en: 'Remove “%s”?', ar: 'إزالة «%s»؟' },
  removeCatBody: { en: 'The category is hidden from guests; its items remain.', ar: 'ستُخفى الفئة عن الضيوف، وستبقى أصنافها.' },
  remove: { en: 'Remove', ar: 'إزالة' },

  // Items column — item counts follow the app's plural forms (see itemCount()).
  countOne: { en: '%n item', ar: 'صنف واحد' },
  countOther: { en: '%n items', ar: '%n صنف' },
  countFew: { en: '%n items', ar: '%n أصناف' },
  countMany: { en: '%n items', ar: '%n صنفاً' },
  countZero: { en: '%n items', ar: 'لا توجد أصناف' },
  showRemoved: { en: 'Show removed', ar: 'عرض المُزال' },
  backToMenu: { en: 'Back to the menu', ar: 'العودة إلى القائمة' },
  newItem: { en: 'New item', ar: 'صنف جديد' },
  colItem: { en: 'Item', ar: 'الصنف' },
  colPrice: { en: 'Price', ar: 'السعر' },
  colCourse: { en: 'Course', ar: 'الطبق' },
  colStock: { en: 'Stock', ar: 'المخزون' },
  colAvailable: { en: 'Available', ar: 'متاح' },
  colFeatured: { en: 'Featured', ar: 'مميّز' },
  options: { en: 'Options', ar: 'الخيارات' },
  edit: { en: 'Edit', ar: 'تعديل' },
  cMain: { en: 'Main', ar: 'الطبق الرئيسي' },
  cStarter: { en: 'Starter', ar: 'المقبلات' },
  cDessert: { en: 'Dessert', ar: 'الحلوى' },
  cDrink: { en: 'Drink', ar: 'المشروبات' },
  cOther: { en: 'Other', ar: 'أخرى' },

  // Remove dish / Show removed
  removeItemTitle: { en: 'Remove “%s” from the menu?', ar: 'إزالة «%s» من القائمة؟' },
  removeItemBody: {
    en: 'It comes off the menu and out of this list. Every past order, bill and report that names it is untouched. You can put it back from "Show removed".',
    ar: 'سيُزال الطبق من القائمة ومن هذه اللائحة. تبقى كل الطلبات والفواتير والتقارير التي تذكره كما هي، ويمكنك إعادته من «عرض المُزال».',
  },
  emptyList: { en: 'No dishes here yet — create the first one.', ar: 'لا توجد أطباق هنا بعد — أنشئ الطبق الأول.' },
  restore: { en: 'Restore', ar: 'استعادة' },
  deleteForever: { en: 'Delete forever', ar: 'حذف نهائي' },

  // New item / Edit item drawer
  newItemTitle: { en: 'New item', ar: 'صنف جديد' },
  editItemTitle: { en: 'Edit item', ar: 'تعديل الصنف' },
  name: { en: 'Name', ar: 'الاسم' },
  nameAr: { en: 'Name (Arabic)', ar: 'الاسم بالعربية' },
  desc: { en: 'Description', ar: 'الوصف' },
  descAr: { en: 'Description (Arabic)', ar: 'الوصف بالعربية' },
  price: { en: 'Price', ar: 'السعر' },
  category: { en: 'Category', ar: 'الفئة' },
  course: { en: 'Course', ar: 'الطبق' },
  prep: { en: 'Prep time (min)', ar: 'وقت التحضير (دقيقة)' },
  calories: { en: 'Calories', ar: 'السعرات' },
  allergens: { en: 'Allergens', ar: 'مسبّبات الحساسية' },
  aGluten: { en: 'Gluten' },
  aDairy: { en: 'Dairy' },
  aEggs: { en: 'Eggs' },
  aNuts: { en: 'Nuts' },
  aPeanuts: { en: 'Peanuts' },
  aSoy: { en: 'Soy' },
  aFish: { en: 'Fish' },
  aShellfish: { en: 'Shellfish' },
  aSesame: { en: 'Sesame' },
  aMustard: { en: 'Mustard' },
  aCelery: { en: 'Celery' },
  aLupin: { en: 'Lupin' },
  aMolluscs: { en: 'Molluscs' },
  aSulphites: { en: 'Sulphites' },
  protein: { en: 'Protein (g)', ar: 'بروتين (غ)' },
  carbs: { en: 'Carbs (g)', ar: 'كربوهيدرات (غ)' },
  fat: { en: 'Fat (g)', ar: 'دهون (غ)' },
  chefNote: { en: 'Chef’s note — “Slow-roasted over applewood…”', ar: 'ملاحظة الشيف — "مشوي ببطء على خشب التفاح…"' },
  chefNoteAr: { en: 'Chef’s note (Arabic)', ar: 'ملاحظة الشيف بالعربية' },
  photograph: { en: 'Photograph', ar: 'الصورة' },
  upload: { en: 'Upload', ar: 'رفع' },
  replace: { en: 'Replace', ar: 'استبدال' },
  removePhoto: { en: 'Remove', ar: 'إزالة' },
  available: { en: 'Available', ar: 'متاح' },
  featured: { en: 'Featured', ar: 'مميّز' },
  serveHours: { en: 'Serve at certain hours only', ar: 'يُقدَّم في أوقات محددة فقط' },
  from: { en: 'From', ar: 'من' },
  until: { en: 'Until', ar: 'حتى' },
  setBoth: { en: 'Set both times — a window needs a start and an end.', ar: 'حدد الوقتين — النافذة تحتاج بداية ونهاية.' },
  hoursHelp: {
    en: 'Off = served all day. On, guests see this item crossed out with its hours outside the window (a window may pass midnight — 18:00 to 02:00 works). The till is never restricted; staff can always ring it.',
    ar: 'مطفأ = يُقدَّم طوال اليوم. مفعّل، يرى الضيوف هذا الصنف مشطوباً مع أوقاته خارج النافذة (يمكن أن تمتد النافذة عبر منتصف الليل — من 18:00 حتى 02:00). الكاشير غير مقيّد؛ الموظفون يسجلونه دائماً.',
  },
  specialRoom: { en: 'Special room', ar: 'الغرفة الخاصة' },
  goesRoom: { en: 'Goes to the special room', ar: 'يُرسل إلى الغرفة الخاصة' },
  requestBtn: { en: 'Show as a request button (QR)', ar: 'إظهاره كزر طلب (QR)' },
  hideMenu: { en: 'Hide from the menu', ar: 'إخفاؤه من القائمة' },
  complimentary: { en: 'Complimentary — never charged', ar: 'مجاني — لا يُحتسب أبداً' },
  roomHelpA: { en: 'Charcoal and the like.' },
  roomHelpB: { en: 'Complimentary', ar: 'مجاني' },
  roomHelpC: {
    en: 'means it appears on the ticket and is counted in the reports, but is never charged — the price above stays as the item’s real value. Untick it for anything the room actually sells.',
  },
  roomAuto: { en: 'Filed under “Special room” automatically — no category or course needed.', ar: 'يُصنَّف تلقائياً ضمن «الغرفة الخاصة» — لا حاجة لفئة أو مرحلة.' },
  roomAutoComp: { en: 'Complimentary: counted, never charged.', ar: 'مجاني: يُحتسب ولا يُحاسب عليه أبداً.' },
  createItem: { en: 'Create item', ar: 'إنشاء الصنف' },
  saveChanges: { en: 'Save changes', ar: 'حفظ التغييرات' },

  // Options & extras drawer
  optionsExtras: { en: 'Options & extras', ar: 'الخيارات والإضافات' },
  noGroups: { en: 'No option groups yet.', ar: 'لا توجد مجموعات خيارات بعد.' },
  required: { en: 'Required', ar: 'مطلوب' },
  optional: { en: 'Optional', ar: 'اختياري' },
  max: { en: 'Max', ar: 'الحد الأقصى' },
  inventory: { en: 'Inventory', ar: 'المخزون' },
  groupName: { en: 'Group name — e.g. Size', ar: 'اسم المجموعة — مثال: الحجم' },
  groupNameAr: { en: 'Group name (Arabic)', ar: 'اسم المجموعة بالعربية' },
  ownQty: { en: 'Each choice has its own quantity', ar: 'لكل خيار كمية خاصة به' },
  ownQtyHelp: {
    en: 'Puts a − / + on every choice, and each one counts as its own serving: Lemon 2 means two lemon drinks, added as their own line. The dish quantity below is hidden, because the choices now carry the amount, and “Max” counts the total. Use it for flavours and sizes; leave it off for add-ons like extra cheese, which belong on one dish rather than becoming separate ones.',
    ar: 'يضيف − / + على كل خيار، ويُحتسب كل واحد كطلب مستقل: «ليمون ٢» تعني مشروبين بالليمون يُضافان كسطر خاص بهما. تُخفى كمية الصنف بالأسفل لأن الخيارات صارت تحمل الكمية، و«الحد الأقصى» يحتسب المجموع. استخدمه للنكهات والأحجام؛ واتركه مغلقاً للإضافات مثل الجبن الإضافي التي تُضاف إلى الطبق نفسه لا أن تصبح أطباقاً منفصلة.',
  },
  choices: { en: 'Choices', ar: 'الخيارات' },
  choiceNamePh: { en: 'Name', ar: 'الاسم' },
  anotherChoice: { en: '+ Another choice' },
  needChoice: {
    en: 'Add at least one choice — a group with nothing in it shows the guest a heading they cannot answer.',
    ar: 'أضف خياراً واحداً على الأقل — المجموعة الفارغة تظهر للضيف كعنوان بلا خيارات.',
  },
  discard: { en: 'Discard', ar: 'تجاهل' },
  saveGroup: { en: 'Save group', ar: 'حفظ المجموعة' },
  addGroup: { en: 'Add option group', ar: 'إضافة مجموعة خيارات' },
  done: { en: 'Done', ar: 'تم' },
  ingredientPh: { en: 'Ingredient…', ar: 'المكوّن…' },
  typeToSearch: { en: 'Type to search…', ar: 'اكتب للبحث…' },
  qtyPh: { en: '±Qty' },
  addIngredient: { en: '+ Ingredient (− removes)' },
};

/** Fill a "%s" / "%n" template. */
export const fill = (txt, v) => txt.replace(/%[sn]/, v);

/** "20 items" in the app's plural forms (Arabic: 0 / 1 / 3–10 / 11–99 / other). */
export function itemCount(tx, n) {
  const m = n % 100;
  const key = n === 0 ? L.countZero : n === 1 ? L.countOne : m >= 3 && m <= 10 ? L.countFew : m >= 11 && m <= 99 ? L.countMany : L.countOther;
  return fill(tx(key), n);
}
