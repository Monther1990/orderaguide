import { lazy } from 'react';
import { L } from './labels.js';

const ROLES = ['restaurant_owner', 'branch_manager'];
const base = { app: 'admin', area: 'loyalty', route: '/loyalty', roles: ROLES };

export const area = {
  id: 'loyalty',
  title: { en: 'Loyalty', ar: 'الولاء' },
  description: {
    en: 'Loyalty is your rewards club: guests collect points (or café stamps) on every bill and spend them later. Set the rules, look after members and send them offers.',
    ar: 'الولاء هو نادي المكافآت لديك: يجمع الضيوف نقاطًا (أو أختامًا في المقاهي) مع كل فاتورة ويستخدمونها لاحقًا. حدّد القواعد، وتابع الأعضاء، وأرسل لهم العروض.',
  },
};

export const topics = [
  {
    ...base,
    id: 'admin.loyalty.setup',
    icon: 'gift',
    title: { en: 'Set up the points program', ar: 'إعداد برنامج النقاط' },
    subtitle: { en: 'How guests earn points and what they are worth', ar: 'كيف يكسب الضيوف النقاط وكم تساوي' },
    about: {
      en: 'Decide how many points a rial earns, what a point is worth and the smallest amount guests can spend. The preview shows the result.',
      ar: 'حدّد كم نقطة يكسبها كل ريال، وقيمة النقطة، وأقل عدد نقاط يمكن استخدامه. تعرض المعاينة النتيجة.',
    },
    labels: { preview: L.preview, programActive: L.programActive, savePoints: L.savePoints },
    steps: [
      { frames: 90, en: 'Loyalty rewards regular guests with points they spend on later bills.', ar: 'برنامج الولاء يكافئ الضيوف الدائمين بنقاط يستخدمونها في فواتير لاحقة.' },
      { frames: 80, en: 'Give your program a name guests will see.', ar: 'اكتب اسمًا للبرنامج يراه الضيوف.' },
      { frames: 75, en: 'Set how many points each rial spent earns.', ar: 'حدّد كم نقطة يكسبها الضيف عن كل ريال ينفقه.' },
      { frames: 80, en: 'Set what one point is worth in rials when guests spend it.', ar: 'حدّد قيمة النقطة الواحدة بالريال عندما يستخدمها الضيف.' },
      { frames: 100, en: 'Set the fewest points a guest can use. The {preview} box shows the result.', ar: 'حدّد أقل عدد نقاط يمكن استخدامه. يعرض مربع {preview} النتيجة.' },
      { frames: 85, en: 'Tick {programActive} so guests can join at the QR app and the till.', ar: 'فعّل {programActive} ليستطيع الضيوف الانضمام من تطبيق QR ونقطة البيع.' },
      { frames: 100, en: 'Tap {savePoints}. Nothing changes until you save.', ar: 'اضغط {savePoints}. لا يتغير شيء قبل الحفظ.' },
    ],
    component: lazy(() => import('./setup.jsx')),
  },
  {
    ...base,
    id: 'admin.loyalty.punch-card',
    icon: 'star',
    title: { en: 'Punch card for cafés', ar: 'بطاقة الأختام للمقاهي' },
    subtitle: { en: 'Buy a few, the next one is free', ar: 'اشترِ بضعة أصناف والتالي مجانًا' },
    about: {
      en: 'Cafés can run a punch card instead of points: each drink gets a stamp, and a full card gives a free one. Only one program runs at a time.',
      ar: 'يمكن للمقاهي تشغيل بطاقة أختام بدل النقاط: كل مشروب يحصل على ختم، والبطاقة المكتملة تعطي مشروبًا مجانيًا. يعمل برنامج واحد فقط في كل مرة.',
    },
    labels: { stampsForFree: L.stampsForFree, punchItem: L.punchItem, programActive: L.programActive, savePunch: L.savePunch },
    steps: [
      { frames: 90, en: 'Cafés can run a punch card: buy a few drinks, and the next one is free.', ar: 'يمكن للمقاهي تشغيل بطاقة أختام: اشترِ بضعة مشروبات والتالي مجانًا.' },
      { frames: 80, en: 'Give the card a name guests will see.', ar: 'اكتب اسمًا للبطاقة يراه الضيوف.' },
      { frames: 90, en: 'Under {stampsForFree}, set how many to buy before one is free.', ar: 'في {stampsForFree} حدّد كم يشتري الضيف قبل أن يحصل على واحد مجانًا.' },
      { frames: 90, en: 'In the menu, mark the items that earn a stamp as {punchItem}.', ar: 'في القائمة، علّم الأصناف التي تكسب ختمًا بـ {punchItem}.' },
      { frames: 85, en: 'Tick {programActive}. Only one program runs at a time.', ar: 'فعّل {programActive}. يعمل برنامج واحد فقط في كل مرة.' },
      { frames: 120, en: 'Tap {savePunch}. The punch card runs and the points program pauses.', ar: 'اضغط {savePunch}. تعمل بطاقة الأختام ويتوقف برنامج النقاط.' },
    ],
    component: lazy(() => import('./punch-card.jsx')),
  },
  {
    ...base,
    id: 'admin.loyalty.member',
    icon: 'team',
    title: { en: 'Look up a member', ar: 'البحث عن عضو' },
    subtitle: { en: 'Balance, history and adjusting points', ar: 'الرصيد والسجل وتعديل النقاط' },
    about: {
      en: 'Find any member to see their balance and every point they earned or spent, and give or take points with a reason.',
      ar: 'ابحث عن أي عضو لترى رصيده وكل نقطة كسبها أو استخدمها، وأضف نقاطًا أو اخصمها مع ذكر السبب.',
    },
    labels: { members: L.members, detail: L.detail, history: L.history, apply: L.apply },
    steps: [
      { frames: 90, en: '{members} lists every guest in the club with their points.', ar: '{members} تعرض كل ضيف في البرنامج مع نقاطه.' },
      { frames: 80, en: 'Search by name, email or phone.', ar: 'ابحث بالاسم أو البريد أو رقم الجوال.' },
      { frames: 70, en: 'Tap {detail} to open the member.', ar: 'اضغط {detail} لفتح بيانات العضو.' },
      { frames: 90, en: 'See their balance, and every point they earned or spent under {history}.', ar: 'شاهد رصيده، وكل نقطة كسبها أو استخدمها في {history}.' },
      { frames: 100, en: 'To give or take points, type +50 or -20 and a reason.', ar: 'لإضافة نقاط أو خصمها، اكتب +50 أو -20 مع السبب.' },
      { frames: 90, en: 'Tap {apply}. The balance and the history update.', ar: 'اضغط {apply}. يتحدّث الرصيد والسجل.' },
    ],
    component: lazy(() => import('./member.jsx')),
  },
  {
    ...base,
    id: 'admin.loyalty.add',
    icon: 'team',
    title: { en: 'Add a member by hand', ar: 'إضافة عضو يدويًا' },
    subtitle: { en: 'Enroll a guest who asks at the counter', ar: 'سجّل ضيفًا يطلب الانضمام عند الكاشير' },
    about: {
      en: 'Guests usually join at checkout, but you can add one yourself with just a phone number or an email.',
      ar: 'ينضم الضيوف عادة عند الدفع، لكن يمكنك إضافة ضيف بنفسك برقم جوال أو بريد فقط.',
    },
    labels: { addMember: L.addMember, add: L.add },
    steps: [
      { frames: 90, en: 'A guest asks to join at the counter? Tap {addMember}.', ar: 'ضيف يطلب الانضمام عند الكاشير؟ اضغط {addMember}.' },
      { frames: 80, en: 'Enter their phone or email — either one is enough.', ar: 'أدخل رقم جواله أو بريده، أيّهما يكفي.' },
      { frames: 80, en: 'Add their name if you know it.', ar: 'أضف اسمه إن كنت تعرفه.' },
      { frames: 90, en: 'Tap {add}. They join the list with 0 points.', ar: 'اضغط {add}. ينضم إلى القائمة برصيد 0 نقطة.' },
    ],
    component: lazy(() => import('./add.jsx')),
  },
  {
    ...base,
    id: 'admin.loyalty.remove',
    icon: 'close',
    title: { en: 'Remove a member', ar: 'إزالة عضو' },
    subtitle: { en: 'When a guest asks to leave the club', ar: 'عندما يطلب الضيف الخروج من البرنامج' },
    about: {
      en: 'Removing a member deletes their card, points and history for good. Messages already sent stay in the Outbox.',
      ar: 'إزالة العضو تحذف بطاقته ونقاطه وسجله نهائيًا. الرسائل المرسلة سابقًا تبقى في صندوق الصادر.',
    },
    labels: { removeX: L.removeX, removeMember: L.removeMember },
    steps: [
      { frames: 85, en: 'Remove a member only when they ask to leave the club.', ar: 'لا تُزل عضوًا إلا إذا طلب الخروج من البرنامج.' },
      { frames: 75, en: 'Tap {removeX} at the end of their row.', ar: 'اضغط {removeX} في آخر سطره.' },
      { frames: 90, en: 'Their card, points and history are deleted. This cannot be undone.', ar: 'تُحذف بطاقته ونقاطه وسجله، ولا يمكن التراجع عن ذلك.' },
      { frames: 90, en: 'Tap {removeMember} to confirm.', ar: 'اضغط {removeMember} للتأكيد.' },
    ],
    component: lazy(() => import('./remove.jsx')),
  },
  {
    ...base,
    id: 'admin.loyalty.whatsapp',
    icon: 'chat',
    title: { en: 'Send an offer on WhatsApp', ar: 'إرسال عرض على واتساب' },
    subtitle: { en: 'Bring regulars back with a message', ar: 'أعد ضيوفك الدائمين برسالة' },
    about: {
      en: 'Tick members and send them an offer on WhatsApp. Each message greets the guest by name.',
      ar: 'أشّر على الأعضاء وأرسل لهم عرضًا على واتساب. كل رسالة تحيّي الضيف باسمه.',
    },
    labels: { everyone: L.everyone, waN: L.waMembers3, openChat: L.openChat, done: L.done },
    steps: [
      { frames: 85, en: 'Send members an offer on WhatsApp to bring them back.', ar: 'أرسل للأعضاء عرضًا على واتساب ليعودوا إليك.' },
      { frames: 90, en: 'Tick the members you want, or tap {everyone}.', ar: 'أشّر على الأعضاء الذين تريدهم، أو اضغط {everyone}.' },
      { frames: 70, en: 'Tap {waN}.', ar: 'اضغط {waN}.' },
      { frames: 95, en: 'Write the offer in one line, for example 20% off every grill on Thursday.', ar: 'اكتب العرض في سطر واحد، مثلًا خصم 20% على كل المشاوي يوم الخميس.' },
      { frames: 85, en: 'Check the preview: each member\'s name fills in by itself.', ar: 'راجع المعاينة: يُكتب اسم كل عضو تلقائيًا.' },
      { frames: 90, en: 'No WhatsApp number yet? Set it in Settings, or send from your own phone.', ar: 'لا يوجد رقم واتساب بعد؟ أضفه من الإعدادات، أو أرسل من هاتفك.' },
      { frames: 85, en: 'Tap {openChat}: WhatsApp opens with the message ready to send.', ar: 'اضغط {openChat}: يُفتح واتساب والرسالة جاهزة للإرسال.' },
      { frames: 75, en: 'When all chats are sent, tap {done}.', ar: 'بعد إرسال كل المحادثات، اضغط {done}.' },
    ],
    component: lazy(() => import('./whatsapp.jsx')),
  },
  {
    ...base,
    id: 'admin.loyalty.outbox',
    icon: 'report',
    title: { en: 'Outbox and contact list', ar: 'صندوق الصادر وقائمة التواصل' },
    subtitle: { en: 'See what was sent, export who you can reach', ar: 'شاهد ما أُرسل وصدّر من يمكنك التواصل معه' },
    about: {
      en: 'The Outbox lists every WhatsApp message sent to members. Export contacts saves the members you can reach.',
      ar: 'صندوق الصادر يعرض كل رسالة واتساب أُرسلت للأعضاء، وتصدير جهات الاتصال يحفظ الأعضاء الذين يمكنك التواصل معهم.',
    },
    labels: { outbox: L.outbox, close: L.close, exportContacts: L.exportContacts },
    steps: [
      { frames: 85, en: '{outbox} keeps every WhatsApp message sent to your members.', ar: '{outbox} يحفظ كل رسالة واتساب أُرسلت إلى أعضائك.' },
      { frames: 70, en: 'Tap {outbox} to open it.', ar: 'اضغط {outbox} لفتحه.' },
      { frames: 85, en: 'Each line shows the number, the time, and if it was sent.', ar: 'كل سطر يعرض الرقم والوقت وهل أُرسلت الرسالة.' },
      { frames: 70, en: 'Tap {close} when you are done.', ar: 'اضغط {close} عند الانتهاء.' },
      { frames: 90, en: '{exportContacts} saves a list of the members you can contact.', ar: '{exportContacts} يحفظ قائمة الأعضاء الذين يمكنك التواصل معهم.' },
    ],
    component: lazy(() => import('./outbox.jsx')),
  },
];
