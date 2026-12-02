// Refunds screen text, copied from the live app (EN + the app's own AR from
// research/i18n/admin-en-ar.json). A missing `ar` falls back to English (check-i18n lists it).
export const L = {
  refunds: { en: 'Refunds', ar: 'المبالغ المستردة' },
  newRefund: { en: 'New refund', ar: 'استرداد جديد' },

  // Status filters + badges (the app shows its status words in capitals)
  fAll: { en: 'All', ar: 'الكل' },
  pending: { en: 'Pending', ar: 'قيد الانتظار' },
  approved: { en: 'Approved' },
  processed: { en: 'Processed', ar: 'منفّذ' },
  rejected: { en: 'Rejected', ar: 'مرفوض' },
  emptyStatus: { en: 'No refunds with status {s}.', ar: 'لا استردادات بحالة {s}.' },

  // Table
  colOrder: { en: 'Order', ar: 'الطلب' },
  colAmount: { en: 'Amount', ar: 'المبلغ' },
  colType: { en: 'Type', ar: 'النوع' },
  colReason: { en: 'Reason', ar: 'السبب' },
  colStatus: { en: 'Status', ar: 'الحالة' },
  of: { en: 'of' },
  full: { en: 'Full', ar: 'كامل' },
  partial: { en: 'Partial', ar: 'جزئي' },
  printCn: { en: 'Print credit note', ar: 'طباعة إشعار الدائن' },
  approve: { en: 'Approve', ar: 'موافقة' },
  reject: { en: 'Reject', ar: 'رفض' },

  // New refund drawer
  paidOrder: { en: 'Paid order', ar: 'طلب مدفوع' },
  searchOrder: { en: 'Search order # or KOT…', ar: 'ابحث برقم الطلب أو KOT…' },
  typeToSearch: { en: 'Type to search…', ar: 'اكتب للبحث…' },
  amount: { en: 'Amount', ar: 'المبلغ' },
  reason: { en: 'Reason', ar: 'السبب' },
  cancel: { en: 'Cancel', ar: 'إلغاء' },
  requestRefund: { en: 'Request refund', ar: 'طلب استرداد' },

  // Reject panel + toasts
  rejectTitle: { en: 'Reject refund on {order}?' },
  reasonRecorded: { en: 'The reason is recorded with the request.', ar: 'يُسجَّل السبب مع الطلب.' },
  back: { en: 'Back', ar: 'رجوع' },
  cnIssued: { en: 'Credit note {cn} issued.', ar: 'صدر إشعار الدائن {cn}.' },
  refundRejected: { en: 'Refund rejected.', ar: 'رُفض الاسترداد.' },

};

// Printed credit note: the bilingual slip the browser prints (fixed text, the same in both app languages).
export const SLIP = {
  slipTitle: { en: 'CREDIT NOTE · إشعار دائن', ar: 'CREDIT NOTE · إشعار دائن' },
  cnNo: { en: 'Credit note no.' },
  date: { en: 'Date' },
  originalInvoice: { en: 'Original invoice' },
  invoiceDate: { en: 'Invoice date' },
  invoiceTotal: { en: 'Invoice total' },
  refund: { en: 'Refund' },
  slipReason: { en: 'Reason' },
  beforeVat: { en: 'Amount before VAT' },
  vat: { en: 'VAT' },
  totalRefunded: { en: 'TOTAL REFUNDED' },
  approvedBy: { en: 'Approved by' },
  verifyCode: { en: 'Verify code' },
  reducesInvoice: { en: 'This credit note reduces invoice {inv}.' },
};
