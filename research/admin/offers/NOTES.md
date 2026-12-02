# Offers — `/offers`

## Purpose
Offers is where the owner or manager sets up ways to give guests a better price or a nudge to order
more. There are three kinds: **discount codes** (a code a guest or cashier enters, or a one-tap
"quick discount" button for staff), **seasonal offers** (an automatic discount or banner that runs
between two dates, e.g. Ramadan or National Day), and **pairings** (gentle "pairs beautifully with"
suggestions shown in the guest's cart).

Sidebar item "OFFERS". Three tabs at the top of the page.

## Screenshots
| file | state |
|---|---|
| 01-discount-codes-en-desktop.jpg | tab DISCOUNT CODES — list with TABLE10 |
| 02-new-code-drawer-en-desktop.jpg | "New discount code" drawer, default |
| 03-new-code-scope-one-item-en-desktop.jpg | Scope = "One item" → extra ITEM dropdown |
| 04-new-code-quick-button-ticked-en-desktop.jpg | quick-button box ticked → code auto-filled + "BUTTON CAPTION" |
| 05-seasonal-empty-en-desktop.jpg | tab SEASONAL OFFERS — empty |
| 06-new-seasonal-offer-drawer-en-desktop.jpg | "New seasonal offer" drawer (Percentage) |
| 07-new-seasonal-offer-free-item-en-desktop.jpg | Type = "Free item" → banner-only help text |
| 08-pairings-en-desktop.jpg | tab PAIRINGS — form card + 1 pairing |
| 09-discount-codes-en-phone.jpg | phone: codes table reduced to CODE / VALUE / STATUS |
| 10-code-detail-sheet-en-phone.jpg | phone: tap a code row → bottom sheet with details + REMOVE |

## Page frame (1366×860)
- `h1` "Offers" x280 y40 (Cormorant 32px weight 300).
- Tab bar y101, 44px tall, full width with 1px bottom line rgba(10,8,5,.12). Tabs are text buttons
  11px uppercase: "DISCOUNT CODES" (x280, 110w) · "SEASONAL OFFERS" (x413) · "PAIRINGS" (x552).
  Active tab: red text rgb(181,38,38) + 1px red underline rgb(139,26,26) the width of the label;
  inactive grey rgb(74,69,64).

---
## Tab 1 — DISCOUNT CODES
**Purpose:** create codes like "TABLE10" that take money off a bill, and "quick discount" buttons
staff can tap at payment time without typing a code.

- "NEW CODE" black button right-aligned x1207 y170 (120×48).
- Table card x280 y234 1046 wide (bg rgb(253,251,248), 1px border, radius 4px). Header cells have
  vertical dividers. Columns: "CODE" · "VALUE" · "MIN ORDER" · "USED" · "WINDOW" · "STATUS" · (actions).
- Demo row: CODE "TABLE10" (13px bold) with description below "UAT 10% DINING DISCOUNT" (caption) ·
  VALUE "10%" · MIN ORDER "1.000" · USED "1 / 20" · WINDOW "OPEN-ENDED" · STATUS badge "ACTIVE"
  (green) · outline red "REMOVE" button (81×34, border = red at 45%).
- Quick-button codes show a small "quick" tag (or their caption) next to the code.
- Statuses: "active" (green), "removed", "expired" (past end date), "used up" (max uses reached) —
  non-active rows are faded and show "REOPEN" instead of "REMOVE".
- Window column: "open-ended" or "until 2026-12-31".
- Empty state: "No discount codes yet."
- REMOVE (from app text; not clicked): confirm dialog "Remove TABLE10?" — "Guests and staff can no
  longer use this code. Its history stays in the reports, and you can reopen it any time." Buttons
  Cancel / "Remove". Toast "Code removed."
- REOPEN dialog: "Reopen TABLE10?" — "The code works again for guests and staff from now." For an
  expired code: "It expired on {date}. Pick a new end date, or leave it empty to keep it
  open-ended." + field "NEW END DATE". For a used-up code: "It has been used {n} times — its full
  limit. Set a higher limit, or leave it empty for no limit." + "NEW USAGE LIMIT" (placeholder ∞,
  error "Must be more than {n}."). Toast "Code reopened."

