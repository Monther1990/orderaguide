# ORDERA POS — research notes (live app + its own UI text)

App: https://ordera-omcode.com/pos/ · demo tenant "Saffron Table UAT" · owner signed in · EN, day mode.
Viewport 1366 × 860. Screenshots are 800-wide renders (× 1.7075 = CSS px). Coordinates below are CSS px.
Where the live app could not be driven without changing data (sending an order, opening/closing a shift,
seating a table, applying a discount, voiding), the screen is described from the app's own code and
UI strings (research/i18n/pos-en-ar.json + the same dictionary inside the POS bundle). Those parts are
marked **(from app text)**.

Privacy: real staff, customer and credit-account names seen live are NOT copied. Invented stand-ins:
cashier "Maha Al Farsi", credit accounts "Blue Dhow Trading" / "Harbour View Clinic", guest phone 9000 0000.

## Purpose
The POS is the cashier's till. One screen shows every table and every takeaway/curbside/delivery ticket on
the left and the open bill of whatever you tap on the right. From here the cashier starts orders, adds
dishes, takes cash/card/on-account payment, splits bills, adds loyalty members, prints, and closes the
shift and the day.

## Screenshots
| # | File | State |
|---|---|---|
| 01 | 01-floor-en-desktop.jpg | floor, nothing selected (saved earlier) |
| 02 | 02-table-bill-en-desktop.jpg | T-1 bill open (saved earlier) |
| 03 | 03-collect-payment-en-desktop.jpg | Collect payment, Cash (saved earlier) |
| 04 | 04-floor-empty-panel-en-desktop.jpg | floor, "Tap a table to begin." |
| 05 | 05-new-takeaway-dialog-en-desktop.jpg | "+ Takeaway" dialog |
| 06 | 06-new-curbside-dialog-en-desktop.jpg | "+ Curbside" dialog |
| 07 | 07-new-delivery-dialog-en-desktop.jpg | "+ Delivery" dialog (mid fade-in) |
| 08 | 08-table-bill-selected-en-desktop.jpg | T-1 selected (crimson ring) + bill |
| 09 | 09-item-ticked-collect-split-en-desktop.jpg | one item ticked → "Collect 7.245" + "Split bill" |
| 10 | 10-split-selected-sheet-en-desktop.jpg | "Split selected" — how many ways |
| 11 | 11-collect-cash-change-en-desktop.jpg | Cash: tendered 20.000, change 5.930 |
| 12 | 12-collect-card-en-desktop.jpg | Card tab |
| 13 | 13-collect-on-account-en-desktop.jpg | On account tab (account list) |
| 14 | 14-split-portions-en-desktop.jpg | split into 2 → Portion 1/2 with Cash/Card |
| 15 | 15-guests-count-sheet-en-desktop.jpg | "How many guests?" sheet (from "Add order") |
| 16 | 16-orders-sync-popover-en-desktop.jpg | "Orders" = sync status popover |
| 17 | 17-printer-queue-popover-en-desktop.jpg | "Printer" popover (3 waiting) |
| 18 | 18-floor-calls-drawer-en-desktop.jpg | "Calls" → Floor calls drawer (empty) |
| 19 | 19-map-view-empty-en-desktop.jpg | Map view — "No floor map yet." |
| 20 | 20-filter-occupied-en-desktop.jpg | filter "Occupied" |
| 21 | 21-close-day-sheet-en-desktop.jpg | Close the day sheet |

## Shell (every POS screen)
- **Header** h60, bg #FDFBF8, bottom hairline. Left: logo 30×30 (x15) · restaurant name "Saffron Table UAT"
  Cormorant 24/300 (x56) · caption "POS" 11px uppercase muted (x233). When a shift is open, a caption
  "Shift 3h 12m" follows **(from app text)**.
