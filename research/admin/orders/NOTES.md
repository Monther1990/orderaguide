# Orders — `/orders`

**Purpose** — Orders shows every table in the restaurant and what is happening at it right now: which
tables are seated, which want the bill, which are calling a waiter, and which are free. Owners and
managers use it during service to keep an eye on the floor, and after service ("Day orders") to look back
at every bill a table had on any day. It is a viewing screen: payments and changes happen in the POS.

Screens in this folder:
- 01-live-all-en-desktop.jpg — Live floor, filter "All", nothing selected
- 02-live-table-T1-selected-en-desktop.jpg — T-1 selected, bill shown on the right
- 03-live-table-T2-no-orders-en-desktop.jpg — seated table with no orders yet
- 04-live-table-T3-empty-en-desktop.jpg — empty table selected
- 05-live-filter-open-en-desktop.jpg, 06-live-filter-bill-requested-empty-en-desktop.jpg,
  07-live-filter-empty-en-desktop.jpg — status filters
- 08-day-orders-today-en-desktop.jpg — Day orders, today
- 09-day-orders-bill-T101-en-desktop.jpg — a day bill opened
- 10-day-orders-date-picker-en-desktop.jpg — date picker popover
- 11-day-orders-5nov-curbside-and-tables-en-desktop.jpg — busy day (05/11/2026): curbside "C-" cards + tables
- 12-day-orders-curbside-bill-C101-en-desktop.jpg — curbside bill
- 13-day-orders-T7-eight-bills-en-desktop.jpg — one table with 8 bills that day
- 14-day-orders-no-orders-empty-en-desktop.jpg — "No orders on this day."
- 15-live-floor-en-phone.jpg, 16-live-bill-T1-en-phone.jpg — phone

Layout coordinates are CSS px at 1366 × 860. Screenshots are 800 px wide renders (×0.585).

