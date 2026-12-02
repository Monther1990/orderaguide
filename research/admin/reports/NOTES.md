# Reporting System — research notes (Saffron Table UAT, day mode, 1366 px, EN)

Route `/reports` (sidebar "REPORTING SYSTEM", document icon). Each report opens at `/reports/<slug>`
(e.g. `/reports/tax-vat`, `/reports/sales-daily`, `/reports/fin-pnl`, `/reports/fin-integrity`, `/reports/custom`).
Screenshots 800 px wide (1366×860 ×0.585); sizes below are real CSS px. No export, no saved report.

**Purpose** — The Reporting System is the library of every ready-made report: sales, tax/VAT, stock, purchases,
staff, shifts, customers, branches and finance. The owner or accountant finds a report, picks dates, reads it on
screen and exports it to PDF or CSV. A custom builder makes new reports, and the Invoice Integrity Check proves no
issued bill was changed or skipped.

## 1. Report catalogue (01, phone 12)
- h1 "Reporting System" x=280 y=40 (Cormorant 32/300); sub "GENERATE AND ANALYZE YOUR BUSINESS REPORTS" (11px uppercase muted).
- Search input x=280 y=122, 420×49 underline, placeholder "Search reports — try “vat”, “stock”, “covers”".
- Sections: heading 11px uppercase #4a4540 at left + count right (13px 600 muted), hairline under. Cards in a 4-column grid
  (246×132, gap 16, #fdfbf8, hairline border, 4 px radius): number "01" (Cormorant 20 muted), title (Cormorant 20 black),
  "VIEW →" (11px uppercase muted). **Hover**: card turns white, border darker, 2 px crimson left edge, "VIEW →" crimson.
- Full list:
  - **SALES REPORTS (17)**: Daily Sales Report · Monthly Sales Report · Sales Summary · Item-wise Sales Report · Category-wise Sales Report ·
    Serving Period Summary · Hourly Sales Report · Timewise Sales Report · Payment Method Report · Discount Report · Tips Report ·
    Profit Margin Report · Cost Report · Order Tracking Report · Recipe Profit Report · Other-System Orders · Staff Discounts
  - **TAX REPORTS (7)**: Sales-wise Tax Report · Tax Collection Report · Tax Analysis Report · VAT Report · Ticket-wise VAT Report ·
    Datewise VAT Report · Credit Notes (Refunds)
  - **INVENTORY REPORTS (11)**: Current Stock Report · Stock Ledger Report · Closing Stock Report · Low Stock Alert Report ·
    Item Consumption Report · Stock Adjustment Report · Physical Stock Variance Report · Stock Transfer Report · Item Over Stock Report ·
    Ingredient Stock Report · Packaging Usage Report
  - **PURCHASE REPORTS (5)**: Purchase Order Report · GRN Report · Goods Return Report · Vendor Purchase Summary · Market List Report
  - **WAITER / STAFF REPORTS (4)**: Kitchen Performance Report · Server Performance Report · Waiter Sales Report · Waiter Commission Report
  - **SHIFT & DAY CLOSE REPORTS (4)**: Shift Summary Report · Cashier Summary Report · Day Close Report · Void Report
  - **CUSTOMER & DELIVERY REPORTS (6)**: Delivery Report · Credit Account Report · Customer Visit Report · Guests & Covers Report ·
    Guest Special Requests · Complimentary & Giveaways
  - **MULTI-OUTLET / CHAIN REPORTS (3)**: Consolidated Sales Report · Outlet Comparison Report · Inter-outlet Stock Transfer Report
  - **FINANCE REPORTS (7)**: P&L Statement (Profit & Loss) · Expense Report · Labor Cost Report · Expense by Category Report ·
    Recurring Bills Report · Net Margin Report · Invoice Integrity Check
  - **CUSTOM REPORT BUILDER (1)**: Custom Report Builder
- Phone: ☰ top bar, search full width, cards one per column full width.

### Finding a report — search (02)
Typing filters live. Under the input: "3 REPORTS — PRESS ENTER TO OPEN THE FIRST." (11px uppercase muted) and a suggestion dropdown
(white, hairline border, 4 px radius, 420 wide): each row = title 13px + section 11px uppercase muted ("VAT Report / TAX REPORTS",
"Ticket-wise VAT Report", "Datewise VAT Report"); first row highlighted with crimson 8% tint. The grid below shrinks to matching cards
(section "TAX REPORTS 3"). An "×" clear button appears at the right of the input. Clicking a suggestion opens the report.

## 2. A report page (03 VAT Report, 04 Daily Sales Report)
Common layout:
- "← ALL REPORTS" text button (11px uppercase) at y=45; h1 report title (Cormorant 32/300) y=78; date range sub "2026-11-02 → 2026-12-02".
- Top-right: **EXPORT PDF** (outlined 132×48) and **EXPORT CSV** (black 131×48) — not pressed.
- Filter row y=161: FROM date (150×49 underline + calendar) "TO" TO date (default last 30 days: 02/11/2026 → 02/12/2026);
  right: search input (220 px) "Search invoice / KOT / order…".
- Table card (#fdfbf8, hairline, 4 px radius), centred 13px 600 cells, header 11px uppercase muted, bold TOTAL row with darker top border.
- Footer: "1 ROW" / "7 ROWS" + page-size dropdown "50 / PAGE" (options 25 / 50 / 100 / 250 / PAGE); long reports add PREVIOUS · "1 / 8" · NEXT.
- **VAT Report**: VAT RATE · TICKETS · TAXABLE AMOUNT · VAT COLLECTED · GROSS (INCL. VAT) → 5.00% · 365 · 5,819.950 · 290.999 · 6,132.949 (+Total).
- **Daily Sales Report**: DATE · ORDERS · COVERS · SUBTOTAL · DISCOUNT · SERVICE · OTHER CHARGES · TAX · TIPS · TOTAL · PER HEAD →
  2026-11-02 · 39 · 49 · 681.100 · 2.060 · … · 714.492 · 8.026; 2026-11-05 · 76 · 85 · 1,246.700 · … · 1,310.570; 2026-12-02 · 2 · 0 · 28.200 · 29.610;
  TOTAL 365 · 370 · 5,847.500 · 27.550 · 0.000 · 0.000 · 290.999 · 22.000 · 6,132.949 · 7.891.
- **P&L Statement (Profit & Loss)**: LINE ITEM · AMOUNT · % OF REVENUE → Revenue (net sales, excl. VAT & charges) 5,818.045 100.00% ·
  Cost of Goods Sold -1,713.597 · Gross Profit 4,104.448 70.50% · Labor Cost (wages + payroll) -1,256.093 · Rent -1,200.000 · Electricity -214.350 ·
  Other -80.250 · Water -38.600 · Operating Expenses -1,533.200 · Net Profit 1,315.155 22.60% · then bracketed info lines (Packaging inside COGS,
  Refunds by credit note, VAT collected for government 290.904, municipality/tourism charges, Tips — for staff, not revenue 22.000).

## 3. Custom Report Builder (05–09) `/reports/custom`
h1 "Custom Report Builder", sub "FOUR QUICK STEPS — SOURCE, FIELDS, FILTERS, BUILD." Stepper (y=161): circles 24 px with number
(active = crimson outline + crimson number; done = "✓" on crimson tint; future = grey) + label 13px, separated by "—":
1 Data source — 2 Fields — 3 Filters — 4 Group & build. Card below (1046 wide, #fdfbf8). Footer: "← BACK" (outlined) / "NEXT →"
(muted until a choice is made, then black).
- **Step 1 Data source** — "WHAT SHOULD THIS REPORT BE ABOUT?" 5-column grid of tiles (193×112, Cormorant 17 title + "16 FIELDS"):
  Orders / Sales (16) · Sales — Item Lines (8) · Inventory Movements (items) (7) · Inventory Movements (ingredients) (8) · Current Stock (items) (7) ·
  Current Stock (ingredients) (7) · Expenses (8) · Labor / Shifts (11) · Recipes / COGS (7) · Purchases (9) · Customers (loyalty) (9).
  Selected tile: crimson border + 8% crimson fill.
- **Step 2 Fields** — "DRAG FIELDS INTO THE REPORT (OR TAP +). DRAG SELECTED COLUMNS TO REORDER THEM." Two columns:
  AVAILABLE FIELDS (scroll list; each row "⠿ Date AA … ＋" — AA = text, # = number) and SELECTED COLUMNS (dashed drop zone "Drop fields here"
  in italic; chosen fields appear as numbered crimson-tint chips "1. Total ✕", "2. Order Type ✕").
  Orders/Sales fields: Date, Order #, Order Type, External System, Status, Payment, Method, Branch, Placed By (text); Subtotal, Discount,
  Staff Discount, Service, Tax, Tip, Total (numbers).
- **Step 3 Filters** — "NARROW THE DATA DOWN — EVERYTHING HERE IS OPTIONAL." Date preset dropdown (TODAY / LAST 7 DAYS / THIS MONTH /
  LAST 30 DAYS / CUSTOM RANGE). "CONDITIONS (ALL MUST MATCH)" + crimson outlined "+ ADD CONDITION" → row [field ▾][operator ▾][Value] ✕;
  operators IS / IS NOT / CONTAINS / > / ≥ / < / ≤.
- **Step 4 Group & build** — GROUP BY dropdown (searchable "TYPE TO SEARCH…": NO GROUPING (RAW ROWS) / DAY / WEEK / MONTH / QUARTER / YEAR /
  ORDER # / ORDER TYPE / EXTERNAL SYSTEM / STATUS / PAYMENT / METHOD / BRANCH / PLACED BY) · SORT BY (selected columns) · "▼ DESCENDING" toggle ·
  TOP [100] ROWS · VISUALIZATION pills TABLE (active) / BAR CHART / LINE CHART / PIE CHART (greyed without grouping) / KPI CARDS.
  Black **BUILD REPORT** button.
- **Results** (09): button becomes "REBUILD REPORT"; below: "Results" (Cormorant) + input "Report name…" + **SAVE REPORT** (outlined) +
  EXPORT PDF + EXPORT CSV (black); table (e.g. TOTAL · ORDER TYPE: 57.330 dine_in, 49.875 dine_in … takeaway, curbside) and footer
  "100 ROWS · 16 MS". Nothing saved.

## 4. Invoice Integrity Check (10, 11) `/reports/fin-integrity`
Same report frame. Columns: INVOICE # · ORDER # · ISSUED · TOTAL · STATUS · VERIFICATION CODE · WHAT CHANGED · (VIEW).
Statuses (plain 13px text): "Number skipped" (gap in numbering, e.g. INV-MW-000413…000419, all other cells "—"), "Intact"
(e.g. INV-NA-000012 · #261202-995B67 · 2026-12-02 08:38:52 · 19.530 · code 7CD2-476A), "Before sealing" (older invoices INV-MW-000050…).
Total row "3 ✓ · 7 ⚠". 373 rows, 50/page, PREVIOUS · 1 / 8 · NEXT. Small crimson outlined "VIEW" per issued invoice.
**Bill dialog** (centred modal 420×429, white, hairline, 4 px radius, page dims): "Bill" (Cormorant 24) + CLOSE; lines
"#261202-995B67 · INV-NA-000012", "KOT-ON-0030 · SERVED BY MONTHER ALSADRANI", "02 DEC, 08:38 AM · PREPARING"; green box
"✓ Invoice intact — unchanged since it was issued" + code "7CD2-476A"; items 2× Slow-Cooked Lamb Shuwa 13.800, 1× Chargrilled Mishkak Platter 4.800;
SUBTOTAL 18.600 · TAX 0.930 · TOTAL 19.530. For a "Before sealing" invoice the box reads "Issued before invoice sealing began".

---
## Proposed walkthrough topics

### admin.reports.find-and-read — Find and read a report
Subtitle: Search the library and open any report in seconds. Route `/reports`.
1. Catalogue of report cards. — "Reporting System holds every ready-made report, grouped by topic."
2. Tap search, type "vat"; suggestions drop down. — "Type a word like “vat” to find a report fast."
3. Tap "VAT Report" in the list. — "Tap the report you want — or press Enter for the first one."
4. Report opens with table. — "The report shows the last 30 days by default."
5. Tap the From date, pick 01/11/2026. — "Change the dates to cover the period you need."
6. Tap "← All reports". — "Tap “← All reports” to go back to the library."

### admin.reports.export — Export a report to PDF or CSV
Subtitle: Send numbers to your accountant. Route `/reports/sales-daily`.
1. Daily Sales Report open. — "Open any report and set its dates first."
2. Type in "Search invoice / KOT / order…". — "Use the search box to narrow the rows."
3. Tap "50 / page" → 100 / PAGE. — "Show more rows per page if you need them."
4. Finger on "Export PDF". — "Tap “Export PDF” for a printable copy."
5. Finger on "Export CSV". — "Tap “Export CSV” to open it in Excel."

### admin.reports.custom-builder — Build your own report
Subtitle: Pick data, columns, filters and a chart. Route `/reports/custom`.
1. Tap the Custom Report Builder card. — "The Custom Report Builder makes a report in four steps."
2. Tap "Orders / Sales"; tap "Next →". — "Choose what the report is about, then tap “Next”."
3. Tap ＋ on Date, Order Type, Total; chips appear. — "Tap ＋ to add columns — drag them to change the order."
4. Choose "Last 7 days"; "+ Add condition" Order Type is takeaway. — "Pick a date range and add conditions if you like."
5. Group by DAY, visualization BAR CHART. — "Group the rows and pick a table or a chart."
6. Tap "Build report"; results appear. — "Tap “Build report” to see the result."
7. Type a report name, tap "Save report". — "Name it and tap “Save report” to keep it."

### admin.reports.invoice-integrity — Check no invoice was changed
Subtitle: Prove every bill is intact and none is missing. Route `/reports/fin-integrity`.
1. Open Invoice Integrity Check (Finance reports). — "Invoice Integrity Check proves bills were not changed later."
2. Highlight "Intact" rows. — "“Intact” means the bill is exactly as it was issued."
3. Highlight "Number skipped" rows. — "“Number skipped” flags a missing invoice number to look into."
4. Tap "View" on an intact row; Bill dialog opens. — "Tap “View” to see the bill and its verification code."
5. Green box pulses. — "A green tick confirms the invoice is unchanged."
6. Tap "Close". — "Tap “Close” to return to the list."
