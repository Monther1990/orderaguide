# Expenses — research notes (Saffron Table UAT, day mode, 1366 px, EN)

Route `/expenses` (sidebar "EXPENSES", banknote icon). Owner-only. Screenshots 800 px wide (1366×860 ×0.585);
sizes below are real CSS px. Nothing was saved, paid, marked paid, deleted or exported.

**Purpose** — Expenses is where the owner records the restaurant's bills (rent, electricity, wages, repairs…), marks
them paid, and sees the real bottom line: sales minus cost of food, wages and bills. It is used whenever a bill
arrives or is paid, and at month end to check profit.

Single page (no tabs), top to bottom:

## 1. Header
- h1 "Expenses" (Cormorant 32/300) x=280 y=40; sub "BILLS, PAYROLL AND THE BOTTOM LINE — BEYOND THE COST OF GOODS." (11px uppercase muted).
- Right: FROM date x=1005 (140×49, underline, calendar icon) "→" TO date x=1171. Default = 1st of this month → today
  (01/12/2026 → 02/12/2026). Notes below use 01/11/2026 → 02/12/2026 (richer demo data).

## 2. Dues banner (x=280 y=114, 1031×74)
Amber tint rgba(230,126,34,.08), 1px amber rgba(230,126,34,.45) border, 3–4 px amber left edge, 2 px radius.
Text 13px: "4 bills are due or overdue (1342.000). Paid them already? Mark them here." Right: black button **PAY DUES (4)** (133×48).

## 3. Profit & loss panel (card x=280 y=204, 1031 wide, #fdfbf8, hairline, 4 px radius)
- Row of stat cells (each ~198×93, hairline grid, label 11px uppercase muted centred, value 20px 600 + rial glyph):
  - Dec (default): REVENUE · AFTER 1.905 REFUNDED BY CREDIT NOTE 26.295 · COGS · 23.3% 6.120 · GROSS PROFIT · 76.7% 20.175 ·
    LABOR · 0% 0.000 · OPERATING EXPENSES 0.000.
  - Nov→Dec: REVENUE 6515.845 · COGS · 29.4% 1915.036 · GROSS PROFIT · 70.6% 4600.809 · LABOR (WAGES + SALARIES) · 19.7% 1285.844 ·
    OPERATING EXPENSES 1593.200 · INPUT VAT (IN THE ABOVE) 2.536 (6th cell appears when bills carry VAT).
- Centre: "NET PROFIT · 76.7% OF REVENUE" (label) and the big figure **20.175** (32px 600 green rgb(45,106,79); Nov range 1721.765, 26.4%).
- Hairline divider, then a 3-cell strip (331 px each):
  BILLS PAID 0.000 "already taken off the profit above" · DUES TO PAY **1200.000** (amber rgb(181,112,26)) "1 bills · 0 overdue" ·
  PROFIT ONCE DUES ARE PAID **-1179.825** (crimson when negative, green when positive: Nov 379.765) "what the net profit becomes when you pay them".
  Nov: BILLS PAID 2673.200 · DUES TO PAY 1342.000 "4 bills · 3 overdue".
- Centred black button **PAY DUES (1)** (131×48) — count follows the dues inside the date range.

## 4. Filter bar (y≈640)
- Status pills (999 px radius, 29 px): **ALL** (active crimson) · PENDING · PAID · OVERDUE.
- Search input (240×39 underline) placeholder "Search ref, title, vendor, notes…".
- Dropdown "ALL CATEGORIES ▾" (170×34 white box): ALL CATEGORIES / ELECTRICITY / INSURANCE / MAINTENANCE / MARKETING / OTHER /
  · LABOUR (Payroll) / RENT / WATER.
- Dropdown "ANY METHOD ▾": ANY METHOD / CASH / CARD / BANK TRANSFER / CHEQUE / ONLINE / OTHER.
- Second line: pill **↻ RECURRING** (toggle filter → shows only recurring bills, count reads "1 BILLS · FILTERED");
  right: **CATEGORIES** (outlined 132×48) and **+ NEW EXPENSE** (black 153×48).
- Count line "12 BILLS" (or "3 BILLS · FILTERED"), right: pill **ANALYTICS** (becomes crimson "HIDE ANALYTICS" when open),
  **EXPORT CSV**, **EXPORT PDF** (outlined 132×48) — not pressed.

