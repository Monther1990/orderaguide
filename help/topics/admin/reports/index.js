import { lazy } from 'react';
import { L } from './labels.js';

const base = { app: 'admin', area: 'reports', route: '/reports', roles: ['restaurant_owner', 'branch_manager'] };

export const area = {
  id: 'reports',
  title: { en: 'Reporting System', ar: 'نظام التقارير' },
  description: {
    en: 'The Reporting System is the library of ready-made reports for sales, tax, stock, staff and money. Read them on screen, export them, or build your own.',
    ar: 'نظام التقارير هو مكتبة التقارير الجاهزة للمبيعات والضريبة والمخزون والفريق والمال. اقرأها على الشاشة، أو صدّرها، أو أنشئ تقريرك الخاص.',
  },
};

export const topics = [
  {
    ...base,
    id: 'admin.reports.find-and-read',
    icon: 'report',
    title: { en: 'Finding a report', ar: 'البحث عن تقرير' },
    subtitle: { en: 'Search the library and open any report', ar: 'ابحث في المكتبة وافتح أي تقرير' },
    about: {
      en: 'The Reporting System holds every ready-made report. Find one, read it on screen and change its dates.',
      ar: 'نظام التقارير يضم كل التقارير الجاهزة. ابحث عن تقرير، واقرأه على الشاشة، وغيّر تواريخه.',
    },
    labels: { allReports: L.allReports },
    steps: [
      { frames: 80, en: 'The Reporting System holds every ready-made report, grouped by topic.', ar: 'نظام التقارير يضم كل التقارير الجاهزة، مرتبة حسب الموضوع.' },
      { frames: 80, en: 'Type a word like “vat” in the search box to find a report fast.', ar: 'اكتب كلمة مثل «vat» في مربع البحث لتجد التقرير بسرعة.' },
      { frames: 70, en: 'Tap the report you want, or press Enter to open the first one.', ar: 'اضغط على التقرير الذي تريده، أو اضغط Enter لفتح الأول.' },
      { frames: 80, en: 'The report shows the last 30 days until you change the dates.', ar: 'يعرض التقرير آخر 30 يومًا حتى تغيّر التواريخ.' },
      { frames: 90, en: 'Tap a date to cover the period you need.', ar: 'اضغط على التاريخ لتختار الفترة التي تحتاجها.' },
      { frames: 70, en: 'Tap {allReports} to go back to the library.', ar: 'اضغط {allReports} للعودة إلى المكتبة.' },
    ],
    component: lazy(() => import('./find-and-read.jsx')),
  },
  {
    ...base,
    id: 'admin.reports.export',
    icon: 'orders',
    title: { en: 'Exporting PDF or CSV', ar: 'التصدير إلى PDF أو CSV' },
    subtitle: { en: 'Send the numbers to your accountant', ar: 'أرسل الأرقام إلى محاسبك' },
    about: {
      en: 'Every report can be saved as a PDF to print, or as a CSV file to open in Excel.',
      ar: 'كل تقرير يمكن حفظه كملف PDF للطباعة، أو كملف CSV لفتحه في Excel.',
    },
    labels: { exportPdf: L.exportPdf, exportCsv: L.exportCsv },
    steps: [
      { frames: 80, en: 'Open any report from the library. Here: the daily sales report.', ar: 'افتح أي تقرير من المكتبة. هنا: تقرير المبيعات اليومية.' },
      { frames: 80, en: 'The search box finds one bill, order or kitchen ticket in the report.', ar: 'مربع البحث يجد فاتورة أو طلبًا أو تذكرة مطبخ داخل التقرير.' },
      { frames: 90, en: 'Show more rows on each page if you need them.', ar: 'اعرض صفوفًا أكثر في كل صفحة إذا احتجت.' },
      { frames: 70, en: 'Tap {exportPdf} for a copy you can print or send.', ar: 'اضغط {exportPdf} لنسخة تطبعها أو ترسلها.' },
      { frames: 70, en: 'Tap {exportCsv} to open the numbers in Excel.', ar: 'اضغط {exportCsv} لفتح الأرقام في Excel.' },
    ],
    component: lazy(() => import('./export.jsx')),
  },
  {
    ...base,
    id: 'admin.reports.custom-builder',
    icon: 'adjust',
    title: { en: 'Custom report builder', ar: 'منشئ التقارير المخصصة' },
    subtitle: { en: 'Pick data, columns, filters and a chart', ar: 'اختر البيانات والأعمدة والتصفية وطريقة العرض' },
    about: {
      en: 'When no ready-made report fits, build your own in four steps and save it.',
      ar: 'إذا لم يناسبك أي تقرير جاهز، أنشئ تقريرك بنفسك في أربع خطوات واحفظه.',
    },
    labels: { next: L.nextArrow, build: L.build, saveReport: L.saveReport },
    steps: [
      { frames: 80, en: 'The Custom Report Builder makes your own report in four steps.', ar: 'منشئ التقارير المخصصة يصنع تقريرك الخاص في أربع خطوات.' },
      { frames: 80, en: 'Choose what the report is about, then tap {next}.', ar: 'اختر موضوع التقرير، ثم اضغط {next}.' },
      { frames: 90, en: 'Tap + to add the columns you want, then {next} again.', ar: 'اضغط + لإضافة الأعمدة التي تريدها، ثم {next} مرة أخرى.' },
      { frames: 80, en: 'Pick the dates and add a condition if you need one.', ar: 'اختر التواريخ وأضف شرطًا إن احتجت.' },
      { frames: 90, en: 'Group the rows if you like, and choose a table or a chart.', ar: 'اجمع الصفوف إن أردت، واختر جدولًا أو رسمًا.' },
      { frames: 80, en: 'Tap {build}. The results appear below.', ar: 'اضغط {build}. تظهر النتائج في الأسفل.' },
      { frames: 90, en: 'Type a name and tap {saveReport} to keep it for next time.', ar: 'اكتب اسمًا واضغط {saveReport} لتحتفظ به للمرة القادمة.' },
    ],
    component: lazy(() => import('./custom-builder.jsx')),
  },
  {
    ...base,
    id: 'admin.reports.invoice-integrity',
    icon: 'clipboard',
    title: { en: 'Invoice integrity check', ar: 'فحص سلامة الفواتير' },
    subtitle: { en: 'Prove every bill is intact and none is missing', ar: 'تأكد أن كل فاتورة سليمة ولا رقم ناقص' },
    about: {
      en: 'This check proves that no bill was changed after it was issued and no invoice number was skipped.',
      ar: 'هذا الفحص يثبت أنه لم تُعدَّل أي فاتورة بعد إصدارها، ولم يُتخطَّ أي رقم فاتورة.',
    },
    labels: { intact: L.stIntact, skipped: L.stSkipped, view: L.viewBtn, close: L.close },
    steps: [
      { frames: 90, en: 'Open Invoice Integrity Check: it proves no bill was changed later.', ar: 'افتح فحص سلامة الفواتير: يثبت أنه لم تُعدَّل أي فاتورة لاحقًا.' },
      { frames: 80, en: '{intact} means the bill is exactly as it was when issued.', ar: '{intact} تعني أن الفاتورة كما صدرت تمامًا.' },
      { frames: 80, en: '{skipped} marks a missing invoice number you should look into.', ar: '{skipped} تعني رقم فاتورة ناقصًا يجب أن تتحقق منه.' },
      { frames: 80, en: 'Tap {view} to open the bill and its verification code.', ar: 'اضغط {view} لفتح الفاتورة ورمز التحقق.' },
      { frames: 80, en: 'A green tick means the invoice is unchanged since it was issued.', ar: 'العلامة الخضراء تعني أن الفاتورة لم تتغير منذ إصدارها.' },
      { frames: 70, en: 'Tap {close} to go back to the list.', ar: 'اضغط {close} للعودة إلى القائمة.' },
    ],
    component: lazy(() => import('./invoice-integrity.jsx')),
  },
];
