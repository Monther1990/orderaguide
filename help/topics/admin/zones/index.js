import { lazy } from 'react';
import { L } from './labels.js';

const ROLES = ['restaurant_owner', 'branch_manager'];
const base = { app: 'admin', area: 'zones', route: '/zones', roles: ROLES };

export const area = {
  id: 'zones',
  title: { en: 'Kitchen zones', ar: 'أقسام المطبخ' },
  description: {
    en: 'Zones split the kitchen screen into stations, like hot kitchen or grill, so each cook sees only the dishes they make.',
    ar: 'الأقسام تقسّم شاشة المطبخ إلى محطات، مثل المطبخ الساخن أو المشاوي، ليرى كل طباخ الأطباق التي يحضّرها فقط.',
  },
};

export const topics = [
  {
    ...base,
    id: 'admin.zones.create',
    icon: 'zone',
    title: { en: 'Split the kitchen into zones', ar: 'تقسيم المطبخ إلى أقسام' },
    subtitle: { en: 'Send each dish to the right station on the kitchen screen', ar: 'أرسل كل طبق إلى المحطة الصحيحة على شاشة المطبخ' },
    about: {
      en: 'A zone is a station in your kitchen. Its dishes show up together on the kitchen screen, in the zone’s colour.',
      ar: 'القسم هو محطة في مطبخك. تظهر أطباقه معاً على شاشة المطبخ بلون القسم.',
    },
    labels: { newZone: L.newZone, create: L.create },
    steps: [
      { frames: 80, en: 'Kitchen zones show each cook only the dishes they prepare.', ar: 'أقسام المطبخ تُظهر لكل طباخ الأطباق التي يحضّرها فقط.' },
      { frames: 70, en: 'Tap {newZone} to add a station, like the grill.', ar: 'اضغط {newZone} لإضافة محطة، مثل المشاوي.' },
      { frames: 90, en: 'Name the zone in English and in Arabic.', ar: 'اكتب اسم القسم بالإنجليزية وبالعربية.' },
      { frames: 80, en: 'Pick a colour so cooks spot this zone’s tickets fast.', ar: 'اختر لوناً ليعرف الطباخون تذاكر هذا القسم بسرعة.' },
      { frames: 90, en: 'Tick the dishes this station makes.', ar: 'ضع علامة على الأطباق التي تحضّرها هذه المحطة.' },
      { frames: 90, en: 'Tap {create}. These dishes now go to this zone’s screen.', ar: 'اضغط {create}. تذهب هذه الأطباق الآن إلى شاشة هذا القسم.' },
    ],
    component: lazy(() => import('./create.jsx')),
  },
  {
    ...base,
    id: 'admin.zones.printer',
    icon: 'report',
    title: { en: 'Print a zone on its own printer', ar: 'طباعة القسم على طابعته الخاصة' },
    subtitle: { en: 'Give a station its own kitchen printer', ar: 'خصّص طابعة مطبخ لمحطة واحدة' },
    about: {
      en: 'If a station has its own kitchen printer, its tickets can print there instead of on the main one.',
      ar: 'إذا كانت للمحطة طابعة مطبخ خاصة، تُطبع تذاكرها عليها بدلاً من الطابعة الرئيسية.',
    },
    labels: { edit: L.edit, printerIp: L.printerIp, save: L.save },
    steps: [
      { frames: 75, en: 'Tap {edit} on a zone to change it.', ar: 'اضغط {edit} على القسم لتعديله.' },
      { frames: 90, en: 'Type your kitchen printer’s address in {printerIp}.', ar: 'اكتب عنوان طابعة المطبخ في {printerIp}.' },
      { frames: 80, en: 'Tap {save}. This zone’s tickets now print on that printer.', ar: 'اضغط {save}. تُطبع تذاكر هذا القسم الآن على تلك الطابعة.' },
      { frames: 70, en: 'The card now shows the printer under the zone name.', ar: 'تُظهر البطاقة الآن الطابعة تحت اسم القسم.' },
    ],
    component: lazy(() => import('./printer.jsx')),
  },
  {
    ...base,
    id: 'admin.zones.edit-remove',
    icon: 'zone',
    title: { en: 'Change or remove a zone', ar: 'تعديل قسم أو إزالته' },
    subtitle: { en: 'Move dishes between zones or merge them back', ar: 'انقل الأطباق بين الأقسام أو أعدها معاً' },
    about: {
      en: 'Take dishes out of a zone, or remove the zone. Its dishes then go back to the main kitchen list.',
      ar: 'أخرج أطباقاً من القسم، أو أزل القسم كله. تعود أطباقه بعدها إلى قائمة المطبخ العامة.',
    },
    labels: { edit: L.edit, save: L.save, remove: L.remove },
    steps: [
      { frames: 100, en: 'Tap {edit}, then untick a dish to take it out of the zone.', ar: 'اضغط {edit}، ثم أزل العلامة عن طبق لإخراجه من القسم.' },
      { frames: 75, en: 'Tap {save} to update the zone.', ar: 'اضغط {save} لتحديث القسم.' },
      { frames: 75, en: 'Tap {remove} to delete a zone you no longer need.', ar: 'اضغط {remove} لحذف قسم لم تعد تحتاجه.' },
      { frames: 90, en: 'Its dishes go back to the general kitchen queue. Tap {remove} to confirm.', ar: 'تعود أطباقه إلى قائمة المطبخ العامة. اضغط {remove} للتأكيد.' },
    ],
    component: lazy(() => import('./edit-remove.jsx')),
  },
];