## 5. Expense analytics panel (opens inline under the toolbar; 09)
Two cards 508×386:
- **WHERE THE MONEY GOES** — one row per category: name 13px, right "2400.000 · 59.8 %" (11px 600), under it a 6 px track
  (hairline grey, 3 px radius) with a crimson rgb(139,26,26) fill. Nov: Rent 2400.000 · 59.8% · Payroll 1080.000 · 26.9% ·
  Electricity 214.350 · 5.3% · Other 152.250 · 3.8% · Maintenance 70.000 · 1.7% · Marketing 60.000 · 1.5% · Water 38.600 · 1.0%.
- **SPEND BY DAY** — crimson bar chart (dates 1 Nov…2 Dec, y 0/350/700/1050/1400; tall bars 2 Nov, 7 Nov, 2 Dec ≈1200) and a
  3-cell strip: AVERAGE PER DAY (32D) 125.475 · LARGEST CATEGORY Rent · VAT IN THESE BILLS 4.679.

## 6. Bills table (card, horizontally scrollable at 1366 — actions column partly cut off)
Columns: REF · DATE · EXPENSE · CATEGORY · PAYEE / VENDOR · METHOD · STATUS · VAT (when any bill has VAT) · AMOUNT · (actions)
Row style 13px; Ref muted uppercase; recurring bills show "↻ AUTO" after the title; status tags PENDING (amber), OVERDUE (crimson),
PAID (green). Actions: **MARK PAID** (green outlined, only on unpaid), **EDIT**, **✕** (aria "Delete expense").
Footer row: "PAID 2673.200 · PENDING 1200.000 · OVERDUE 142.000" | VAT 4.679 | 4015.200.
Rows (Nov→Dec): EXP-2026-0017 2 Dec 2026 Muscat Waterfront rent — August ↻AUTO · Rent · Al Mouj Properties · BANK TRANSFER · PENDING · 1200.000 |
EXP-2026-0013 10 Nov Pest control — monthly visit · Maintenance · Rentokil Oman · — · OVERDUE · 25.000 |
EXP-2026-0016 7 Nov Staff uniforms (6 sets) · Other · Al Asala Tailoring · OVERDUE · 72.000 |
EXP-2026-0015 7 Nov Takeaway boxes & carry bags · Other · Gulf Packaging Supplies · CARD · PAID · VAT 1.643 · 34.500 |
EXP-2026-0014 7 Nov Kitchen & floor team wages — week 44 · Payroll · Payroll (WPS) · BANK TRANSFER · PAID · 1080.000 |
EXP-2026-0012 6 Nov Kitchen AC servicing · Maintenance · Cool Air Services LLC · OVERDUE · 2.143 · 45.000 |
EXP-2026-0011 5 Nov Water — October · Nama Water Services · 38.600 | EXP-2026-0010 4 Nov Electricity — October · Muscat Electricity
Distribution Co. · 214.350 | EXP-2026-0009 3 Nov Gas cylinders refill (4) · Oman Gas Company · CASH · 27.000 |
EXP-2026-0008 2 Nov Cleaning supplies · Lulu Hypermarket · CASH · 0.893 · 18.750 | EXP-2026-0006 2 Nov rent ↻AUTO · 1200.000 PAID |
EXP-2026-0007 1 Nov Instagram & Snapchat ads — November · Marketing · Meta Platforms · CARD · 60.000.

## Drawers (all right-side, x=936, 430 px wide, full height, white; backdrop click closes; no Close link)
### Pay dues (03, 04)
Title "Pay dues" + sub "UNTICK ANYTHING YOU ARE NOT PAYING NOW." List of ticked bill cards (381 wide, crimson 8% tint + 25% crimson border,
crimson checkbox): title 13px, small muted "Maintenance · for 6 Nov 2026 · due 6 Nov 2026", OVERDUE tag, amount 15px 600 + glyph.
Items: Kitchen AC servicing 45.000 · Staff uniforms (6 sets) 72.000 · Pest control — monthly visit 25.000 (all OVERDUE) ·
Muscat Waterfront rent — August 1200.000. Fields: PAID ON (date, default today 02/12/2026) | PAID BY dropdown
(NOT RECORDED ✓ / CASH / CARD / BANK TRANSFER / CHEQUE / ONLINE / OTHER). Help: "A BILL COUNTS IN PROFIT ONLY ONCE IT IS PAID — IN THE
MONTH IT BELONGS TO. PAYING IT NOW TAKES IT OFF THAT MONTH’S NET PROFIT." Sticky footer black button **PAY 4 · 1342.000** (381×48).

