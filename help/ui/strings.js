// Text shown INSIDE the re-created ORDERA screens (EN + AR), copied from the live app.
// Arabic = the app's own strings (research/i18n/admin-en-ar.json) — keep them identical.
export const S = {
  brand: { en: 'Saffron Table UAT', ar: 'Saffron Table UAT' },
  admin: { en: 'Admin', ar: 'لوحة الإدارة' },
  close: { en: 'Close', ar: 'إغلاق' },
  cancel: { en: 'Cancel', ar: 'إلغاء' },
  save: { en: 'Save', ar: 'حفظ' },
  owner: { en: 'Restaurant owner', ar: 'مالك المطعم' },
  user: { en: 'Maha Al Farsi', ar: 'مها الفارسي' },
};

// Sidebar (order and routes as in the live admin).
export const NAV = [
  { id: 'dashboard', icon: 'dashboard', route: '/', label: { en: 'Dashboard', ar: 'الرئيسية' } },
  { id: 'orders', icon: 'orders', route: '/orders', label: { en: 'Orders', ar: 'الطلبات' } },
  { id: 'menu', icon: 'dish', route: '/dishes', label: { en: 'Menu', ar: 'القائمة' } },
  { id: 'tables', icon: 'qr', route: '/tables', label: { en: 'Tables & QR', ar: 'الطاولات ورموز QR' } },
  { id: 'curbside', icon: 'car', route: '/curbside', label: { en: 'Curbside QR', ar: 'رموز QR للسيارات' } },
  { id: 'inventory', icon: 'box', route: '/inventory', label: { en: 'Inventory', ar: 'المخزون' } },
  { id: 'team', icon: 'team', route: '/staff', label: { en: 'Team', ar: 'الفريق' } },
  { id: 'shifts', icon: 'clock', route: '/shifts', label: { en: 'Shifts', ar: 'الورديات' } },
  { id: 'analytics', icon: 'chart', route: '/analytics', label: { en: 'Analytics', ar: 'التحليلات' } },
  { id: 'expenses', icon: 'receipt', route: '/expenses', label: { en: 'Expenses', ar: 'المصروفات' } },
  { id: 'reports', icon: 'report', route: '/reports', label: { en: 'Reporting System', ar: 'نظام التقارير' } },
  { id: 'accounting', icon: 'scale', route: '/accounting', label: { en: 'Accounting', ar: 'المحاسبة' } },
  { id: 'credit', icon: 'card', route: '/credit', label: { en: 'Credit accounts', ar: 'الحسابات الآجلة' } },
  { id: 'performance', icon: 'star', route: '/performance', label: { en: 'Team performance', ar: 'أداء الفريق' } },
  { id: 'reservations', icon: 'calendar', route: '/reservations', label: { en: 'Reservations', ar: 'الحجوزات' } },
  { id: 'refunds', icon: 'refund', route: '/refunds', label: { en: 'Refunds', ar: 'المبالغ المستردة' } },
  { id: 'feedback', icon: 'chat', route: '/feedback', label: { en: 'Feedback', ar: 'آراء الضيوف' } },
  { id: 'offers', icon: 'tag', route: '/offers', label: { en: 'Offers', ar: 'العروض' } },
  { id: 'loyalty', icon: 'gift', route: '/loyalty', label: { en: 'Loyalty', ar: 'الولاء' } },
  { id: 'zones', icon: 'zone', route: '/zones', label: { en: 'Kitchen zones', ar: 'أقسام المطبخ' } },
  { id: 'settings', icon: 'settings', route: '/settings', label: { en: 'Settings', ar: 'الإعدادات' } },
];
