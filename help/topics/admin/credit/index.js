import { lazy } from 'react';
import { L } from './labels.js';

const base = { app: 'admin', area: 'credit', route: '/credit', roles: ['restaurant_owner', 'branch_manager'] };

export const area = {
  id: 'credit',
  title: { en: 'Credit accounts', ar: 'الحسابات الآجلة' },
  description: {
    en: 'Credit accounts are house accounts for companies or regular guests who eat now and pay later. Set each limit, see what they owe and record their payments.',
    ar: 'الحسابات الآجلة حسابات خاصة للشركات أو الضيوف الدائمين الذين يأكلون الآن ويدفعون لاحقًا. حدّد سقف كل حساب، واعرف ما عليه، وسجّل دفعاته.',
  },
};

export const topics = [
  {
    ...base,
    id: 'admin.credit.new-account',
    icon: 'card',
    title: { en: 'Opening a credit account', ar: 'فتح حساب آجل' },
    subtitle: { en: 'Let a company or regular guest pay later', ar: 'اسمح لشركة أو ضيف دائم بالدفع لاحقًا' },
    about: {
      en: 'Credit accounts let trusted customers eat now and pay later. The POS charges their bills to the account.',
      ar: 'الحسابات الآجلة تسمح للزبائن الموثوقين بالأكل الآن والدفع لاحقًا، والكاشير يحمّل فواتيرهم على الحساب.',
    },
    labels: { newAccount: L.newAccount, createAccount: L.createAccount },
    steps: [
      { frames: 80, en: 'Credit accounts let trusted customers eat now and pay later.', ar: 'الحسابات الآجلة تسمح للزبائن الموثوقين بالأكل الآن والدفع لاحقًا.' },
      { frames: 70, en: 'Tap {newAccount}.', ar: 'اضغط {newAccount}.' },
      { frames: 90, en: 'Type the company name and the person to contact.', ar: 'اكتب اسم الشركة والشخص المسؤول عن التواصل.' },
      { frames: 90, en: 'Add their phone number and email.', ar: 'أضف رقم الجوال والبريد الإلكتروني.' },
      { frames: 80, en: 'Set a credit limit. The POS refuses charges above it.', ar: 'حدّد حد الائتمان. الكاشير يرفض أي مبلغ يتجاوزه.' },
      { frames: 80, en: 'Add a note, like how and when they pay.', ar: 'أضف ملاحظة، مثل طريقة الدفع وموعده.' },
      { frames: 90, en: 'Tap {createAccount}. The account is ready to use at the POS.', ar: 'اضغط {createAccount}. الحساب جاهز للاستخدام في الكاشير.' },
    ],
    component: lazy(() => import('./new-account.jsx')),
  },
  {
    ...base,
    id: 'admin.credit.receive-payment',
    icon: 'refund',
    title: { en: 'Receiving a payment', ar: 'استلام دفعة' },
    subtitle: { en: 'Bring the balance down when the customer pays', ar: 'خفّض الرصيد عندما يدفع الزبون' },
    about: {
      en: 'When an account holder pays what they owe, record it here so the balance goes down.',
      ar: 'عندما يدفع صاحب الحساب ما عليه، سجّل ذلك هنا لينخفض الرصيد.',
    },
    labels: { balanceOwed: L.colBalance, receive: L.receive, close: L.close },
    steps: [
      { frames: 80, en: '{balanceOwed} shows what each account still owes you.', ar: '{balanceOwed} يعرض ما زال مستحقًا على كل حساب.' },
      { frames: 70, en: 'Tap an account to open its history.', ar: 'اضغط على حساب لتفتح سجله.' },
      { frames: 80, en: 'The top shows the balance owed and the credit limit.', ar: 'في الأعلى ترى الرصيد المستحق وحد الائتمان.' },
      { frames: 100, en: 'Type the amount you received and a note, like the cheque number.', ar: 'اكتب المبلغ الذي استلمته وملاحظة، مثل رقم الشيك.' },
      { frames: 90, en: 'Tap {receive}. The payment is added and the balance goes down.', ar: 'اضغط {receive}. تُضاف الدفعة وينخفض الرصيد.' },
      { frames: 90, en: 'Tap {close} at the bottom to go back to the list.', ar: 'اضغط {close} في الأسفل للعودة إلى القائمة.' },
    ],
    component: lazy(() => import('./receive-payment.jsx')),
  },
  {
    ...base,
    id: 'admin.credit.read-ledger',
    icon: 'recipe',
    title: { en: 'Reading an account’s history', ar: 'قراءة سجل الحساب' },
    subtitle: { en: 'Every charge and payment, with who did it', ar: 'كل فاتورة ودفعة، ومن سجّلها' },
    about: {
      en: 'Each credit account keeps a ledger of every bill charged to it and every payment received.',
      ar: 'كل حساب آجل يحتفظ بدفتر لكل فاتورة حُمّلت عليه وكل دفعة استُلمت منه.',
    },
    labels: { owes: L.owes },
    steps: [
      { frames: 80, en: 'Tap an account to open its ledger.', ar: 'اضغط على حساب لتفتح دفتره.' },
      { frames: 80, en: 'A charge shows the order number, the time and who served it.', ar: 'كل فاتورة محمّلة تعرض رقم الطلب والوقت ومن قدّم الخدمة.' },
      { frames: 80, en: 'A payment shows who recorded it and the note, like a cheque number.', ar: 'الدفعة تعرض من سجّلها والملاحظة، مثل رقم الشيك.' },
      { frames: 90, en: '{owes} is what the account owed after each line.', ar: '{owes} هو ما كان على الحساب بعد كل سطر.' },
      { frames: 80, en: 'The first line carries over the balance from the month before.', ar: 'السطر الأول ينقل الرصيد من الشهر السابق.' },
    ],
    component: lazy(() => import('./read-ledger.jsx')),
  },
  {
    ...base,
    id: 'admin.credit.edit-account',
    icon: 'settings',
    title: { en: 'Changing an account', ar: 'تعديل حساب' },
    subtitle: { en: 'Raise the limit or stop new charges', ar: 'ارفع الحد أو أوقف التحميل الجديد' },
    about: {
      en: 'Change an account’s details or credit limit, or switch it off so no new bills can be charged.',
      ar: 'عدّل بيانات الحساب أو حد الائتمان، أو أوقفه حتى لا تُحمَّل عليه فواتير جديدة.',
    },
    labels: { edit: L.edit, active: L.active, save: L.save },
    steps: [
      { frames: 80, en: 'Tap {edit} on the account you want to change.', ar: 'اضغط {edit} على الحساب الذي تريد تعديله.' },
      { frames: 90, en: 'Change the credit limit, or clear it for no limit.', ar: 'غيّر حد الائتمان، أو امسحه ليصبح بلا حد.' },
      { frames: 90, en: 'Untick {active} to stop new charges. The balance can still be collected.', ar: 'أزل علامة {active} لإيقاف التحميل الجديد. يبقى الرصيد قابلًا للتحصيل.' },
      { frames: 80, en: 'Tap {save}. The list shows the new limit.', ar: 'اضغط {save}. تعرض القائمة الحد الجديد.' },
    ],
    component: lazy(() => import('./edit-account.jsx')),
  },
];