### "New discount code" drawer
Right drawer x926 y0 440×860, white, dim overlay; fields 15px with underline style, labels 11px caps.
| label | control | notes |
|---|---|---|
| CODE | text (285 wide) + "GENERATE" outline button (99×40) | Generate fills a random 8-char code, e.g. "QKTKIR0N" |
| DESCRIPTION | text | |
| TYPE | select: "Percentage (%)" (default) / "Fixed (rial)" | left half |
| VALUE | number text | right half |
| SCOPE | select: "Whole menu" (default) / "One category" / "One item" | |
| CATEGORY *(only when scope = One category)* | select: Choose… / Signature Mains / Small Plates / Desserts / Beverages / Special Room Services | appears to the right of Scope |
| ITEM *(only when scope = One item)* | select: Choose… / Saffron Chicken Machboos / Roasted Garlic Hummus / Saffron Milk Cake / Saffron Karak / … (20 dishes) | |
| MIN ORDER (﷼) | number | rial-sign icon in label |
| MAX USES (BLANK = ∞) | number | |
| STARTS | date (yyyy-mm-dd, calendar icon) | |
| EXPIRES | date | |
| Checkbox row (box with top border): "Show as a quick button on the collect screen" | checkbox on the right | help (11px caps grey): "WAITERS AND CASHIERS CAN TAP THIS TO TAKE THE DISCOUNT OFF A BILL BEFORE PAYMENT — NO CODE TO TYPE AND NO MANAGER NEEDED. IT APPEARS ON THE CURBSIDE SHEET, THE TABLE SHEET AND THE TILL, AND IS REPORTED BY WHO GAVE IT." |
| BUTTON CAPTION *(only when ticked)* | text, placeholder "Staff" (or "Staff 10%" once a value is typed), max 40 | help: "WHAT STAFF SEE ON THE BUTTON, AND WHAT THE GUEST SEES ON THE BILL. KEEP IT SHORT." |
When the box is ticked the code is auto-generated and a note appears under CODE (italic caps):
"STAFF NEVER TYPE THIS CODE — THEY TAP THE BUTTON. IT IS ONLY AN INTERNAL REFERENCE, FILLED IN FOR YOU."
Buttons (full width, stacked): "CREATE CODE" (black; grey/disabled until valid) then "CLOSE"
(outline). Toast after save: "Code created."

---
## Tab 2 — SEASONAL OFFERS
**Purpose:** a time-limited offer that applies automatically to every order (or shows a banner on the
guest menu) between a start and end date.
- "NEW OFFER" black button right (x1202 y170, 125×48).
- Empty state (Cormorant italic grey): "No seasonal offers yet."
- With offers (from app code): grid of cards (min 260px wide). Card: optional banner image 110px tall,
  name (h3), badge "{n}d left" (green, running) / "scheduled" (amber) / "ended" (red, card faded),
  caption "10% off · all menu", caption "2026-12-01 → 2026-12-31", red text button "End now" while
  running → confirm "End “{name}” now?" — "It disappears from the guest menu immediately." —
  button "End offer".

### "New seasonal offer" drawer (440 px, right)
| label | control | notes |
|---|---|---|
| NAME | text | |
| NAME (ARABIC) | text | |
| TYPE | select: Percentage (default) / Fixed amount / Buy one get one / Free item | |
| VALUE | number | |
| SCOPE | select: Whole menu / One category / One item (+ CATEGORY or ITEM select) | |
| STARTS / ENDS | dates side by side | |
| help (italic caps grey) | Percentage/Fixed: "WHILE THE OFFER RUNS IT COMES OFF EVERY ORDER AUTOMATICALLY — QR, TILL AND WAITER — AND SHOWS AS ITS OWN LINE ON THE BILL. IT NEVER STACKS WITH A DISCOUNT CODE: THE BIGGER ONE APPLIES." · BOGO/Free item: "BUY-ONE-GET-ONE AND FREE-ITEM OFFERS SHOW AS A BANNER ON THE GUEST MENU ONLY — THEY DO NOT CHANGE THE PRICE." |
| BANNER | "UPLOAD" outline button (image file; shows "Uploading…") | |
Buttons: "CREATE OFFER" (black, disabled until valid) and "CLOSE". Toast "Offer created."

