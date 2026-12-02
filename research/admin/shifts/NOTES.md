# Shifts — research notes (Saffron Table UAT, day mode, 1366 px, EN)

Route `/shifts` (sidebar "SHIFTS", clock icon). Screenshots are 800 px wide (1366×860 viewport ×0.585);
dimensions below are real 1366-px CSS pixels. View only — no day was closed, no Void pressed, no PDF exported.

**Purpose** — Shifts is where the owner checks each cashier's shift after it ends: how much cash and card
(Amwal) came in, how many orders, and whether the counted cash matched. The Day Close tab adds up the whole
day for the branch and is where the manager records what was counted and closes the day.

Page: h1 at x=280 y=40 (Cormorant 32px/300). The h1 text follows the tab: "Shifts" or "Day Close".
Tab pills (rounded **999 px**, 29 px tall, 11px uppercase): **SHIFTS** · **DAY CLOSE**; active = crimson text on 8% crimson
tint with 25% crimson border.

---
## Tab 1 — Shifts (01-shifts-list-en-desktop.jpg)
**Purpose:** a history of every cashier shift with its takings and cash difference; open any shift's Z-report.

- Date filter top-right: x=1095 y=77, 216×37, underline input, placeholder "DD/MM/YYYY", calendar icon at right.
  Read-only — tapping opens the calendar popup (see 05). Empty = all shifts.
- Table card x=280 y=138, 1031 wide, #fdfbf8, hairline border, 4 px radius. Header 38 px, 11px uppercase muted:
  OPENED · STAFF · STATUS · CASH · AMWAL · ORDERS · DISCREPANCY · (action). Rows 46 px.
  - Opened: 11px uppercase muted "7 NOV, 05:00 PM". Staff: 13px name + crimson 11px uppercase shift label EVENING / DAY.
  - Status tag "CLOSED" (green tag). Cash / Amwal / Orders: 13px 600 black.
  - Discrepancy 13px 600: 0.000 green; negative/positive non-zero crimson (-1.000, -0.500, -0.200, 0.100).
  - Right: text button "Z-REPORT" (11px uppercase muted) at x≈1239.
- Sample rows: 7 Nov 05:00 PM · Maha Al Farsi EVENING · CLOSED · 257.675 · 122.955 · 44 · 0.000 |
  7 Nov 11:33 AM · Omar Al Balushi DAY · 79.095 · 144.375 · 22 · -1.000 | 6 Nov 04:59 PM · Salim Al Rawahi EVENING ·
  342.489 · 221.340 · 55 · 0.000 | … down to 2 Aug 08:54 AM Omar · 0.000 · 0 (16 shifts total).

### Z-report drawer (02-z-report-drawer-en-desktop.jpg)
Right drawer x=971, 380 px wide, full height, white; page dims. Title "Z-report" (Cormorant 24/300) at y=24,
"CLOSE" text link top-right (11px uppercase muted). Sub-line "SHIFT #68 · MAHA AL FARSI · EVENING" (11px uppercase muted).
Two-column list (label 11px uppercase muted left, value 13px 600 right, 27 px pitch):
OPENING CASH 50.000 · CASH SALES 257.675 · AMWAL SALES 122.955 · TIPS 4.500 · REFUNDS −0.000 · ORDERS 44,
hairline divider, COUNTED CASH 307.675, DISCREPANCY (label black) **0.000** (20px 600 green).
Full-width black button **EXPORT PDF** (331×48) at y=382 — not pressed.

### Calendar popup (05-date-picker-en-desktop.jpg)
White card ~300 px wide under the field: "← December 2026 →" (Cormorant month title), Monday-first header
M T W T F S S, day numbers in Cormorant; selected day = crimson filled square with white number; "TODAY" crimson link bottom-left.

## Tab 2 — Day Close (03 top, 04 recent closes, 06 past day)
**Purpose:** see the system totals for one day, enter what was actually counted, and close the day; recent closes listed below.

- Date field top-left x=280 y=138 (216×37) showing "02/12/2026" (today). Right-aligned help (11px uppercase muted, 380 wide):
  "A DAY COUNTS THE MONEY *TAKEN* THAT DAY — A TAB OPENED LAST NIGHT AND PAID THIS MORNING LANDS HERE." ("taken" italic).
