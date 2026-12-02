# Accounting & Tax — research notes (Saffron Table UAT, day mode, 1366 px, EN)

Route `/accounting` (sidebar "ACCOUNTING", ledger icon). Owner-only. Screenshots 800 px wide (1366×860 ×0.585);
sizes below are real CSS px. Single screen — **no tabs**. Export CSV was not pressed.

**Purpose** — Accounting & Tax gives the owner or accountant the money summary for a period: total sales, discounts,
VAT, tips, how the money was paid (cash, card, online, on account) and how much VAT is owed to the tax office. It is
used at month or quarter end before filing VAT.

## Header
- h1 "Accounting & Tax" x=280 y=40 (Cormorant 32/300); sub = range "2026-11-02 → 2026-12-02" (11px uppercase muted).
- Right: FROM date x=695 (140×49 underline + calendar) "TO" TO date x=868 · **7D** (41×36) · **30D** · **90D** (50×36, outlined 2 px radius) ·
  **EXPORT CSV** (black 131×48). Default = last 30 days. On phone EXPORT CSV appeared crimson (hover/press state).

## Card 1 — Sales summary (x=280 y=122, 420×353, #fdfbf8, hairline, 4 px radius)
- "365 PAID ORDERS" (11px uppercase muted).
- Two-column rows (label 11px uppercase, value 13px 600 right-aligned, ~35 px pitch):
  GROSS SALES 5847.500 · DISCOUNTS -27.550 (muted) · [hairline] **Net sales** (15px sentence case) 5819.950 · SERVICE CHARGE 0.000 ·
  VAT (5%) (label crimson rgb(181,38,38)) 290.999 · TIPS 22.000 · [hairline] **Total collected** (17px) **6132.949** (20px 600).

## Card 2 — COLLECTED BY METHOD (x=716 y=122, 595×391)
Table: METHOD · TXN · SHARE · AMOUNT (header 11px uppercase muted; method 15px centred; numbers 13px 600; share muted):
Cash 111 30% 1833.510 · QR — online payment 111 30% 1840.335 · Card 135 38% 2336.149 · On account 9 2% 124.845 ·
**Total 366 100% 6134.839** (top border). Footnote (11px uppercase muted): "CSV EXPORT GIVES A DAILY BREAKDOWN (GROSS, DISCOUNT, NET,
SERVICE, TAX, CHARGES, TIPS, TOTAL) — IMPORTABLE INTO QUICKBOOKS / XERO."

## Card 3 — VAT SUMMARY (x=280 y=529, 420×342)
VAT COLLECTED ON SALES 290.999 · VAT REFUNDED (CREDIT NOTES) -0.095 · VAT PAID ON SUPPLIER INVOICES -40.848 ·
VAT PAID ON EXPENSE BILLS -2.536 · [hairline] **Net VAT due** (17px) **247.520** (20px 600 crimson).
Footnote (11px sentence case muted): "Supplier invoices count by the day the goods came (returns give their VAT back) and expense bills by
their date. Check with your accountant before filing."

## Phone (02, 390×844)
☰ top bar; date fields side by side; 7D/30D/90D/EXPORT CSV in one row; cards stack full width (summary → by method → VAT summary).

---
## Proposed walkthrough topics

### admin.accounting.sales-summary — See what you collected
Subtitle: Sales, discounts, VAT and tips for any period. Route `/accounting`.
1. Accounting & Tax page. — "Accounting & Tax sums up the money for a period."
2. Tap "30D" (or pick dates). — "Choose the period with 7D, 30D, 90D or the date boxes."
3. Highlight Gross sales → Discounts → Net sales. — "Gross sales minus discounts gives net sales."
4. Highlight VAT (5%) and Tips. — "VAT and tips are shown apart — they aren't your income."
5. Total collected pulses. — "“Total collected” is everything taken in."

### admin.accounting.payment-methods — Check cash, card and online totals
Subtitle: Match takings to the bank and the card machine. Route `/accounting`.
1. Highlight Collected by method. — "“Collected by method” splits takings by how guests paid."
2. Rows Cash, QR — online payment, Card, On account light up. — "Compare cash, card and online with your bank statements."
3. Highlight Share column. — "“Share” shows each method's part of the total."
4. Finger on "Export CSV". — "Tap “Export CSV” for a daily file for QuickBooks or Xero."

### admin.accounting.vat-summary — Work out the VAT you owe
Subtitle: VAT on sales minus VAT you paid. Route `/accounting`.
1. Scroll to VAT summary. — "The VAT summary works out what you owe the tax office."
2. Highlight VAT collected on sales. — "Start with the VAT you charged on sales."
3. Highlight refunds, supplier invoices and expense bills lines. — "VAT refunded and VAT you paid suppliers is taken off."
4. Net VAT due pulses in red. — "“Net VAT due” is the amount to pay for this period."
5. Pick the quarter dates (e.g. 90D). — "Set the dates to your VAT period before you file."
6. Footnote highlighted. — "Check the figures with your accountant before filing."
