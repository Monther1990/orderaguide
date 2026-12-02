// Setup guide (/onboarding) screen text, copied from the live app (EN) with the app's own Arabic
// (research/i18n/admin-en-ar.json). A missing `ar` falls back to English.
export const L = {
  stepNames: [
    { en: 'Welcome', ar: 'أهلاً بك' }, { en: 'Branches', ar: 'الفروع' }, { en: 'Tables', ar: 'الطاولات' },
    { en: 'Menu', ar: 'القائمة' }, { en: 'Settings', ar: 'الإعدادات' }, { en: 'Team', ar: 'الفريق' },
  ],
  skip: { en: 'Skip for now', ar: 'تخطَّ الآن' },
  back: { en: 'Back', ar: 'رجوع' },
  continue: { en: 'Continue', ar: 'متابعة' },

  // 1 Welcome
  welcome: { en: 'Welcome, Maha', ar: 'أهلاً بك يا مها' },
  welcomeBlurb: { en: 'Let’s set up your restaurant. First, confirm the name guests will see and add your logo.', ar: 'لنجهّز مطعمك. أولاً، أكّد الاسم الذي سيراه الضيوف وأضف شعارك.' },
  uploadLogo: { en: 'Upload logo', ar: 'رفع الشعار' },
  uploading: { en: 'Uploading…', ar: 'جارٍ الرفع…' },
  logoUploaded: { en: 'Logo uploaded.', ar: 'تم رفع الشعار.' },
  restaurantName: { en: 'Restaurant name', ar: 'اسم المطعم' },
  nameArabic: { en: 'Name (Arabic)', ar: 'الاسم (بالعربية)' },
  businessEmail: { en: 'Business email', ar: 'البريد الإلكتروني للعمل' },
  emailPh: { en: 'hello@yourplace.com', ar: 'hello@yourplace.com' },
  contactNumber: { en: 'Contact number', ar: 'رقم التواصل' },
  phonePh: { en: '+968 9xxx xxxx', ar: '+968 9xxx xxxx' },
  location: { en: 'Location', ar: 'الموقع' },
  crNumber: { en: 'C.R number', ar: 'رقم السجل التجاري' },
  vatNumber: { en: 'VAT number', ar: 'الرقم الضريبي' },
  regHint: {
    en: 'Both print on every bill. The C.R identifies your business; the VAT number is what makes a tax invoice a valid one — leave it empty if you are not VAT-registered and it simply will not be printed.',
    ar: 'كلاهما يُطبع على كل فاتورة. السجل التجاري يعرّف نشاطك، والرقم الضريبي هو ما يجعل الفاتورة الضريبية صحيحة — اتركه فارغاً إن لم تكن مسجّلاً في ضريبة القيمة المضافة ولن يُطبع.',
  },

  // 2 Branches
  branchesTitle: { en: 'Branches', ar: 'الفروع' },
  branchesBlurb: { en: 'Have more than one location? Add them here. Running a single restaurant? Skip this step.', ar: 'لديك أكثر من موقع؟ أضفها هنا. مطعم واحد فقط؟ تخطَّ هذه الخطوة.' },
  branchName: { en: 'Branch name', ar: 'اسم الفرع' },
  branchNamePh: { en: 'e.g. Mutrah Corniche', ar: 'مثال: كورنيش مطرح' },
  add: { en: 'Add', ar: 'إضافة' },
  branchAdded: { en: 'Branch added.', ar: 'أُضيف الفرع.' },

  // 3 Tables
  tablesTitle: { en: 'Tables & QR codes', ar: 'الطاولات ورموز QR' },
  tablesBlurb: { en: 'We’ll generate a table for each seat in your floor — each gets its own QR code for guests to scan.', ar: 'سننشئ طاولة لكل مقعد في صالتك — لكل واحدة رمز QR خاص يمسحه الضيوف.' },
  howManyTables: { en: 'How many tables?', ar: 'كم عدد الطاولات؟' },
  namePrefix: { en: 'Name prefix', ar: 'بادئة الاسم' },
  seatsEach: { en: 'Seats each', ar: 'المقاعد لكل طاولة' },
  preview: { en: 'Preview:', ar: 'معاينة:' },
  createTables: { en: 'Create tables', ar: 'إنشاء الطاولات' },

  // 4 Menu
  menuTitle: { en: 'Your first menu', ar: 'قائمتك الأولى' },
  menuBlurb: { en: 'Create one category and at least three dishes to get going — you can build out the full menu later.', ar: 'أنشئ فئة واحدة وثلاثة أطباق على الأقل للبدء — يمكنك بناء القائمة كاملة لاحقاً.' },
  category: { en: 'Category', ar: 'الفئة' },
  categoryPh: { en: 'e.g. Mains', ar: 'مثال: الأطباق الرئيسية' },
  categoryAr: { en: 'Category (Arabic)', ar: 'الفئة (بالعربية)' },
  dishes: { en: 'Dishes', ar: 'الأطباق' },
  dishN: { en: 'Dish', ar: 'الطبق' },
  anotherDish: { en: '+ Another dish', ar: '+ طبق آخر' },
  saveContinue: { en: 'Save & continue', ar: 'حفظ ومتابعة' },
  added3: { en: 'Added 3 dishes.', ar: 'أُضيف 3 من الأطباق.' },

  // 5 Settings
  moneyTitle: { en: 'Money matters', ar: 'الأمور المالية' },
  moneyBlurb: { en: 'Confirm your currency and how tax, service charge and tips appear on the bill.', ar: 'أكّد عملتك وكيف تظهر الضريبة ورسوم الخدمة والإكرامية على الفاتورة.' },
  currency: { en: 'Currency', ar: 'العملة' },
  taxPct: { en: 'Tax %', ar: 'الضريبة %' },
  servicePct: { en: 'Service %', ar: 'الخدمة %' },
  allowTips: { en: 'Allow tips', ar: 'السماح بالإكراميات' },
  qrQuestion: { en: 'When guests order from the QR menu', ar: 'عندما يطلب الضيوف من قائمة QR' },
  sendStraight: { en: 'Send to the kitchen straight away', ar: 'الإرسال إلى المطبخ فوراً' },
  sendStraightBody: { en: 'Guests pay at the end — at the counter or on their phone. Best for dine-in restaurants.', ar: 'يدفع الضيوف في النهاية — عند الكاشير أو من هواتفهم. الأنسب لمطاعم الجلوس.' },
  payFirst: { en: 'Take payment first', ar: 'استلام الدفع أولاً' },
  payFirstBody: { en: 'The order waits until the guest has paid online, then goes to the kitchen automatically. Guests who’d rather pay a waiter can call one over.', ar: 'ينتظر الطلب حتى يدفع الضيف إلكترونياً ثم يُرسل إلى المطبخ تلقائياً. ومن يفضّل الدفع للنادل يمكنه مناداته.' },
  managerPasscode: { en: 'Manager passcode', ar: 'رمز المدير' },
  digits46: { en: '4–6 digits', ar: '4–6 أرقام' },
  pinPh: { en: 'e.g. 4417', ar: 'مثال: 4417' },
  pinHint: {
    en: 'Your cashiers need this to cancel an order the kitchen has already started. Without it, only you and your branch managers can. Keep it to yourself — every use is recorded against the person who entered it.',
    ar: 'يحتاج الكاشير هذا الرمز لإلغاء طلب بدأ المطبخ تحضيره. بدونه، أنت ومديرو الفروع فقط يمكنكم ذلك. احتفظ به لنفسك — كل استخدام يُسجَّل باسم من أدخله.',
  },
  settingsSaved: { en: 'Settings saved.', ar: 'حُفظت الإعدادات.' },

  // 6 Team
  teamTitle: { en: 'Your team', ar: 'فريقك' },
  teamBlurb: { en: 'Invite a branch manager or servers. They’ll sign in with the email and password you set. You can do this later, too.', ar: 'ادعُ مدير فرع أو موظفين. سيسجلون الدخول بالبريد وكلمة المرور التي تحددها. يمكنك فعل ذلك لاحقاً أيضاً.' },
  name: { en: 'Name', ar: 'الاسم' },
  role: { en: 'Role', ar: 'الدور' },
  roleManager: { en: 'Branch manager', ar: 'مدير فرع' },
  roleStaff: { en: 'Server / staff', ar: 'نادل / موظف' },
  email: { en: 'Email', ar: 'البريد الإلكتروني' },
  tempPassword: { en: 'Temp password (min 8)', ar: 'كلمة مرور مؤقتة (8 على الأقل)' },
  whichOutlet: { en: 'Which outlet?', ar: 'أي فرع؟' },
  allOutlets: { en: 'All outlets', ar: 'كل الفروع' },
  allOutletsHint: { en: 'They’ll see every outlet’s tables, orders and reports. Pick one to keep them to a single outlet.', ar: 'سيرون طاولات وطلبات وتقارير كل الفروع. اختر فرعاً واحداً لقصرهم عليه.' },
  addTeamMember: { en: 'Add team member', ar: 'إضافة عضو للفريق' },
  teamAdded: { en: 'Team member added.', ar: 'أُضيف عضو الفريق.' },
  finishSetup: { en: 'Finish setup', ar: 'إنهاء الإعداد' },
  skipFinish: { en: 'Skip & finish', ar: 'تخطَّ وأنهِ' },

  // Finish
  ready: { en: 'You’re ready to open', ar: 'أنت جاهز للافتتاح' },
  readyBody: { en: 'Your restaurant is set up. Print your table QR codes, place them on the floor, and start taking orders.', ar: 'مطعمك جاهز. اطبع رموز QR للطاولات وضعها في الصالة وابدأ باستقبال الطلبات.' },
  dishesOnMenu: { en: '3 dish(es) on the menu', ar: '3 من الأطباق في القائمة' },
  tablesWithQr: { en: '10 table(s) with QR codes', ar: '10 من الطاولات برموز QR' },
  pinSet: { en: 'Manager passcode set', ar: 'تم تعيين رمز المدير' },
  teamInvited: { en: '1 team member(s) invited', ar: 'تمت دعوة 1 من أعضاء الفريق' },
  downloadQrs: { en: 'Download your table QRs', ar: 'نزّل رموز QR لطاولاتك' },
  goDashboard: { en: 'Go to the dashboard', ar: 'الذهاب إلى لوحة التحكم' },
};