### New expense (05 top, 06 recurring)
Title "New expense", sub "OPERATING COST — THE REFERENCE IS ISSUED AUTOMATICALLY ON SAVE". Fields:
- CATEGORY dropdown (default ELECTRICITY; options ELECTRICITY / INSURANCE / MAINTENANCE / MARKETING / OTHER / · LABOUR / RENT / WATER)
- TITLE placeholder "e.g. Shop rent — July"
- AMOUNT (placeholder 0.000) | DUE DATE (default today)
- COST BELONGS TO (date, empty) + help "LEAVE EMPTY AND THE BILL COUNTS IN THE MONTH OF ITS DUE DATE. SET IT WHEN A BILL IS PAID LATER THAN
  THE MONTH IT IS FOR — E.G. NOVEMBER RENT PAID ON 1 DECEMBER."
- VAT RATE % (OPTIONAL) placeholder "e.g. 5" | THE AMOUNT ABOVE dropdown INCLUDES VAT / EXCLUDES VAT
- PAID BY (NOT RECORDED / CASH / CARD / BANK TRANSFER / CHEQUE / ONLINE / OTHER) | STATUS (PENDING / PAID / OVERDUE)
- SUPPLIER dropdown: NO SUPPLIER / AL RAWAHI POULTRY & MEAT LLC / GULF SPICE & TEA TRADERS / MUSCAT FISH MARKET TRADERS / MUSCAT FRESH FOODS LLC /
  OMAN DAIRY FRESH; help "FROM THE VENDOR LIST PURCHASING USES — LINKS THIS BILL TO THEIR SPEND."
- PAYEE (OPTIONAL) placeholder "e.g. Muscat Electricity"
- RECEIPT (OPTIONAL): dashed-look outlined box "📎 Attach a photo or PDF" (381×51); help "A PHOTO OF THE RECEIPT OR THE SUPPLIER’S PDF INVOICE — JPEG,
  PNG, WEBP OR PDF, UP TO 5MB."
- ☐ **Recurring bill** — "THE NEXT PERIOD IS GENERATED AUTOMATICALLY AS A PENDING BILL." When ticked adds: REPEATS (MONTHLY / WEEKLY / QUARTERLY /
  YEARLY) | DAY OF MONTH (placeholder 1); EACH BILL PAYS FOR (THE SAME PERIOD (IN ADVANCE) / THE PERIOD BEFORE (PAID AFTER)) + help
  "A BILL DUE ON 1 DECEMBER COUNTS IN DECEMBER."
- NOTES (OPTIONAL)
- Sticky footer **SAVE EXPENSE** (full width; muted until valid).

### Edit expense (10) — e.g. EXP-2026-0015
Title "Edit expense", sub "EXP-2026-0015 · OPERATING COST — RENT, UTILITIES, PAYROLL, MARKETING…". Same fields prefilled (Other · Takeaway boxes &
carry bags · 34.5 · 07/11/2026 · VAT 5 · Includes VAT · Card · Paid · payee Gulf Packaging Supplies · notes "500 boxes, 300 bags").
Extra line under VAT: "NET 32.857 + VAT 1.643 = **34.500** ﷼ RECORDED". Footer: **DELETE EXPENSE** (crimson outlined) | **SAVE EXPENSE** (black).

### Expense categories (07)
Title "Expense categories", sub "THE DEFAULTS ARE SEEDED — ADD YOUR OWN BELOW". Help (sentence case): "Tap “Labour” on a category to put its bills on
the labour line of the profit (e.g. Payroll, salaries)." Rows: name 13px + "2 ENTRIES · DEFAULT", right a pill "Labour" toggle (saves at once) and
"RETIRE" text button: Electricity · Insurance · Maintenance · Marketing · Other · Payroll (pill shows "✓ Labour" crimson) · Rent · Water.
Bottom: input "New category name" + **ADD** button (77×48). Nothing toggled.