- Right cluster (all h36, radius 2, 11px/500 uppercase, gap 12): **ع** (36×36, Readex 19px — language) ·
  moon (36×36, Night mode) · **Orders** (89 w, green dot = synced) · **Printer** (115 w, crimson text+border,
  crimson dot, badge "3" white on crimson 18×18 radius 8 when jobs wait) · **Rush** (58 w; when on: amber
  text/border on amber tint, label "Rush on") · **Calls** (64 w; crimson count badge when calls wait) ·
  **Sound** (82 w, green border/text + green dot; muted = crimson "Muted") · clock "10:43 PM" 15px/600 ·
  live dot 9px green (red = reconnecting) · [**Close shift** text link when a shift is open] · **Close day**
  (92 w, crimson border/text) · "<NAME> · Out" caption (sign-out; not touched).
- Rush is shown to owner / branch manager only; it saves instantly (not touched). Sound only mutes this device.
- **Body**: floor section (flex 6, padding 16, bg #F7F4EF) x0–832 · bill panel `aside` x832–1366 (534 w,
  bg #FDFBF8, left hairline).

## Floor (left)
- Row 1 (y76): caption "TAKEAWAY · WALK-IN · DELIVERY" (" · n" count when tickets are open) · buttons
  **+ Takeaway** **+ Walk-in** **+ Curbside** **+ Delivery** (h32, 11px uppercase, border strong, radius 2,
  padding 6×12). (+ "Other system" button only when that feature is on — not in this tenant.)
  When takeaway tickets are open they show as a horizontal strip of small cards under this row.
- Row 2 (y125): segmented **Grid | Map** (99×34 box, active = crimson text on 8% tint) · filter pills
  (h32, radius 8): **All** (active: crimson on tint, crimson-25% border) · **Occupied** · **Bill requested** ·
  **Calling** · **Reserved** · **Empty**. Filter keeps only matching tables (20). Empty result: "No tables
  match this filter." Tables sort calling → bill → occupied → reserved → paid → empty.
- **Table cards** grid 4 columns, 192×132, gap 11, radius 4, bg #FDFBF8, border 12% ink, **3px inline-start
  bar** (crimson = occupied, hairline = free). Padding 16.
  - Name "T-1" Cormorant 32/400.
  - Occupied: "1 order · 14.070 ر" 13px ink2 (amount 600) · "⏱ 35791 MIN · 4 PAX" 11px uppercase muted ·
    three 7px hollow dots + "UNPAID" 11px uppercase muted.
  - Free: "4 SEATS" 11px uppercase muted at the bottom.
  - Selected: 2px crimson outline + 4px crimson-8% ring.
- **Map** (19): "No floor map yet." (Cormorant italic 20 muted) + caption "Arrange this branch’s tables in
  ADMIN → TABLES & QR → MAP. The Grid tab works in the meantime." With a map: area tabs, tables drawn at
  their places, coloured by status (occupied crimson, bill amber, calling red, reserved blue, paid green,
  empty grey); tap opens the same bill.

## Bill panel (right) — table with an open session (02/08)
- Empty: "Tap a table to begin." Cormorant italic 20 muted, centred.
- Header: "T-1" Cormorant 32/300 (x857 y76) · "SESSION #S-3356" caption right · "👥 4 GUESTS" button (11px
  uppercase; opens the guests sheet, title "Set the cover count or guest details").
- Order block (x857, y178): checkbox (20px, radius 6) · "#261108-7BCCDB · Sun 8 Nov · 02:15 AM" 13/600 ·
  "KOT-TA-0001" caption · tag "UNPAID" (crimson on tint, 10px/600, radius 2) at right.
  Item rows (h36): checkbox 18px radius 5 · name 13px ink2 · − [1] + (28×28 boxes, qty 13/600) · **VOID**
  (crimson 11px uppercase text) · price 13/600 right (x1284–1342).
  Demo lines: Slow-Cooked Lamb Shuwa 6.900 · Roasted Garlic Hummus 1.800 · Saffron Karak 0.700 · Saffron
  Milk Cake 2.400 · Spanish Latte 1.600.
- **Loyalty** block (y464, top hairline): caption "LOYALTY" · inputs (underlined) "Email" | "Phone" ·
  "Name (optional)" + **Scan** (66×40) + **Add** (59×40).
- Totals block (y589, bg #FDFBF8, top hairline): SUBTOTAL 13.400 · TAX 0.670 (11px muted) · hairline ·
  SESSION TOTAL 14.070 ر (15/600) · PAID 0.000 ر ✓ (green) · OUTSTANDING 14.070 ر (20/600).
- Buttons (y770, h48): **Collect 14.070 ر** (primary black, 261 w) · printer icon button 52×48 (title
  "Print bill") · **Add order** (157 w). Caption under: "TICK ITEMS TO COLLECT OR SPLIT PER GUEST."
- When nothing is owed: primary becomes **Free table** (or **Delivered to car** for curbside).
- Ticking items (09): the order block turns crimson-tinted; bottom shows crimson count bubble "1" +
  "ITEM SELECTED" + "CLEAR" link; buttons **Collect 7.245 ر** (primary) + **Split bill** (ghost). If a whole
  order is ticked a red **Cancel order** button also appears.
- Free table **(from app text)**: "The table is free." (Cormorant italic) + full-width **New order** button.
  → sheet "Seat this table" (Table T-3 · grid 1–12 · 13 or more · + Add guest name or phone) with **Skip** /
  **Seat table**, then the order screen.

## Guests sheet (15)
Full-width bottom sheet (y382–860, bg white, top border), content 420 wide centred (x473): caption "TABLE T-1"
· "How many guests?" Cormorant 24/300 · 4×3 grid of 99×64 buttons with Cormorant 24 numbers (chosen = black
fill, cream text) · "13 OR MORE" + small input "—" + "CLEAR" · "+ ADD GUEST NAME OR PHONE" (crimson caption)
· **Cancel** (155) / **Save** (258, primary). Shown on "Add order" for a seated table. Cancelled.

## New ticket dialogs (05/06/07) — "+ Takeaway / + Walk-in / + Curbside / + Delivery"
Centred card 360 w, radius 4, padding 24, overlay 55%. Title Cormorant 24/300. Help caption 11px uppercase
muted. Underlined inputs with 11px uppercase labels. Buttons **Cancel** (117×63 ghost) + **Create & add items**
(182×63 primary; muted grey while required fields are empty). Nothing is created until that button.
- Takeaway: "New takeaway" — "A pickup number is assigned automatically. Customer details are optional." —
  Customer name · Phone.
- Walk-in: "New walk-in" — same fields.
- Curbside: "New curbside order" — "A pickup number is assigned automatically. The plate number is required;
  the type and colour help spot the car." — Car — type / colour (ph "Toyota Land Cruiser · white") · Plate
  number (ph "12345") · Customer name · Phone.
- Delivery: "New delivery" — "A delivery number is assigned automatically. The address is required." —
  Customer name · Phone · Delivery address.
- "Create & add items" is hard-coded English in the app (no Arabic); the help captions for takeaway/delivery
  too. Curbside hint has Arabic (posCurbsideHint).

## Order screen (from app text — opening it needs a seated table or a created ticket)
Large dialog min(1160, 100%) × min(92vh, 920), radius 8, over a 55% overlay.
- Head: "New order · T-1" (Cormorant 24) · ✕ (44×44). Search input "Search the menu…" (h48) + photo/text
  toggle (48×48, "Photos or text cards"). Category pills (radius 999, h40): **All** · Signature Mains · Small
  Plates · Desserts · Beverages …
- Body: menu (flex 3) — grid of dish cards min 150 w, h72: name 13px + price caption (e.g. "4.500"). Card with
  dishes on the ticket: crimson border + tint + crimson count bubble top-end. Sold out: 40% opacity
  "· Out of stock". Ticket (flex 2, min 340): empty "Tap a dish to start the ticket." / "Pick from the menu on
  the left." Lines: name · − qty + · **Hold** (52×32; held = amber "Held") · line price; under each line an
  input "Note for the kitchen…". Footer: "Discount code" input + **Apply** · Subtotal · Tax (5%) · TOTAL
  x.xxx ر · caption "COLLECT PAYMENT NOW" with **Not yet** | **Cash** | **Card** · primary **Review order ·
  n · x.xxx ر**.
- Review sheet: "Review order · T-1" + ✕ ("Back to menu"); lines with − qty +, **Remove**, held mark "⏸ Held",
  options in small grey text; buttons **Add more** (ghost) + **Send n to kitchen** (primary; "(holds wait)"
  if any line is held). Toast "Sending to kitchen…".
- **Options sheet** (dish with options): bottom sheet max 560, title = dish name + ✕. Each group: name
  (11px uppercase) + "Required" / "Optional" / "Choose up to n" on the right. Choices are rows h48: round
  (single choice) or square box, name 15px, "+0.300" price. Footer: − qty + (44×44) + primary
  **Add · 4.800 ر**. Missing required choice → red "Choose Rice Choice first". Demo: Saffron Chicken Machboos
  4.500, group "Rice Choice" (Required, max 1): Saffron Rice +0.000, Brown Rice +0.300.

## Collect payment (03/11/12/13) — bottom sheet max 480, radius 8 top
- "Collect payment" Cormorant 24 · amount 32/600 + rial at right.
- [Quick discount block, only when the restaurant has quick discounts **(from app text)**: caption "DISCOUNT"
  + chips (Cormorant 17, h44, border) with each discount's label. Tapping a chip applies it at once; then a
  green-bordered row "<label> · −0.700 ر" with **Remove**.] Not configured in this tenant.
- Method tabs (3 × 137×56): **Cash** · **Card** · **On account** (active = crimson text on tint).
- Cash: "TENDERED" + amount (24/600, "—" when empty) · after typing more than due: "CHANGE" + green amount ·
  keypad 3×4 (139×52, bg #FDFBF8, 20/600: 1–9, ".", 0, ⌫) · **Collect 14.070 ر** primary · **Cancel**.
  Tendered 20.000 → change 5.930.
- Card: "Run the card on the terminal, then record it here once it’s approved." · **Record 14.070 ر · Card**.
- On account: "Charge the bill to a house account — it settles later against the account." · list of
  account buttons (417×57, name 11px uppercase + "OWES 11.550 OF LIMIT 300.000" muted; over-limit red
  "— this bill would exceed the limit") · **Charge 14.070 ر · On account** (muted until one is picked).
  ("Record … · Card" and "Charge … · On account" are hard-coded English.)
- After paying, the bill shows "Payment complete ✓"; receipts print automatically if the Printer setting
  "Print receipt when paid" is ticked.

## Split bill (09/10/14)
Tick items → **Split bill** → sheet "Split selected" · "1 item(s) · 7.245 ر" · caption "TAP HOW MANY WAYS TO
SPLIT" · 3-column grid of 139×82 buttons: big number (32/600) + "3.623 EACH" caption (2…8) · **Close**.
Pick 2 → rows "Portion 1 3.622" / "Portion 2 3.623" each with **Cash** **Card** (66×40); a paid row shows
"Cash ✓". "← CHANGE SPLIT" link. When every portion has a method the split is saved and receipts print.
(Ticking a whole order and pressing Split bill opens the order split: 2–12 equal portions, with
"Cancel the split — collect normally".) Collect with ticked items = pay just those items.

## Void (from app text)
**VOID** on a line → sheet "Void Slow-Cooked Lamb Shuwa?" · body "A manager passcode is required to void. The
line is removed and the void is logged in the Void report." · "REASON" textarea (ph "e.g. guest changed their
mind, sent back, 86’d…") · "MANAGER PASSCODE" (ph "4–6 digit code from a manager") · **Cancel** / **Void item**.
Managers/owners do not need the passcode.

## Loyalty at the till (from app text, empty form seen live)
Type the guest's phone (or email), optional name → **Add** (or **Scan** their card QR: "Scan loyalty card",
"Point the camera at the QR on the member’s card.", or type the 6-char card code). Member line: "Name ·
phone" and points in gold at the right ("120 pts", or "3/5 stamps" for punch cards). Under it:
"Earns points on payment", "n more pts to redeem", or button **Email a code to redeem n pts** → input
"6-digit code from the guest" → **Redeem n pts · −x.xxx**. Punch card full: **Card full — redeem FREE item**.
Applied reward shows "★ Loyalty reward −x.xxx" with **Remove** (manager).

## Printing
- Printer icon button on the bill (52×48) prints the bill now (no confirmation). If the printer is offline:
  toast "Printer offline — bill queued, prints when it’s back."
- **Printer** header popover (17), 306 w: "PRINTER OFFLINE" (crimson) + **Try all (3)** · "Stopped trying —
  fix the printer, then Retry all" · job cards "Kitchen · T-102" / "05:08 PM · NO-PRINTER" with **Print**,
  **Browser**, **Discard** · **Clear all waiting (3)** (crimson) · checkboxes ☑ "Print kitchen ticket on send"
  ☑ "Print receipt when paid" · note "Choosing printers for this device is in Admin → Settings → Printers."
  When fine: "Printer ready", "Everything has printed.", "Recent — reprint" list.

## Orders popover (16)
"ORDERS SYNCED" (green) · warning text about browser storage · "Every order is on the server." Offline it
lists held orders ("Offline — holding", "Syncing orders", Retry/Discard).

## Calls (18)
Right drawer 401 w: "Floor calls" Cormorant 24 + "CLOSE". Empty: "All quiet on the floor." Call card: 3px
start bar (amber = bill, crimson = waiter), icon tile 36×36, table "T-4" Cormorant 32, caption "Bill request ·
2 min ago" / "Waiter call · now", status badge, optional guest note in italic quotes, buttons **On my way**
(primary, only while pending) + **Resolve**.

## Shift (from app text — a shift was not shown for this login)
- **Open shift**: bottom sheet max 440 (cannot be dismissed): "Open your shift" · "Count the drawer before
  taking the first order." · "OPENING CASH (ر)" big number input · "SHIFT LABEL (OPTIONAL)" with chips
  **Day** **Night** + input "e.g. Day, Night, Friday brunch…" · **Open shift** (primary, disabled until cash
  typed). Toast "Shift opened."
- **Close shift** (header link): sheet "Close shift" · "Opened 08:00 · float 20.000 ر" · "CASH COUNTED IN
  DRAWER (ر)" input · **Not yet** / **Close shift**. Then "Z-report": Cash sales · Amwal sales · Tips ·
  Refunds (−) · Orders · line · Expected cash · Counted · DISCREPANCY (green 0.000 / red) · **Done**.

## Close the day (21) — sheet max 460
Caption date "2026-12-02" · "Close the day" Cormorant 24 · "Collected today 31.500 ر" (15 / 17/600) · rows
Cash 31.500 · Card 0.000 · Online 0.000 · Tips 0.000 · Refunds 3.890 (crimson) · hairline · Opening float
0.000 · "Expected in drawer 27.610" · amber note "2 tables are still open (28.560). They carry into tomorrow —
closing is still fine." · "COUNTED CASH" big input ph "0.000" (then "Balances exactly." green or "1.250
short/over" red) · "NOTES (OPTIONAL)" · **Not yet** / **Close day** (primary, muted until counted). Opened and
closed with Not yet.

## Proposed walkthrough topics (desktop frame)
Areas: till-shift · till-orders · till-payment · till-extras (ids chosen not to clash with admin area ids).
- pos.till-orders.floor — the POS screen at a glance
- pos.till-orders.table — new order at a table (seat → dishes → review → send)
- pos.till-orders.takeaway — takeaway & walk-in tickets
- pos.till-orders.curbside-delivery — curbside & delivery tickets
- pos.till-orders.options — dish options, kitchen note, hold
- pos.till-orders.void — void a dish
- pos.till-payment.cash — cash with change
- pos.till-payment.card-account — card and on account
- pos.till-payment.split — split the bill
- pos.till-payment.discount — quick discount
- pos.till-payment.loyalty — loyalty at the till
- pos.till-payment.print — print the bill / printer queue
- pos.till-shift.open · pos.till-shift.close-shift · pos.till-shift.close-day
- pos.till-extras.calls · pos.till-extras.filters-map · pos.till-extras.top-bar
(Step sentences live in help/topics/pos/*/index.js.)
