import { lazy } from 'react';
import { L } from './labels.js';

const ROLES = ['restaurant_owner']; // /expenses is owner-only
const base = { app: 'admin', area: 'expenses', route: '/expenses', roles: ROLES };

export const area = {
  id: 'expenses',
  title: { en: 'Expenses', ar: 'المصروفات' },
  description: {
    en: 'Expenses is where you record the restaurant’s bills, like rent, electricity and wages, mark them paid, and see the real profit after them.',
    ar: 'في المصروفات تسجّل فواتير المطعم مثل الإيجار والكهرباء والأجور، وتعلّمها كمدفوعة، وترى الربح الحقيقي بعدها.',
  },
};

export const topics = [
  {
    ...base,
    id: 'admin.expenses.add-bill',
    icon: 'receipt',
    title: { en: 'Adding a bill', ar: 'إضافة فاتورة' },
    subtitle: { en: 'Record rent, electricity or any running cost', ar: 'سجّل الإيجار أو الكهرباء أو أي مصروف تشغيلي' },
    about: {
      en: 'Record every bill the restaurant gets here, so the profit you see is the real one.',
      ar: 'سجّل هنا كل فاتورة تصل المطعم، ليكون الربح الذي تراه هو الربح الحقيقي.',
    },
    labels: { newExpense: L.newExpense, pending: L.fPending, attach: L.attach, saveExpense: L.saveExpense },
    steps: [
      { frames: 90, en: 'Expenses keeps your bills and shows your real profit after paying them.', ar: 'المصروفات تحفظ فواتيرك وتعرض ربحك الحقيقي بعد دفعها.' },
      { frames: 70, en: 'Tap {newExpense}.', ar: 'اضغط {newExpense}.' },
      { frames: 100, en: 'Pick a category and give the bill a clear title.', ar: 'اختر الفئة واكتب عنوانًا واضحًا للفاتورة.' },
      { frames: 100, en: 'Type the amount and the date the bill is due.', ar: 'اكتب المبلغ وتاريخ استحقاق الفاتورة.' },
      { frames: 80, en: 'If the bill has VAT, type the rate and say if the amount includes it.', ar: 'إذا كانت على الفاتورة ضريبة، اكتب نسبتها وحدّد هل المبلغ شامل لها.' },
      { frames: 90, en: 'Leave it {pending} if not paid yet. Use {attach} for a photo of it.', ar: 'اتركها {pending} إن لم تُدفع بعد. استخدم {attach} لإرفاق صورتها.' },
      { frames: 90, en: 'Tap {saveExpense}. A reference number is added for you.', ar: 'اضغط {saveExpense}. يُضاف رقم المرجع تلقائيًا.' },
    ],
    component: lazy(() => import('./add-bill.jsx')),
  },
  {
    ...base,
    id: 'admin.expenses.recurring',
    icon: 'replay',
    title: { en: 'Recurring bills', ar: 'الفواتير المتكررة' },
    subtitle: { en: 'Rent or salaries that come back every month', ar: 'إيجار أو رواتب تتكرر كل شهر' },
    about: {
      en: 'A recurring bill makes the next one for you, so rent and salaries are never forgotten.',
      ar: 'الفاتورة المتكررة تُنشئ الفاتورة التالية بنفسها، فلا يُنسى إيجار ولا راتب.',
    },
    labels: { newExpense: L.newExpense, recurringBill: L.recurringBill, saveExpense: L.saveExpense, auto: L.auto, recurring: L.recurring },
    steps: [
      { frames: 90, en: 'For a bill that comes back, like rent, tap {newExpense}.', ar: 'لفاتورة تتكرر مثل الإيجار، اضغط {newExpense}.' },
      { frames: 110, en: 'Fill in the category, title and amount as usual.', ar: 'املأ الفئة والعنوان والمبلغ كالمعتاد.' },
      { frames: 80, en: 'Tick {recurringBill}. The next bill will be made for you.', ar: 'فعّل {recurringBill}. ستُنشأ الفاتورة التالية تلقائيًا.' },
      { frames: 90, en: 'Choose how often it repeats and on which day of the month.', ar: 'اختر كم مرة تتكرر وفي أي يوم من الشهر.' },
      { frames: 90, en: 'Say if each bill pays for this period or for the one before.', ar: 'حدّد هل كل فاتورة تدفع عن هذه الفترة أم عن الفترة السابقة.' },
      { frames: 90, en: 'Tap {saveExpense}. Repeating bills show {auto} in the list.', ar: 'اضغط {saveExpense}. الفواتير المتكررة تظهر بعلامة {auto} في القائمة.' },
      { frames: 80, en: 'Tap {recurring} to see only the bills that repeat.', ar: 'اضغط {recurring} لترى الفواتير المتكررة فقط.' },
    ],
    component: lazy(() => import('./recurring.jsx')),
  },
  {
    ...base,
    id: 'admin.expenses.pay-dues',
    icon: 'card',
    title: { en: 'Paying dues', ar: 'دفع المستحقات' },
    subtitle: { en: 'Mark several bills paid in one go', ar: 'سجّل دفع عدة فواتير مرة واحدة' },
    about: {
      en: 'When you pay bills that are due, mark them here so they leave the dues and count in profit.',
      ar: 'عندما تدفع فواتير مستحقة، سجّلها هنا لتخرج من المستحقات وتُحسب في الربح.',
    },
    labels: { payDues: L.payDues, paidBy: L.paidBy, pay: L.pay, paid: L.fPaid },
    steps: [
      { frames: 90, en: 'This banner shows bills that are due or late and not paid yet.', ar: 'هذا الشريط يعرض الفواتير المستحقة أو المتأخرة التي لم تُدفع بعد.' },
      { frames: 70, en: 'Tap {payDues} to see them all in one list.', ar: 'اضغط {payDues} لتراها كلها في قائمة واحدة.' },
      { frames: 80, en: 'Untick any bill you are not paying now.', ar: 'أزل العلامة عن أي فاتورة لن تدفعها الآن.' },
      { frames: 100, en: 'Check the payment date, then choose how you paid under {paidBy}.', ar: 'تأكد من تاريخ الدفع، ثم اختر كيف دفعت من {paidBy}.' },
      { frames: 120, en: 'Tap {pay}. The bills turn {paid} and leave the dues.', ar: 'اضغط {pay}. تصبح الفواتير {paid} وتخرج من المستحقات.' },
      { frames: 80, en: 'To pay just one bill, use the button on its own row.', ar: 'لدفع فاتورة واحدة فقط، استخدم الزر في صفّها.' },
    ],
    component: lazy(() => import('./pay-dues.jsx')),
  },
  {
    ...base,
    id: 'admin.expenses.profit',
    icon: 'chart',
    title: { en: 'Profit and loss', ar: 'الأرباح والخسائر' },
    subtitle: { en: 'See what is really left after food, wages and bills', ar: 'اعرف ما يتبقى فعلًا بعد الطعام والأجور والفواتير' },
    about: {
      en: 'The profit panel takes your sales and removes food cost, wages and paid bills, so you see the true profit.',
      ar: 'لوحة الربح تأخذ مبيعاتك وتطرح منها تكلفة الطعام والأجور والفواتير المدفوعة، لترى الربح الحقيقي.',
    },
    labels: { netProfit: L.netProfit, duesToPay: L.duesToPay, profitOnce: L.profitOnce },
    steps: [
      { frames: 80, en: 'This panel shows what the restaurant really earned between two dates.', ar: 'هذه اللوحة تعرض ما ربحه المطعم فعلًا بين تاريخين.' },
      { frames: 90, en: 'Pick the first day of the period you want to check.', ar: 'اختر أول يوم في الفترة التي تريد مراجعتها.' },
      { frames: 100, en: 'Sales minus the cost of food (COGS) gives the gross profit.', ar: 'المبيعات ناقص تكلفة الطعام تعطي إجمالي الربح.' },
      { frames: 80, en: 'Then wages and the bills you paid are taken off.', ar: 'ثم تُطرح الأجور والفواتير التي دفعتها.' },
      { frames: 80, en: '{netProfit} is what is left. Green means you made money.', ar: '{netProfit} هو ما يتبقى. اللون الأخضر يعني أنك ربحت.' },
      { frames: 100, en: '{duesToPay} are unpaid bills; {profitOnce} is your profit after them.', ar: '{duesToPay} فواتير لم تُدفع بعد، و{profitOnce} هو ربحك بعد دفعها.' },
    ],
    component: lazy(() => import('./profit.jsx')),
  },
  {
    ...base,
    id: 'admin.expenses.analytics',
    icon: 'stock',
    title: { en: 'Expense analytics', ar: 'تحليلات المصروفات' },
    subtitle: { en: 'See which costs are the biggest', ar: 'اعرف أي التكاليف هي الأكبر' },
    about: {
      en: 'Analytics shows where your money goes, by category and by day, for the dates you picked.',
      ar: 'التحليلات تعرض أين تذهب أموالك، حسب الفئة وحسب اليوم، للتواريخ التي اخترتها.',
    },
    labels: { analytics: L.analytics, whereMoney: L.whereMoney, spendByDay: L.spendByDay, hideAnalytics: L.hideAnalytics },
    steps: [
      { frames: 90, en: 'Tap {analytics} to see where your money goes.', ar: 'اضغط {analytics} لترى أين تذهب أموالك.' },
      { frames: 90, en: '{whereMoney} lists each cost and its share of all your bills.', ar: '{whereMoney} تعرض كل تكلفة ونصيبها من مجموع فواتيرك.' },
      { frames: 80, en: '{spendByDay} shows how much you paid out on each day.', ar: '{spendByDay} يعرض ما دفعته في كل يوم.' },
      { frames: 90, en: 'Below it: the daily average, the biggest cost and the VAT in these bills.', ar: 'وتحته: المتوسط اليومي، وأكبر تكلفة، والضريبة في هذه الفواتير.' },
      { frames: 70, en: 'Tap {hideAnalytics} to close the panel.', ar: 'اضغط {hideAnalytics} لإغلاق اللوحة.' },
    ],
    component: lazy(() => import('./analytics.jsx')),
  },
  {
    ...base,
    id: 'admin.expenses.categories',
    icon: 'tag',
    title: { en: 'Expense categories', ar: 'فئات المصروفات' },
    subtitle: { en: 'Add your own groups and mark wage lines', ar: 'أضف فئاتك وحدّد فئات الأجور' },
    about: {
      en: 'Categories sort your bills into groups like rent or electricity, so you can see what costs the most.',
      ar: 'الفئات ترتّب فواتيرك في مجموعات مثل الإيجار أو الكهرباء، لتعرف ما يكلّف أكثر.',
    },
    labels: { categories: L.categories, labour: L.labour, add: L.add, retire: L.retire },
    steps: [
      { frames: 90, en: 'Tap {categories} to see the groups your bills are sorted into.', ar: 'اضغط {categories} لترى المجموعات التي تُرتَّب فيها فواتيرك.' },
      { frames: 80, en: 'The usual categories are ready, each with its number of bills.', ar: 'الفئات المعتادة جاهزة، ومع كل فئة عدد فواتيرها.' },
      { frames: 90, en: '{labour} makes a category count as wages in your profit, like Payroll.', ar: '{labour} يجعل الفئة تُحسب كأجور في ربحك، مثل Payroll.' },
      { frames: 100, en: 'Type a new name, then tap {add}.', ar: 'اكتب اسمًا جديدًا، ثم اضغط {add}.' },
      { frames: 80, en: 'Tap {retire} to hide a category you no longer use.', ar: 'اضغط {retire} لإخفاء فئة لم تعد تستخدمها.' },
    ],
    component: lazy(() => import('./categories.jsx')),
  },
  {
    ...base,
    id: 'admin.expenses.filters',
    icon: 'report',
    title: { en: 'Finding and editing bills', ar: 'البحث عن الفواتير وتعديلها' },
    subtitle: { en: 'Filter, search, export and fix a bill', ar: 'صفِّ وابحث وصدّر وصحّح فاتورة' },
    about: {
      en: 'The bills list holds every bill in your dates. Filter it, export it, or open a bill to fix it.',
      ar: 'قائمة الفواتير تضم كل فاتورة في التواريخ التي اخترتها. صفِّها أو صدّرها أو افتح فاتورة لتصحيحها.',
    },
    labels: {
      overdue: L.fOverdue, all: L.fAll, exportCsv: L.exportCsv, exportPdf: L.exportPdf,
      edit: L.edit, saveExpense: L.saveExpense, deleteExpense: L.deleteExpense,
    },
    steps: [
      { frames: 80, en: 'The list shows every bill between the two dates at the top.', ar: 'القائمة تعرض كل فاتورة بين التاريخين في الأعلى.' },
      { frames: 80, en: 'Tap {overdue} to see only the bills that are late.', ar: 'اضغط {overdue} لترى الفواتير المتأخرة فقط.' },
      { frames: 100, en: 'Tap {all} again, then search by name, vendor or reference.', ar: 'اضغط {all} مرة أخرى، ثم ابحث بالاسم أو المورّد أو المرجع.' },
      { frames: 90, en: 'The category and payment boxes narrow the list the same way.', ar: 'مربعا الفئة وطريقة الدفع يضيّقان القائمة بنفس الطريقة.' },
      { frames: 90, en: '{exportCsv} or {exportPdf} saves the list you see for your accountant.', ar: '{exportCsv} أو {exportPdf} يحفظ القائمة المعروضة لمحاسبك.' },
      { frames: 90, en: 'Tap {edit} on a bill to change it or fix a mistake.', ar: 'اضغط {edit} على فاتورة لتغييرها أو تصحيح خطأ.' },
      { frames: 90, en: 'Change what you need and tap {saveExpense}. {deleteExpense} removes it.', ar: 'غيّر ما تحتاجه واضغط {saveExpense}. {deleteExpense} يحذفها.' },
    ],
    component: lazy(() => import('./filters.jsx')),
  },
];
