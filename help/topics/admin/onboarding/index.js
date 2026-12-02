import { lazy } from 'react';
import { L } from './labels.js';

const ROLES = ['restaurant_owner'];
const base = { app: 'admin', area: 'onboarding', route: '/onboarding', roles: ROLES };

export const area = {
  id: 'onboarding',
  title: { en: 'Setup guide', ar: 'دليل الإعداد' },
  description: {
    en: 'The Setup guide gets a new restaurant ready in six short steps: details, branches, tables, first menu, money and team.',
    ar: 'دليل الإعداد يجهّز المطعم الجديد في ست خطوات قصيرة: البيانات، والفروع، والطاولات، وأول قائمة، والأمور المالية، والفريق.',
  },
};

export const topics = [
  {
    ...base,
    id: 'admin.onboarding.welcome',
    icon: 'rocket',
    title: { en: 'Start the setup guide', ar: 'ابدأ دليل الإعداد' },
    subtitle: { en: 'Confirm your restaurant’s name, logo and details', ar: 'أكّد اسم مطعمك وشعاره وبياناته' },
    about: {
      en: 'The Setup guide walks you through getting ready to open. Open it any time from the sliders icon at the bottom of the menu.',
      ar: 'دليل الإعداد يرافقك حتى تجهّز مطعمك للافتتاح. افتحه في أي وقت من أيقونة الضبط أسفل القائمة.',
    },
    labels: { uploadLogo: L.uploadLogo, continue: L.continue },
    steps: [
      { frames: 90, en: 'The Setup guide gets your restaurant ready in six short steps.', ar: 'دليل الإعداد يجهّز مطعمك في ست خطوات قصيرة.' },
      { frames: 80, en: 'Tap {uploadLogo} to add your restaurant’s logo.', ar: 'اضغط {uploadLogo} لإضافة شعار مطعمك.' },
      { frames: 75, en: 'Check the name guests will see, in English and in Arabic.', ar: 'تأكّد من الاسم الذي سيراه الضيوف، بالإنجليزية وبالعربية.' },
      { frames: 100, en: 'Add your business email, phone number and location.', ar: 'أضف بريد العمل ورقم الهاتف والموقع.' },
      { frames: 90, en: 'Both numbers print on every bill. Leave VAT empty if not registered.', ar: 'الرقمان يُطبعان على كل فاتورة. اترك الرقم الضريبي فارغاً إن لم تكن مسجّلاً.' },
      { frames: 80, en: 'Tap {continue} to save and go to the next step.', ar: 'اضغط {continue} للحفظ والانتقال إلى الخطوة التالية.' },
    ],
    component: lazy(() => import('./welcome.jsx')),
  },
  {
    ...base,
    id: 'admin.onboarding.branches-tables',
    icon: 'table',
    title: { en: 'Add branches and tables', ar: 'إضافة الفروع والطاولات' },
    subtitle: { en: 'Steps 2 and 3 of the setup guide', ar: 'الخطوتان 2 و3 من دليل الإعداد' },
    about: {
      en: 'Add your other locations, then create the tables in your room. Each table gets its own QR code.',
      ar: 'أضف مواقعك الأخرى، ثم أنشئ طاولات صالتك. لكل طاولة رمز QR خاص بها.',
    },
    labels: { add: L.add, continue: L.continue, createTables: L.createTables },
    steps: [
      { frames: 80, en: 'Add each of your locations here, or skip if you have just one.', ar: 'أضف كل مواقعك هنا، أو تخطَّ الخطوة إن كان لديك موقع واحد.' },
      { frames: 90, en: 'Type the branch name and tap {add}.', ar: 'اكتب اسم الفرع واضغط {add}.' },
      { frames: 70, en: 'Tap {continue} when your branches are in.', ar: 'اضغط {continue} بعد إضافة فروعك.' },
      { frames: 90, en: 'Enter how many tables you have and the seats at each.', ar: 'أدخل عدد طاولاتك وعدد المقاعد في كل واحدة.' },
      { frames: 80, en: 'Tap {createTables}. Each table gets its own QR code.', ar: 'اضغط {createTables}. تحصل كل طاولة على رمز QR خاص.' },
    ],
    component: lazy(() => import('./branches-tables.jsx')),
  },
  {
    ...base,
    id: 'admin.onboarding.menu',
    icon: 'dish',
    title: { en: 'Build your first menu', ar: 'أنشئ قائمتك الأولى' },
    subtitle: { en: 'One category and three dishes to start', ar: 'فئة واحدة وثلاثة أطباق للبدء' },
    about: {
      en: 'Start the menu with one category and a few dishes, so guests see something when they scan.',
      ar: 'ابدأ القائمة بفئة واحدة وبعض الأطباق، ليجد الضيوف شيئاً عندما يمسحون الرمز.',
    },
    labels: { anotherDish: L.anotherDish, saveContinue: L.saveContinue },
    steps: [
      { frames: 80, en: 'Start your menu with one category and at least three dishes.', ar: 'ابدأ قائمتك بفئة واحدة وثلاثة أطباق على الأقل.' },
      { frames: 90, en: 'Name your first category, in English and in Arabic.', ar: 'اكتب اسم فئتك الأولى بالإنجليزية وبالعربية.' },
      { frames: 110, en: 'Type each dish name and its price.', ar: 'اكتب اسم كل طبق وسعره.' },
      { frames: 70, en: 'Tap {anotherDish} to add more dishes.', ar: 'اضغط {anotherDish} لإضافة أطباق أخرى.' },
      { frames: 80, en: 'Tap {saveContinue}. You can add the rest later in Menu.', ar: 'اضغط {saveContinue}. يمكنك إضافة الباقي لاحقاً من القائمة.' },
    ],
    component: lazy(() => import('./menu.jsx')),
  },
  {
    ...base,
    id: 'admin.onboarding.settings',
    icon: 'settings',
    title: { en: 'Set tax, service and QR payment', ar: 'الضريبة والخدمة والدفع عبر QR' },
    subtitle: { en: 'How money works on your bills', ar: 'كيف تظهر المبالغ على فواتيرك' },
    about: {
      en: 'Set the tax and service on your bills, choose when QR orders reach the kitchen, and set a manager passcode.',
      ar: 'حدّد الضريبة والخدمة على فواتيرك، واختر متى تصل طلبات QR إلى المطبخ، وعيّن رمز المدير.',
    },
    labels: { payFirst: L.payFirst, saveContinue: L.saveContinue },
    steps: [
      { frames: 80, en: 'Set your currency, tax and service charge for the bill.', ar: 'حدّد العملة والضريبة ورسوم الخدمة على الفاتورة.' },
      { frames: 80, en: 'Enter the tax and service percentages for your bills.', ar: 'أدخل نسبة الضريبة ونسبة الخدمة لفواتيرك.' },
      { frames: 80, en: 'Tap {payFirst} if guests must pay online before the kitchen starts.', ar: 'اضغط {payFirst} إذا أردت أن يدفع الضيف إلكترونياً قبل أن يبدأ المطبخ.' },
      { frames: 80, en: 'Set a manager passcode so cashiers can cancel started orders.', ar: 'عيّن رمز المدير ليستطيع الكاشير إلغاء طلب بدأ تحضيره.' },
      { frames: 75, en: 'Tap {saveContinue} to keep these settings.', ar: 'اضغط {saveContinue} لحفظ هذه الإعدادات.' },
    ],
    component: lazy(() => import('./settings.jsx')),
  },
  {
    ...base,
    id: 'admin.onboarding.team-finish',
    icon: 'team',
    title: { en: 'Invite your team and finish', ar: 'ادعُ فريقك وأنهِ الإعداد' },
    subtitle: { en: 'Add staff, then check what is left', ar: 'أضف الموظفين، ثم راجع ما تبقى' },
    about: {
      en: 'Invite a manager or servers, then see a checklist of what is done and what is still left.',
      ar: 'ادعُ مديراً أو موظفين، ثم شاهد قائمة بما أُنجز وما بقي.',
    },
    labels: { addTeamMember: L.addTeamMember, finishSetup: L.finishSetup, downloadQrs: L.downloadQrs },
    steps: [
      { frames: 80, en: 'Invite managers and servers now, or later from Team.', ar: 'ادعُ المديرين والموظفين الآن، أو لاحقاً من صفحة الفريق.' },
      { frames: 120, en: 'Enter their name, role, email and a temporary password.', ar: 'أدخل الاسم والدور والبريد وكلمة مرور مؤقتة.' },
      { frames: 75, en: 'Pick which outlet they can see.', ar: 'اختر الفرع الذي يمكنهم رؤيته.' },
      { frames: 75, en: 'Tap {addTeamMember}. They appear in the list with a tick.', ar: 'اضغط {addTeamMember}. يظهرون في القائمة بعلامة صح.' },
      { frames: 90, en: 'Tap {finishSetup} to see what is done and what is left.', ar: 'اضغط {finishSetup} لترى ما أُنجز وما بقي.' },
      { frames: 75, en: 'Tap {downloadQrs} to print them for your tables.', ar: 'اضغط {downloadQrs} ثم اطبعها وضعها على الطاولات.' },
    ],
    component: lazy(() => import('./team-finish.jsx')),
  },
];