## Phone (11, 12)
Top bar ☰ ORDERA. Dates side by side; dues banner with full-width dark PAY DUES (4); P&L cells become a 2-column grid; bills table reduced to
DATE · EXPENSE (+category under) · STATUS (tag + round "Pay" button on unpaid rows) · AMOUNT.

---
## Proposed walkthrough topics

### admin.expenses.add-bill — Add a bill
Subtitle: Record rent, electricity or any running cost. Route `/expenses`.
1. Expenses page. — "Expenses holds your bills and shows the real profit after them."
2. Tap “+ New expense”; drawer opens. — "Tap “+ New expense”."
3. Category dropdown → ELECTRICITY; Title "Electricity — November". — "Pick a category and give the bill a clear title."
4. Amount 214.350; Due date picked. — "Type the amount and the date it's due."
5. VAT rate 5, "Includes VAT". — "If the bill has VAT, add the rate and say if the amount includes it."
6. Status PENDING; tap "📎 Attach a photo or PDF". — "Leave it “Pending” if unpaid, and attach the bill photo."
7. Tap “Save expense”; new row appears with a reference. — "Tap “Save expense” — a reference number is added for you."

### admin.expenses.recurring — Set up a recurring bill
Subtitle: Rent or salaries that come back every month. Route `/expenses`.
1. Tap “+ New expense”, category RENT, title "Shop rent", amount 1200.000. — "Start a new expense for a bill that repeats."
2. Tick “Recurring bill”; extra fields slide in. — "Tick “Recurring bill” — the next one is made for you."
3. Repeats MONTHLY, Day of month 1. — "Choose how often it repeats and on which day."
4. Each bill pays for: THE SAME PERIOD (IN ADVANCE). — "Say whether each bill pays in advance or for the period before."
5. Save; row shows “↻ AUTO”. — "Tap “Save expense” — recurring bills show “↻ Auto”."
6. Tap the “↻ Recurring” pill; list filters. — "Tap “↻ Recurring” to see only repeating bills."

### admin.expenses.pay-dues — Pay bills that are due
Subtitle: Mark several bills paid in one go. Route `/expenses`.
1. Amber banner "4 bills are due or overdue…" pulses. — "The banner shows bills that are due or overdue."
2. Tap “Pay dues (4)”; drawer lists ticked bills. — "Tap “Pay dues” to see them all."
3. Untick the rent card. — "Untick anything you are not paying now."
4. Paid on stays today; Paid by → BANK TRANSFER. — "Check the payment date and choose how you paid."
5. Tap “Pay 3 · 142.000”; tags turn PAID. — "Tap “Pay” — the bills turn Paid and leave the dues."
6. Alternative: tap “Mark paid” on a single row. — "Or tap “Mark paid” on one row to settle just that bill."

### admin.expenses.profit — Read your profit and loss
Subtitle: See what's really left after food, wages and bills. Route `/expenses`.
1. Pick 01/11/2026 → 02/12/2026. — "Pick the month you want to check."
2. Highlight Revenue → COGS → Gross profit. — "Revenue minus the cost of food gives gross profit."
3. Highlight Labor and Operating expenses. — "Wages and paid bills come off next."
4. Big green Net profit pulses. — "Net profit is what's left — green means you made money."
5. Highlight Dues to pay → Profit once dues are paid. — "See what profit becomes once the unpaid bills are paid."
6. Tap “Analytics”; Where the money goes + Spend by day appear. — "Tap “Analytics” to see which costs are biggest."

### admin.expenses.categories — Manage expense categories
Subtitle: Add your own categories and mark wage lines. Route `/expenses`.
1. Tap “Categories”. — "Tap “Categories” to see your expense groups."
2. Highlight default list with entry counts. — "The usual categories are already there."
3. Tap “Labour” on Payroll (✓ shown). — "Tap “Labour” so a category counts as wages in profit."
4. Type "Delivery fees" and tap “Add”. — "Type a new name and tap “Add”."
5. Finger on “Retire”. — "Tap “Retire” to hide a category you no longer use."