---
## Tab 3 — PAIRINGS
**Purpose:** suggest a matching item in the guest's cart, e.g. "Complete it with Saffron Karak" when
they add Machboos.
- Left: form card x280 y170 380×435 (bg rgb(253,251,248), border, radius 4px):
  - Intro text (17px): “Pairs beautifully with” — quiet suggestions in the guest's cart.
  - "WHEN THE CART HAS": two selects side by side — "Item" / "Category" (110 wide) + "Choose…"
    (list of 20 dishes, or 5 categories when Category picked).
  - "SUGGEST": select "Choose…" + all dishes.
  - "LABEL (OPTIONAL)": text, placeholder "Pairs beautifully with".
  - "CREATE PAIRING" black full-width button (grey/disabled until both picked).
- Right (x683…1327): list of pairings, one line each, divider below:
  "Saffron Chicken Machboos" → "Saffron Karak" (red) “Complete it with Saffron Karak” (grey caption) ·
  red text button "REMOVE" at the far right.
- Toast after create: "Pairing created."

## Phone (390×844)
Tabs stay in one row; "NEW CODE" right-aligned; the codes table shrinks to CODE · VALUE · STATUS.
Tapping a row opens a bottom sheet (y454, full width, rounded top, grab handle): big code "TABLE10",
"ACTIVE" badge, description, 2×2 grid VALUE 10% · MIN ORDER 1.000 · USED 1 / 20 · WINDOW open-ended,
and an outline "REMOVE" button.

## Proposed walkthrough topics

### admin.offers.code — Create a discount code
Subtitle: A code guests or cashiers enter for money off. Route: `/offers` (Discount codes)
1. Discount codes tab with TABLE10 row — "Discount codes take money off a bill when the code is used."
2. Finger taps "New code"; drawer opens — "Tap “New code”."
3. Finger taps "Generate"; code fills — "Type a code, or tap “Generate” for a random one."
4. Description fills; Type "Percentage (%)"; Value 15 — "Add a description, then choose % or a fixed rial amount."
5. Scope dropdown → "One category" → Desserts — "Limit it to one category or one item if you like."
6. Min order 5.000, Max uses 50, Expires date — "Set a minimum bill, a usage limit and an end date."
7. Finger taps "Create code"; row appears ACTIVE — "Tap “Create code”. It works straight away."

### admin.offers.quick — Add a quick-discount button for staff
Subtitle: One tap at the till, no code to type. Route: `/offers` (Discount codes)
1. Drawer open — "Quick discounts are codes staff tap instead of typing."
2. Finger ticks "Show as a quick button on the collect screen" — "Tick “Show as a quick button on the collect screen”."
3. Code fills itself; note appears — "The code fills itself — staff never need to type it."
4. Value 10 — "Set the discount, for example 10%."
5. Button caption "Staff 10%" — "Write the button caption staff and guests will see."
6. Finger taps "Create code"; row shows "quick" tag — "Tap “Create code”. The button appears at payment."

### admin.offers.manage-codes — Remove or reopen a code
Subtitle: Stop a code, or bring it back. Route: `/offers`
1. Row TABLE10 with USED 1 / 20 — "Each row shows how often a code was used and until when."
2. Finger taps "Remove"; confirm dialog — "Tap “Remove” to stop the code. Its history is kept."
3. Finger taps "Remove" in dialog; row fades — "Confirm with “Remove”. The row fades out."
4. Finger taps "Reopen"; dialog — "Tap “Reopen” to use it again, with a new end date if needed."

### admin.offers.seasonal — Run a seasonal offer
Subtitle: An automatic offer between two dates. Route: `/offers` (Seasonal offers)
1. Seasonal tab empty — "Seasonal offers apply by themselves between two dates."
2. Finger taps "New offer" — "Tap “New offer”."
3. Name "National Day" + Arabic name — "Give it a name in English and Arabic."
4. Type Percentage, Value 20, Scope Whole menu — "Choose the type, the value and what it covers."
5. Starts / Ends dates — "Pick the start and end dates."
6. Finger taps "Upload" for a banner — "Add a banner image for the guest menu."
7. "Create offer" → card with "20d left" — "Tap “Create offer”. The card counts the days left."

### admin.offers.pairings — Suggest a pairing
Subtitle: Help guests add the perfect side or drink. Route: `/offers` (Pairings)
1. Pairings tab — "Pairings suggest a matching item in the guest's cart."
2. "When the cart has" → Item → Saffron Chicken Machboos — "Pick the dish (or category) that triggers it."
3. "Suggest" → Saffron Karak — "Pick what to suggest."
4. Label fills "Complete it with Saffron Karak" — "Optionally write your own label."
5. "Create pairing" → line appears on right — "Tap “Create pairing”. It appears in the list."