- **SYSTEM TOTALS** card (x=280 y=199, 1031×366, #fdfbf8, hairline, 4 px radius). Header row: "SYSTEM TOTALS" left,
  "0 SHIFTS · 2 PAID ORDER(S)" right. Stat grid (label 11px uppercase muted, value 20px 600, 132 px columns):
  - Today (2 Dec): COLLECTED 29.610 (+ small Omani-rial symbol) · CASH 29.610 · CARD 0.000 · ONLINE 0.000 · TIPS 0.000 ·
    DISCOUNTS 0.000 · REFUNDS 3.890 (crimson) / second row VOIDS 0.000 "0 LINE(S)".
  - Hairline divider, then OPENING FLOAT 0.000 · EXPECTED IN DRAWER 25.720 with sub "FLOAT + CASH − REFUNDS".
  - Amber warning line (11px uppercase rgb(181,112,26)): "2 TAB(S) STILL OPEN (28.560) — THEY CARRY INTO TOMORROW AND DON’T
    BLOCK THE CLOSE, BUT THEY’RE RECORDED ON IT."
  - Past day 7 Nov 2026 (06): "2 SHIFTS · 66 PAID ORDER(S)"; COLLECTED 1115.430 · CASH 336.770 · CARD 460.090 · ONLINE 267.330 ·
    **ON ACCOUNT 51.240** (extra column shows when credit sales exist) · TIPS 6.000 · DISCOUNTS 5.000 · REFUNDS 0.000 · VOIDS 0.000;
    OPENING FLOAT 100.000 · EXPECTED IN DRAWER 436.770. No open-tab warning.
- **WHAT DID YOU COUNT?** card (y=581, 1031×307): three underline number inputs in a row (317 px each, placeholder "0.000"):
  CASH IN DRAWER · CARD TERMINAL (OPTIONAL) · OTHER (OPTIONAL); then NOTES (OPTIONAL) full width, placeholder
  "e.g. 2.500 short — drinks float not returned". Button **CLOSE 2026-12-02** (166×48, muted #837a71 until cash is entered,
  label always "CLOSE <yyyy-mm-dd>"). NOT pressed.
- **RECENT CLOSES** (11px uppercase heading) table: DATE · BRANCH · COLLECTED · EXPECTED · COUNTED · VARIANCE · TABS LEFT · CLOSED BY · (VOID)
  Rows: 2026-11-07 · MUSCAT WATERFRONT · 1115.430 · 436.770 · 435.770 · -1.000 (crimson) · — · MONTHER ALSADRANI · VOID |
  2026-11-06 · 1155.772 · 460.864 · 460.864 · 0.000 (green) | 2026-11-05 · 1310.570 · 553.610 · 553.610 · 0.000 |
  2026-11-04 · 970.012 · 301.548 · 301.548 | 2026-11-03 · 837.063 · 374.708 · 374.708 | 2026-11-02 · 714.492 · 269.785 · 269.285 · -0.500.
  "VOID" small muted text button per row (re-opens a closed day) — not pressed.

## Phone (07-shifts-list-en-phone.jpg, 390×844)
Top bar ☰ + "ORDERA". Tabs and the date field stack; table reduced to OPENED · STAFF · CASH · DISCREPANCY (centred text,
names wrap, Status/Amwal/Orders/Z-report link hidden — tapping a row presumably opens the Z-report).

---
## Proposed walkthrough topics

### admin.shifts.z-report — Check a cashier's shift (Z-report)
Subtitle: See what one shift took and whether the cash matched. Route `/shifts`.
1. Shifts list. — "Shifts lists every cashier shift with its cash, card and difference."
2. Finger taps the date field; calendar opens; taps 7. — "Tap the date box to see one day's shifts."
3. Highlight a crimson -1.000 in Discrepancy. — "Red in “Discrepancy” means the cash count didn't match."
4. Tap "Z-report" on Maha's Evening row; drawer slides in. — "Tap “Z-report” on a row to open its summary."
5. Highlight Opening cash → Counted cash → Discrepancy. — "It shows opening cash, sales, tips, refunds and the counted cash."
6. Finger on "Export PDF". — "Tap “Export PDF” to keep or print a copy."
7. Tap "Close". — "Tap “Close” to go back to the list."

### admin.shifts.day-close — Close the day
Subtitle: Count the drawer and lock the day's totals. Route `/shifts` → Day Close.
1. Tap DAY CLOSE tab. — "Day Close adds up everything the branch took today."
2. Highlight System totals row. — "Check the totals: collected, cash, card, online, tips and refunds."
3. Highlight "Expected in drawer". — "“Expected in drawer” is float plus cash minus refunds."
4. Amber open-tabs line pulses. — "Open tabs move to tomorrow — they don't stop you closing."
5. Type 25.720 in Cash in drawer; card terminal 0.000. — "Type what you counted in “Cash in drawer” and the card terminal."
6. Type a note. — "Add a note if something was short or over."
7. Tap "Close 2026-12-02"; new row appears in Recent closes. — "Tap “Close” with the date — the day joins Recent closes."

### admin.shifts.recent-closes — Review past day closes
Subtitle: Compare expected and counted cash for past days. Route `/shifts` → Day Close.
1. Scroll to RECENT CLOSES. — "Recent closes lists each closed day for the branch."
2. Highlight Expected vs Counted vs Variance columns. — "Compare expected and counted cash — the variance shows the gap."
3. Pick 07/11/2026 in the date field; totals change. — "Pick a past date to see that day's full totals again."
4. Highlight "On account" stat. — "Sales put on a customer's credit account show as “On account”."
5. Finger hovers "Void" on a row. — "Tap “Void” only to reopen a day that was closed by mistake."
