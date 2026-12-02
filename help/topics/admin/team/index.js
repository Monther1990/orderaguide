import { lazy } from 'react';
import { L } from './labels.js';

const ROLES = ['restaurant_owner', 'branch_manager'];

export const area = {
  id: 'team',
  title: { en: 'Team', ar: 'الفريق' },
  description: {
    en: 'Team is where you add the people who work here, choose which apps each one can open, and set what branch managers may see.',
    ar: 'في صفحة الفريق تضيف من يعملون معك، وتختار التطبيقات التي يفتحها كل واحد منهم، وتحدد ما يراه مدراء الفروع.',
  },
};

export const topics = [
  {
    id: 'admin.team.add-member',
    app: 'admin',
    area: 'team',
    route: '/staff',
    icon: 'team',
    title: { en: 'Adding a team member', ar: 'إضافة عضو للفريق' },
    subtitle: { en: 'Give a new cashier, waiter or cook their own sign-in', ar: 'أعطِ الكاشير أو النادل أو الطاهي الجديد دخولًا خاصًا به' },
    about: {
      en: 'Every person gets their own sign-in, so you can choose which apps they open and see who did what.',
      ar: 'لكل شخص دخول خاص به، فتختار التطبيقات التي يفتحها وتعرف من قام بكل عمل.',
    },
    labels: { addMember: L.addMember, generate: L.generate, add: L.add, copyBoth: L.copyBoth },
    steps: [
      { frames: 90, en: 'Team lists everyone who works here and which apps they can open.', ar: 'صفحة الفريق تعرض كل من يعمل هنا والتطبيقات التي يستطيع فتحها.' },
      { frames: 75, en: 'Tap {addMember} to give a new person their own sign-in.', ar: 'اضغط {addMember} لتعطي الشخص الجديد دخولًا خاصًا به.' },
      { frames: 110, en: 'Type their name and email — they sign in with this email.', ar: 'اكتب اسمه وبريده الإلكتروني — بهذا البريد يسجّل دخوله.' },
      { frames: 100, en: 'Pick a role, and add a mobile if they want WhatsApp sign-in codes.', ar: 'اختر الدور، وأضف رقم الجوال إن أراد رموز الدخول عبر واتساب.' },
      { frames: 90, en: 'Tap {generate} for a password. A 6 or 8 digit passcode is optional.', ar: 'اضغط {generate} لإنشاء كلمة مرور. رمز الدخول من 6 أو 8 أرقام اختياري.' },
      { frames: 110, en: 'Keep only the apps they need, and choose which orders the waiter handles.', ar: 'أبقِ فقط التطبيقات التي يحتاجها، واختر الطلبات التي يتولاها النادل.' },
      { frames: 100, en: 'Add an hourly rate or a monthly salary, then tap {add}.', ar: 'أضف الأجر بالساعة أو الراتب الشهري، ثم اضغط {add}.' },
      { frames: 100, en: "Tap {copyBoth} and send it to them — the password won't show again.", ar: 'اضغط {copyBoth} وأرسلها له — لن تظهر كلمة المرور مرة أخرى.' },
    ],
    component: lazy(() => import('./add-member.jsx')),
    roles: ROLES,
  },
  {
    id: 'admin.team.edit-member',
    app: 'admin',
    area: 'team',
    route: '/staff',
    icon: 'team',
    title: { en: 'Editing a team member', ar: 'تعديل بيانات عضو' },
    subtitle: { en: "Change someone's apps, password or pay", ar: 'غيّر تطبيقات الشخص أو كلمة مروره أو أجره' },
    about: {
      en: 'Update a person without adding them again: new password, other apps, or a different pay.',
      ar: 'حدّث بيانات الشخص دون إضافته من جديد: كلمة مرور جديدة أو تطبيقات أخرى أو أجر مختلف.',
    },
    labels: { edit: L.edit, generate: L.generate, save: L.save },
    steps: [
      { frames: 80, en: "Each row shows a person's role, apps and status.", ar: 'كل صف يعرض دور الشخص وتطبيقاته وحالته.' },
      { frames: 75, en: 'Tap {edit} on their row to change their details.', ar: 'اضغط {edit} في صفّه لتغيير بياناته.' },
      { frames: 90, en: 'Leave the password empty to keep it, or tap {generate} for a new one.', ar: 'اترك كلمة المرور فارغة للإبقاء عليها، أو اضغط {generate} لكلمة جديدة.' },
      { frames: 80, en: 'Tick or untick the apps they may open.', ar: 'فعّل أو ألغِ التطبيقات التي يُسمح له بفتحها.' },
      { frames: 90, en: 'A monthly salary adds a Payroll expense on the 28th of each month.', ar: 'الراتب الشهري يضيف مصروف رواتب يوم 28 من كل شهر.' },
      { frames: 90, en: 'Tap {save}. The new apps show on their row.', ar: 'اضغط {save}. تظهر التطبيقات الجديدة في صفّه.' },
    ],
    component: lazy(() => import('./edit-member.jsx')),
    roles: ROLES,
    // Edit, Disable and the role box are not on the phone layout of /staff.
    device: 'desktop',
  },
  {
    id: 'admin.team.role-and-disable',
    app: 'admin',
    area: 'team',
    route: '/staff',
    icon: 'team',
    title: { en: 'Changing a role or disabling', ar: 'تغيير الدور أو التعطيل' },
    subtitle: { en: 'Make someone a branch manager, or stop a leaver signing in', ar: 'اجعل أحدهم مدير فرع، أو امنع من غادر من الدخول' },
    about: {
      en: 'Change a role or stop someone signing in right from the team table — nothing is deleted.',
      ar: 'غيّر الدور أو امنع أحدهم من الدخول مباشرة من جدول الفريق — دون حذف أي شيء.',
    },
    labels: { manager: L.roleManager, changeRole: L.changeRole, disable: L.disable, enable: L.enable },
    steps: [
      { frames: 80, en: 'Roles and sign-in are changed straight from the team table.', ar: 'تغيير الدور والسماح بالدخول يتمّان مباشرة من جدول الفريق.' },
      { frames: 70, en: 'Tap the role box on their row.', ar: 'اضغط مربع الدور في صفّه.' },
      { frames: 100, en: 'Pick {manager}, then tap {changeRole}. They must sign in again.', ar: 'اختر {manager}، ثم اضغط {changeRole}. سيحتاج إلى تسجيل الدخول مجددًا.' },
      { frames: 80, en: 'Tap {disable} when someone leaves — they can no longer sign in.', ar: 'اضغط {disable} عندما يغادر أحدهم — لن يستطيع تسجيل الدخول.' },
      { frames: 80, en: 'Tap {enable} to let them back in.', ar: 'اضغط {enable} للسماح له بالدخول من جديد.' },
    ],
    component: lazy(() => import('./role-and-disable.jsx')),
    roles: ROLES,
    // The role box and Disable / Enable are not on the phone layout of /staff.
    device: 'desktop',
  },
  {
    id: 'admin.team.manager-permissions',
    app: 'admin',
    area: 'team',
    route: '/staff',
    icon: 'settings',
    title: { en: 'Roles & permissions', ar: 'الأدوار والصلاحيات' },
    subtitle: { en: 'Choose what branch managers can see and change', ar: 'اختر ما يراه مدير الفرع وما يغيّره' },
    about: {
      en: 'Decide which parts of the back office your branch managers can open — for example, hide the takings.',
      ar: 'حدّد أقسام لوحة الإدارة التي يفتحها مدراء الفروع — مثلًا، إخفاء الإيرادات.',
    },
    labels: {
      roles: L.tabRoles, opsPreset: L.presetOps, hidden: L.lvlNone, viewOnly: L.lvlView, fullAccess: L.lvlFull, saveAccess: L.saveAccess,
    },
    steps: [
      { frames: 80, en: '{roles} sets what your branch managers can open.', ar: 'تبويب {roles} يحدد ما يستطيع مدراء الفروع فتحه.' },
      { frames: 80, en: 'Start from a quick setup — each card is a ready set of rules.', ar: 'ابدأ بإعداد جاهز — كل بطاقة مجموعة قواعد جاهزة.' },
      { frames: 80, en: 'Tap {opsPreset} to hide sales, reports, shift takings and refunds.', ar: 'اضغط {opsPreset} لإخفاء المبيعات والتقارير وإيرادات الورديات والمرتجعات.' },
      { frames: 80, en: 'The counter at the top shows how many areas are full, view only or hidden.', ar: 'العدّاد في الأعلى يبيّن كم قسمًا كاملًا أو للعرض فقط أو مخفيًا.' },
      { frames: 90, en: 'Or set each line yourself: {hidden}, {viewOnly} or {fullAccess}.', ar: 'أو اضبط كل سطر بنفسك: {hidden} أو {viewOnly} أو {fullAccess}.' },
      { frames: 80, en: 'Tap {saveAccess}. The next page they open follows the new rules.', ar: 'اضغط {saveAccess}. أول صفحة يفتحها بعدها تتبع القواعد الجديدة.' },
      { frames: 90, en: 'Analytics, Expenses, Accounting and Settings always stay owner-only.', ar: 'التحليلات والمصروفات والمحاسبة والإعدادات تبقى دائمًا للمالك فقط.' },
    ],
    component: lazy(() => import('./manager-permissions.jsx')),
    roles: ['restaurant_owner'],
  },
];