## Page layout (full-bleed, no page title)
- Main area x240→1366. No H1 on this page (the app has an "Orders" title string but the page shows only the tab bar).
- **Top bar** (y0–80 Live / y0–69 Day, bottom hairline rgba(10,8,5,0.12)), padding 16/24:
  - Tab buttons **Live** (x264 y22 w60 h36) and **Day orders** (x332 w108 h36): 11px uppercase,
    radius 2 px. Active = red text #B52626 on tint rgba(139,26,26,0.08) + border rgba(139,26,26,0.25);
    inactive = #4A4540 text, border rgba(10,8,5,0.24), transparent.
  - Live only: caption "2 ACTIVE" (11px uppercase #837A71) right of the tabs = number of tables with an open session.
  - Live only: **Refresh** ghost button at the far right (x1234 y16 w108 h47, border rgba(10,8,5,0.24)).
    The floor also auto-refreshes every 12 s; the open bill every 10 s.
- Body splits into **floor** (left, flex 6, x240–934, scrolls) and **detail panel** `aside`
  (right, flex 4, x934–1366, min-width 320, bg #FDFBF8, left hairline).

## Tab 1 — Live
**Purpose:** See every table right now, and tap one to see its open bill.

### Status filter chips (y96, h32, radius 8 px, 11px uppercase)
**All** (x264 w52) · **Open** (x324 w63) · **Bill requested** (x394 w128) · **Calling** (x530 w82) ·
**Empty** (x619 w71). Selected chip = red tint style. Horizontal scroll on narrow screens.
Empty result → centred italic Cormorant 20px grey "No tables match this filter."

### Table cards (grid, auto-fill min 150 px; 4 columns of 153 px, gap 11–12 px)
Card: radius 4, padding 16, min-height 88 (109 when it has a second line).
- Top row: table number in Cormorant 24px ("T-1") + 8 px status dot at right.
- Status label 11px uppercase; occupied tables add "1 ORDER · 14.070" (11px grey).
- Status styles:
  | State | Label | Background | Border | Text/dot |
  |---|---|---|---|---|
  | Empty | EMPTY | #FFFFFF | rgba(10,8,5,0.12) | grey #837A71, dot rgba(10,8,5,0.24) |
  | Occupied | OPEN | rgba(139,26,26,0.08) | rgba(139,26,26,0.25) | red #B52626, dot #8B1A1A |
  | Bill requested | BILL REQUESTED | rgba(230,126,34,0.10) | rgba(230,126,34,0.4) | amber #B5701A |
  | Calling | CALLING | rgba(192,57,43,0.10) | rgba(192,57,43,0.4) | dark red #8B1A1A |
  | Reserved | RESERVED | 8 % navy | #1A4A6B | navy; extra line "Name · 4p · 7:30 PM" |
- Selected card: solid #8B1A1A background, white table number, label 80 % white, dot 70 % white.
- Sort order: Calling → Bill requested → Open → Reserved → Empty, then by table number.
- If the owner has several branches, cards are grouped under "BRANCH NAME · n" dividers (hairline – label – hairline).
- Demo floor: T-1 OPEN "1 ORDER · 14.070", T-2 OPEN "0 ORDERS · 0.000", T-3…T-8 EMPTY.

### Pickup strip ("PICKUP · CURBSIDE · DELIVERY · n")
Only shows when there are open takeaway / curbside / delivery / walk-in orders (none at the time of study,
so not screenshotted). Above the table grid: a divider "PICKUP · CURBSIDE · DELIVERY · 3" between two
hairlines, then a horizontally scrolling row of cards (min-width 168, radius 4, white-ish surface,
**3 px left border: green #2D6A4F when something is ready, red #8B1A1A otherwise**). Each card:
pickup number (Cormorant 20px) + type caption at right ("Takeaway", "Curbside", "Delivery", "Walk-in");
curbside cards add a yellow number-plate chip (#F2C200 bg, #111 bold 12px, radius 3, e.g. "50055 MR")
and the car type; optional customer name; bottom line "Owing 6.510" (amber) or "Paid" (green), plus
" · ready" or " · cooking". Tapping a card opens its bill in the right panel like a table.

### Detail panel (right)
- Nothing selected: centred italic Cormorant 20px grey "Select a table to view its orders."
- Header (sticky, y80–169, bottom hairline): table number Cormorant 32px light ("T-1") at (959,106);
  right-aligned "OUTSTANDING" label + amount Cormorant 24px "14.070" + OMR glyph.
  If bill requested: amber label "BILL REQUESTED" under the number; if calling: red "CALLING WAITER" or "REQUESTING BILL".
- One white card per order (x959 w383, radius 4, border rgba(10,8,5,0.12)):
  - Header row: 8 px status dot (amber = preparing, green = ready, grey = served/pending) +
    "#3915 · 02:15 AM" (11px #4A4540) + status word in colour ("Preparing" amber #B5701A) +
    order total right "14.070" 13px bold + OMR glyph.
  - Line items, divided by hairlines, 13px: "×1" bold + dish name, price bold at right.
    T-1: ×1 Slow-Cooked Lamb Shuwa 6.900 · ×1 Roasted Garlic Hummus 1.800 · ×1 Saffron Karak 0.700 ·
    ×1 Saffron Milk Cake 2.400 · ×1 Spanish Latte 1.600.
  - Totals block 11px uppercase grey: SUBTOTAL 13.400, TAX 0.670 (also possible: DISCOUNT,
    SERVICE CHARGE, TIP, DELIVERY FEE).
- Footer: 1 px strong rule, "SESSION TOTAL" (11px uppercase) + "14.070" Cormorant 24px + OMR glyph.
- Seated table, no orders: italic "No orders yet." then SESSION TOTAL 0.000.
- Empty table: italic "Table T-3 is empty." + small "← BACK" link under it.
- Reserved table (no session): navy-bordered card with calendar icon, "Booked" (+ amber pill
  "unconfirmed" if pending), guest name, date · time, "4 guests", optional notes in italic quotes, and for
  managers/owners a red "Cancel reservation" text button → dialog "Cancel this reservation?"
  "<Name>'s booking will be released." with **Keep** / **Cancel reservation** (not pressed in study).

## Tab 2 — Day orders
**Purpose:** Look back at every bill per table for any chosen day (today by default).
- Top bar shows only the two tabs (no Refresh / active count).
- **Date field** (x264 y85 w150 h49): read-only input, value "02/12/2026", placeholder "DD/MM/YYYY",
  calendar icon at right, 2 px red underline when focused. Click → calendar popover (~300 × 315,
  white, shadow): "←  December 2026  →" (Cormorant), weekday row M T W T F S S, day numbers in Cormorant,
  selected day = solid #8B1A1A square with white number, red "TODAY" link at bottom-left.
- Right of the date: summary caption "3 TABLES · 31.500" (x812 y101).
- Cards (same grid, 153 × 109): "T-101" Cormorant 24px, "1 ORDER" 11px uppercase #4A4540, total "19.530" grey.
  Curbside cards are "C-101" with a yellow plate chip "50055 MR" next to the number (card height 148).
- Today's demo: T-101 1 order 19.530 · T-102 1 order 1.890 · T-103 1 order 10.080.
- 05/11/2026 demo: "38 TABLES · 1310.570": C-101 … C-129 curbside cards, T-1 5 orders 63.105, T-2 5 orders
  122.640, T-3 4 orders 133.035, T-4 7 orders 84.525, T-5 6 · 92.140, T-6 4 · 68.515, T-7 8 · 161.655,
  T-8 7 · 185.640, T-102…T-114 single orders.
- No orders: italic "No orders on this day." (left) and "Select a table to see its orders for the day." (right).
- **Opening a bill (day view):** tap a card → it turns solid red; right panel header "T-101" (Cormorant 32px)
  + "1 ORDER TODAY" caption, right "DAY TOTAL" + "19.530" OMR. Each order card shows:
  "#261202-995B67" + kitchen ticket "KOT-ON-0030" (grey), time "08:38 AM" + status ("Preparing" amber /
  "Served" grey), total in green #2D6A4F "19.530" with "PAID" under it (green, 11px uppercase),
  "SERVED BY MONTHER ALSADRANI" caption, items (×2 Slow-Cooked Lamb Shuwa 13.800, ×1 Chargrilled
  Mishkak Platter 4.800), SUBTOTAL 18.600, TAX 0.930, and TIP lines where present (e.g. TIP 2.000).
  Ticket prefixes seen: KOT-ON (online/QR), KOT-TA (table), KOT-CAR (curbside).
- Phone back link in the panel: "← Tables".

## Phone (390 × 844)
Top bar ☰ + ORDERA. Tabs row "LIVE | DAY ORDERS  2 ACTIVE", Refresh button wraps to its own line.
Filter chips scroll sideways (EMPTY off-screen). Table cards in 2 columns (~163 px). Tapping a table
replaces the floor with the bill full-screen, with "← FLOOR" link above the table number (Day orders: "← Tables").

## Proposed walkthrough topics

### admin.orders.live-floor — Watch your tables live
Subtitle: See which tables are open, waiting for the bill or calling. Route `/orders`.
1. Orders opens on "Live" with the table grid. — Orders shows every table and what is happening at it now.
2. Highlight T-1 and T-2 red cards. — Red cards marked “Open” have guests seated with an open bill.
3. Highlight a white EMPTY card. — White cards marked “Empty” are free for new guests.
4. Point at "2 ACTIVE" next to the tabs. — The number next to the tabs counts tables with open bills.
5. Highlight amber/red card styles (animated example). — Amber means “Bill requested”; deep red means “Calling”.
6. Tap "Refresh" at the top right. — The floor updates by itself; tap “Refresh” to update at once.

### admin.orders.open-bill — Open a table's bill
Subtitle: Tap a table to see every item and the amount still owed. Route `/orders`.
1. Live floor, nothing selected, right panel "Select a table…". — Tap any table to see its bill on the right.
2. Tap T-1; card turns solid red. — Tap “T-1” to open its bill.
3. Right panel shows "OUTSTANDING 14.070". — “Outstanding” is the amount the table still has to pay.
4. Highlight order header "#3915 · 02:15 AM Preparing". — Each order shows its number, time and kitchen status.
5. Highlight item lines and SUBTOTAL / TAX. — Every dish is listed with its price, then subtotal and tax.
6. Highlight "SESSION TOTAL 14.070". — “Session total” adds up every order at this table.
7. Tap T-3 (empty): "Table T-3 is empty." — An empty table has no bill to show.

### admin.orders.filters — Find tables that need you
Subtitle: Filter the floor by status in one tap. Route `/orders`.
1. Live floor with chips row. — Use the chips above the tables to show only some tables.
2. Tap "Open"; only T-1 and T-2 remain. — Tap “Open” to see only seated tables.
3. Tap "Bill requested"; message "No tables match this filter." — Tap “Bill requested” to find tables waiting to pay.
4. Tap "Calling". — Tap “Calling” to find guests who pressed the call button.
5. Tap "Empty"; six free tables show. — Tap “Empty” to see which tables are free.
6. Tap "All". — Tap “All” to see the whole floor again.

### admin.orders.pickup-strip — Follow pickup, curbside and delivery orders
Subtitle: The strip above the tables tracks orders that are not at a table. Route `/orders`.
1. Live floor with strip "PICKUP · CURBSIDE · DELIVERY · 3". — Orders not at a table appear in a strip above the floor.
2. Highlight a card "C-101 · Curbside" with yellow plate "50055 MR". — Curbside cards show the car’s plate so staff find the car.
3. Highlight "Owing 6.510 · cooking" in amber. — Amber shows money still owed and that the food is cooking.
4. Card's left edge turns green; text "Paid · ready". — A green edge means the order is ready to hand over.
5. Tap the card; bill opens on the right. — Tap a card to see its full bill.

### admin.orders.day-orders — Look back at a day's bills
Subtitle: Pick any date and review each table's bills. Route `/orders`.
1. Tap "Day orders". — “Day orders” shows every bill from one day, table by table.
2. Highlight "3 TABLES · 31.500". — The top line shows how many tables ordered and the day’s total.
3. Tap the date field; calendar opens. — Tap the date to choose another day.
4. Tap "←" then "5"; grid fills with C- and T- cards. — Pick a day; curbside orders show as “C-” cards with plates.
5. Tap T-7 "8 ORDERS"; right panel lists 8 bills. — Tap a table to see every bill it had that day.
6. Highlight "PAID", "SERVED BY …", "TIP". — Each bill shows who served it, if it was paid and any tip.
7. Tap "TODAY" in the calendar. — Tap “Today” in the calendar to jump back to today.
