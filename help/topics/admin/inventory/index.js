import { lazy } from 'react';
import { L } from './labels.js';

const ROLES = ['restaurant_owner', 'branch_manager'];

export const area = {
  id: 'inventory',
  title: { en: 'Inventory', ar: 'المخزون' },
  description: {
    en: 'Inventory follows everything you buy and use: deliveries add stock, every dish sold takes its ingredients out, and counts fix the difference.',
    ar: 'المخزون يتابع كل ما تشتريه وتستخدمه: التوريدات تزيد المخزون، وكل طبق يُباع يسحب مكوّناته، والجرد يصحّح الفرق.',
  },
};

export const topics = [
  {
    id: 'admin.inventory.stock',
    app: 'admin',
    area: 'inventory',
    route: '/inventory',
    icon: 'stock',
    title: { en: 'Stock levels', ar: 'مستويات المخزون' },
    subtitle: { en: 'See what is left, what is low, and restock', ar: 'اعرف المتبقي والناقص وأضف مخزونًا' },
    about: {
      en: 'Stock shows how many of each dish you can still make, so you can buy before something runs out.',
      ar: 'تبويب المخزون يعرض كم طبقًا يمكنك تحضيره من كل صنف، لتشتري قبل أن ينفد شيء.',
    },
    labels: { stock: L.tabStock, recipe: L.tagRecipe, low: L.fLow, all: L.fAll, restock: L.colRestock, add: L.add },
    steps: [
      { frames: 80, en: 'The {stock} tab shows how much of each dish is left.', ar: 'تبويب {stock} يعرض الكمية المتبقية من كل طبق.' },
      { frames: 80, en: 'Dishes marked {recipe} are counted from their ingredients, so it is an estimate.', ar: 'الأطباق المعلّمة بـ {recipe} تُحسب من مكوّناتها، فالرقم تقديري.' },
      { frames: 70, en: 'Tap {low} to see only what you need to buy soon.', ar: 'اضغط {low} لترى فقط ما تحتاج شراءه قريبًا.' },
      { frames: 90, en: 'For a dish you count yourself, type the new amount under {restock}.', ar: 'للطبق الذي تعدّه بنفسك، اكتب الكمية الجديدة تحت {restock}.' },
      { frames: 90, en: 'Tap {add}. The amount is added to the stock you already had.', ar: 'اضغط {add}. تُضاف الكمية إلى المخزون الموجود.' },
    ],
    component: lazy(() => import('./stock.jsx')),
    roles: ROLES,
  },
  {
    id: 'admin.inventory.purchases-grn',
    app: 'admin',
    area: 'inventory',
    route: '/inventory',
    icon: 'truck',
    title: { en: 'Purchases & GRN', ar: 'المشتريات وإيصالات الاستلام' },
    subtitle: { en: 'Record a delivery with a photo of the invoice', ar: 'سجّل توريدًا مع صورة الفاتورة' },
    about: {
      en: 'Record every delivery from a vendor here, with a photo of the invoice, so your stock and costs stay right.',
      ar: 'سجّل هنا كل توريد يصلك من المورّد مع صورة الفاتورة، حتى تبقى كميات المخزون والتكاليف صحيحة.',
    },
    labels: {
      purchases: L.tabPurchases,
      newGrn: L.newGrn,
      takePhoto: L.takePhoto,
      inclVat: L.inclVat,
      record: L.record,
    },
    steps: [
      { frames: 90, en: 'Open the {purchases} tab to record goods a vendor delivers, or goods you send back.', ar: 'افتح تبويب {purchases} لتسجيل البضاعة التي يوصلها المورّد، أو البضاعة التي ترجعها.' },
      { frames: 75, en: 'When a delivery arrives, tap {newGrn}.', ar: 'عند وصول التوريد، اضغط {newGrn}.' },
      { frames: 110, en: 'Choose the vendor and type the invoice number from their paper.', ar: 'اختر المورّد واكتب رقم الفاتورة الموجود على ورقته.' },
      { frames: 120, en: 'Add each item you received: pick it, then type the quantity and the cost.', ar: 'أضف كل صنف استلمته: اختره، ثم اكتب الكمية والتكلفة.' },
      { frames: 80, en: "Tap {takePhoto} to keep a photo of the supplier's invoice with the receipt.", ar: 'اضغط {takePhoto} لحفظ صورة فاتورة المورّد مع الإيصال.' },
      { frames: 70, en: 'If the invoice price already includes VAT, tick {inclVat}.', ar: 'إذا كان سعر الفاتورة يشمل ضريبة القيمة المضافة، فعّل {inclVat}.' },
      { frames: 100, en: 'Tap {record}. Stock goes up and the average cost is updated.', ar: 'اضغط {record}. يزيد المخزون ويتحدّث متوسط التكلفة.' },
    ],
    component: lazy(() => import('./purchases-grn.jsx')),
    roles: ROLES,
  },
];
