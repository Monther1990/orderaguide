import { lazy } from 'react';
import { L } from './labels.js';

const ROLES = ['restaurant_owner', 'branch_manager'];

export const area = {
  id: 'refunds',
  title: { en: 'Refunds', ar: 'المبالغ المستردة' },
  description: {
    en: 'Refunds is where you give money back for a paid order, in full or in part. A manager approves each request and an official credit note is issued.',
    ar: 'هنا تُرجع المال عن طلب مدفوع، كاملًا أو جزءًا منه. يوافق المدير على كل طلب، فيصدر إشعار دائن رسمي.',
  },
};

export const topics = [
  {
    id: 'admin.refunds.list',
    app: 'admin',
    area: 'refunds',
    route: '/refunds',
    icon: 'refund',
    title: { en: 'The refunds list', ar: 'قائمة المرتجعات' },
    subtitle: { en: 'See every refund and filter by status', ar: 'اعرض كل المرتجعات وصفّها حسب الحالة' },
    about: {
      en: 'Every refund request lands in this list with its amount, reason and status, so you always know what was given back.',
      ar: 'كل طلب استرداد يظهر في هذه القائمة مع مبلغه وسببه وحالته، فتعرف دائمًا ما الذي أُرجع.',
    },
    labels: { full: L.full, partial: L.partial, processed: L.processed, pending: L.pending, rejected: L.rejected, all: L.fAll },
    steps: [
      { frames: 90, en: 'Refunds lists every money-back request for a paid order, with its credit note.', ar: 'صفحة المبالغ المستردة تعرض كل طلب لإرجاع المال عن طلب مدفوع، مع إشعار الدائن الخاص به.' },
      { frames: 90, en: 'Each row shows the order, the amount, {full} or {partial}, and the reason.', ar: 'كل صف يعرض الطلب والمبلغ، {full} أو {partial}، والسبب.' },
      { frames: 90, en: 'The status shows where it stands. {processed} ones carry a credit-note number.', ar: 'الحالة تبيّن أين وصل الطلب. الطلبات {processed} يظهر تحتها رقم إشعار الدائن.' },
      { frames: 80, en: 'Tap {pending} to see requests still waiting for a manager.', ar: 'اضغط {pending} لترى الطلبات التي ما زالت تنتظر المدير.' },
      { frames: 80, en: 'Tap {rejected} to see the requests that were refused.', ar: 'اضغط {rejected} لترى الطلبات التي رُفضت.' },
      { frames: 70, en: 'Tap {all} to see every refund again.', ar: 'اضغط {all} لترى كل المرتجعات من جديد.' },
    ],
    component: lazy(() => import('./list.jsx')),
    roles: ROLES,
  },
  {
    id: 'admin.refunds.request',
    app: 'admin',
    area: 'refunds',
    route: '/refunds',
    icon: 'refund',
    title: { en: 'Requesting a refund', ar: 'طلب استرداد' },
    subtitle: { en: 'Give money back for a whole order or one dish', ar: 'أرجع المال عن الطلب كله أو عن طبق واحد' },
    about: {
      en: 'When a guest must get money back, request the refund here with the reason. It then waits for a manager to approve it.',
      ar: 'عندما يستحق الضيف استرجاع ماله، اطلب الاسترداد هنا مع السبب. بعدها ينتظر موافقة المدير.',
    },
    labels: { newRefund: L.newRefund, paidOrder: L.paidOrder, full: L.full, partial: L.partial, requestRefund: L.requestRefund, pending: L.pending },
    steps: [
      { frames: 90, en: 'Use a refund to give money back for a paid order: the whole bill or part of it.', ar: 'استخدم الاسترداد لإرجاع المال عن طلب مدفوع: الفاتورة كلها أو جزء منها.' },
      { frames: 70, en: 'Tap {newRefund}.', ar: 'اضغط {newRefund}.' },
      { frames: 90, en: 'Open {paidOrder}, type the order number or KOT, and pick the order.', ar: 'افتح {paidOrder}، واكتب رقم الطلب أو رقم KOT، ثم اختر الطلب.' },
      { frames: 80, en: 'Choose {full} for the whole bill, or {partial} for part of it.', ar: 'اختر {full} للفاتورة كلها، أو {partial} لجزء منها.' },
      { frames: 70, en: 'For a part refund, type the amount to give back.', ar: 'في الاسترداد الجزئي، اكتب المبلغ الذي سيُرجع.' },
      { frames: 80, en: 'Write the reason. It stays on the record.', ar: 'اكتب السبب. يبقى محفوظًا في السجل.' },
      { frames: 100, en: 'Tap {requestRefund}. It waits as {pending} until a manager approves it.', ar: 'اضغط {requestRefund}. يبقى {pending} حتى يوافق عليه المدير.' },
    ],
    component: lazy(() => import('./request.jsx')),
    roles: ROLES,
  },
  {
    id: 'admin.refunds.approve',
    app: 'admin',
    area: 'refunds',
    route: '/refunds',
    icon: 'refund',
    title: { en: 'Approve or reject a refund', ar: 'الموافقة على استرداد أو رفضه' },
    subtitle: { en: 'Answer waiting requests and issue the credit note', ar: 'ردّ على الطلبات المنتظرة وأصدر إشعار الدائن' },
    about: {
      en: 'A manager checks each waiting refund. Approving it issues the credit note; rejecting it keeps the money and records why.',
      ar: 'يراجع المدير كل استرداد منتظر. الموافقة تُصدر إشعار الدائن، والرفض يُبقي المال ويسجّل السبب.',
    },
    labels: { pending: L.pending, approve: L.approve, reject: L.reject, all: L.fAll, processed: L.processed, rejected: L.rejected },
    steps: [
      { frames: 80, en: 'Tap {pending} to see the refunds waiting for your answer.', ar: 'اضغط {pending} لترى المرتجعات التي تنتظر ردّك.' },
      { frames: 90, en: 'Each one shows {approve} and {reject}. Check the amount and the reason first.', ar: 'لكل طلب زرّا {approve} و{reject}. راجع المبلغ والسبب أولًا.' },
      { frames: 100, en: 'Tap {approve}. The credit note is issued straight away.', ar: 'اضغط {approve}. يصدر إشعار الدائن فورًا.' },
      { frames: 80, en: 'To refuse one, tap {reject}.', ar: 'لرفض طلب، اضغط {reject}.' },
      { frames: 80, en: 'Type why. The reason is kept with the request.', ar: 'اكتب السبب. يُحفظ السبب مع الطلب.' },
      { frames: 100, en: 'Tap {reject} to confirm. No money goes back to the guest.', ar: 'اضغط {reject} للتأكيد. لا يُرجع أي مبلغ للضيف.' },
      { frames: 90, en: 'Tap {all}: one is now {processed}, the other {rejected}.', ar: 'اضغط {all}: الأول أصبح {processed} والآخر {rejected}.' },
    ],
    component: lazy(() => import('./approve.jsx')),
    roles: ROLES,
  },
  {
    id: 'admin.refunds.creditnote',
    app: 'admin',
    area: 'refunds',
    route: '/refunds',
    icon: 'report',
    title: { en: 'Printing a credit note', ar: 'طباعة إشعار الدائن' },
    subtitle: { en: 'Hand the guest an official copy', ar: 'أعطِ الضيف نسخة رسمية' },
    about: {
      en: 'Every approved refund has a credit note. It is the official paper that lowers the original tax invoice.',
      ar: 'لكل استرداد تمت الموافقة عليه إشعار دائن. وهو الورقة الرسمية التي تخفّض الفاتورة الضريبية الأصلية.',
    },
    labels: { processed: L.processed, printCn: L.printCn },
    steps: [
      { frames: 80, en: 'Tap {processed} to see the refunds that were approved.', ar: 'اضغط {processed} لترى المرتجعات التي تمت الموافقة عليها.' },
      { frames: 90, en: 'Under the status is the credit-note number. It lowers the original invoice.', ar: 'تحت الحالة رقم إشعار الدائن. هذا الإشعار يخفّض الفاتورة الأصلية.' },
      { frames: 80, en: 'Tap {printCn} to print a copy for the guest or your files.', ar: 'اضغط {printCn} لطباعة نسخة للضيف أو لملفاتك.' },
      { frames: 100, en: 'The print window shows the credit note in Arabic and English, with the invoice.', ar: 'تظهر نافذة الطباعة بإشعار الدائن بالعربية والإنجليزية، مع رقم الفاتورة الأصلية.' },
      { frames: 90, en: 'It shows the amount before VAT, the VAT and the total refunded.', ar: 'ويظهر فيه المبلغ قبل الضريبة، والضريبة، وإجمالي المبلغ المسترد.' },
    ],
    component: lazy(() => import('./creditnote.jsx')),
    roles: ROLES,
  },
];
