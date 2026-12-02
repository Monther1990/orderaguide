# Inventory — research notes (Saffron Table UAT, day mode, 1366 px, EN)

Route `/inventory`. Page title "Inventory" (Cormorant 32px/300). Tabs (11px uppercase pills, 36px tall,
2px radius; active = crimson text on accent-tint with accent-border):
Stock · Purchases · Adjustments · Stocktake · Transfers · Ingredients · Recipes · Production · Vendors · Storage · Packaging

Admin shell: sidebar 240px (#fdfbf8, hairline right border). Brand block (logo + "Saffron Table UAT" + "ADMIN").
Items (11px uppercase, icon 20px, 42px pitch): Dashboard, Orders, Menu, Tables & QR, Curbside QR, Inventory,
Team, Shifts, Analytics, Expenses, Reporting System, Accounting, Credit accounts, Team performance,
Reservations, Refunds, Feedback, Offers, … Active item crimson (#b52626). Footer: user chip, theme / ع / settings.
Main content starts x=280 (40px gutter), h1 at y=40.

## Purpose (whole Inventory area)
Inventory is where the restaurant keeps track of everything it buys and uses up — raw ingredients
(rice, lamb, milk), packaging (boxes, cups, bags) and dishes that are counted by the piece. The manager
or owner uses it every day: record each delivery, write off what was spoiled, count the fridge, and see
how many plates of each dish can still be made and what each plate really costs.

How the tabs connect (the story for the overview animation):
1. **Vendors** — the suppliers you buy from.
2. **Purchases** — a delivery from a vendor *adds* stock and updates the average cost; a return removes it.
3. **Ingredients** — the list of raw items, their unit, cost and how much is on hand.
4. **Recipes** — what one plate of each dish is made of → gives the cost/profit and the "≈ plates left".
5. Orders sell dishes → the recipe ingredients come **off stock automatically** (Stock tab "≈" counts drop).
6. **Production** — batch-cook a prep item (e.g. Spiced Lamb Filling) from raw ingredients; dishes then draw from the pot.
7. **Packaging** — boxes, cutlery and bags that go out with takeaway/curbside/delivery orders also come off stock.
8. **Adjustments** — record wastage, staff meals or a correction.
9. **Stocktake** — physically count; the system fixes the difference. **Storage** groups items by room so
   you can count room by room. **Transfers** moves stock between branches (needs 2+ branches).
10. **Stock** — the summary: what each dish can still sell, what is low, history of every movement.
Note (from the app's Settings text): while “Limit sales by ingredient stock” is OFF, ingredients are still
deducted and Inventory still shows how many can be made — nothing is hidden or refused. When ON, a recipe
dish at 0 shows “Not available” to guests and staff and a batch the store cannot supply is refused.

### Shared visual language (all tabs, 1366 px)
- Section header: h2 Cormorant 24px/300 #0a0805 at x=280,y=213; subtitle 11px Instrument-Sans-like
  ("Inst") 500 uppercase #837a71 at y=245. Primary action button top-right (right edge x=1326, y=214):
  black #0a0805, text #f7f4ef 11px uppercase letter-spaced, 48px tall, 2px radius, label starts with "+ ".
- Tables: wrapper #fdfbf8, 1px border rgba(10,8,5,.12), radius 4px; th 11px uppercase #837a71, 38px tall;
  td 13px #0a0805 (numbers 600), rows 42–54px, hairline row dividers.
- Tags (10px/600 uppercase, 2px radius, ~22px tall): amber #b5701a on 14% tint (RECIPE, LOW, CONSUMPTION);
  crimson #8b1a1a on 8% tint (RETURN, WASTAGE); green #2d6a4f on 14% tint (RECEIPT, VAT).
- Row text-buttons: "EDIT" crimson #b52626 11px uppercase, "REMOVE" muted #837a71. Small outline buttons
  (e.g. "+ ADD LINE", "+ ATTACH") 11px uppercase, 1px border rgba(10,8,5,.24) (dashed for attach/Ingredients →).
- Right drawer (New/Edit forms): x=846, 520px wide, white, full height, page behind dims (grey backdrop).
  Title Cormorant 24/300 at x=871,y=24; optional subtitle 11px uppercase muted; "CLOSE" 11px muted top-right.
  Labels 11px uppercase muted; text inputs = underline only, 41px tall, 15px text; selects = 34px white boxes,
  hairline border, 2px radius, 11px uppercase value + chevron. Sticky footer band (y=763, hairline top) with
  full-width 48px primary button: muted #837a71 while the form is incomplete, black when ready.
- Custom dropdown (listbox): white panel under the field, rows 34px, 11px uppercase #4a4540; selected row
  crimson text on 8% crimson tint with ✓ at right. Long pickers have a "TYPE TO SEARCH…" box on top
  (crimson underline) and a scrollbar.
- Remove confirm dialog: centered 390px white card on dim backdrop; 52px round crimson-tint badge with
  trash icon; h2 Cormorant 24/300 (“Remove …?”); body 15px #4a4540; two 48px buttons side by side:
  “CANCEL” (outline) | “REMOVE” (crimson #8b1a1a fill, white text).
- Currency: amounts shown with 3 decimals; the OMR symbol is a small rial glyph image (title "OMR").

## Stock
**Purpose:** the quick health check of what you can sell. For each dish it shows how many are in stock —
counted directly, or worked out ("≈") from the ingredients in its recipe — its low/max marks and plate cost,
and lets you open the movement history of any dish.
Banner: "Ingredient stock is for information only — dishes are not hidden or refused when it runs out.
Switch on “Limit sales by ingredient stock” in Settings once your counts are right."
Filters: All · Low stock · Out of stock · Untracked
Table cols: Item · In stock · Min · Max · Avg cost · Auto-disable · Restock · (History/Log)
- Dish with own count (Chargrilled Mishkak Platter): editable In stock 37, Min 5, Max —, avg 1.650, auto-disable checkbox, restock "+" input + ADD, HISTORY.
- Dish made from a recipe: tag RECIPE (amber #b5701a on 14% tint), In stock "≈ 17" (estimated from ingredients), Min 7, Max 87, avg 2.336, "AUTO", button "INGREDIENTS →", LOG.
- LOW tag when at/below min (Roasted Garlic Hummus ≈19 / min 19; Saffron Karak ≈36 / 36).
- Untracked dish: "TRACK" link (Saffron Garden Bowl, Smoked Beef Ribs, …).
Dishes: Grilled Tiger Prawns, Hammour in Spinach Cream, Lamb Madfoon, Lamb Sambousek, Premium Charcoal Service,
Roasted Garlic Hummus, Saffron Chicken Machboos, Saffron Karak, Saffron Milk Cake, Shish Taouk Plate,
Slow-Cooked Lamb Shuwa, Spanish Latte, Spicy Chicken Masala, Strawberry Mint Cooler, Strawberry Panna Cotta,
Warm Chocolate Brownie, Water Refill.

## Purchases (Purchases & GRN)
**Purpose:** the delivery book. Every time a supplier delivers, you record a goods receipt (GRN): what came,
how much, at what price — stock goes up and the average cost is updated. Goods sent back are a return.
You can attach a photo/PDF of the supplier's invoice and fix a receipt later with Edit.
Heading "Purchases & GRN" (Cormorant ~24px) + sub "RECEIVE STOCK FROM A VENDOR, OR SEND GOODS BACK."
Primary button (black, top-right): "+ NEW GOODS RECEIPT". Filters: FROM / TO (DD/MM/YYYY), TYPE "ALL TYPES".
Summary right: "14 DOCUMENTS" / "RECEIVED 1670.236 · RETURNED 6.300 · VAT 56.386".
Table cols: Date · Type · Vendor · Reference · Items · Total · Attachments · By · (EDIT)
Type tag: RECEIPT (green tint) / RETURN (crimson tint). Total "36.225" + small "incl. VAT 1.725".
Attachments: "+ ATTACH" small button, or "📄 PDF" when attached.
Rows e.g. 7 Nov 2026 · RECEIPT · Oman Dairy Fresh · ODF-77290 · 1 · 36.225; 5 Nov 2026 · RETURN · Muscat Fresh Foods LLC · MFF-5512-R · 6.300;
Al Rawahi Poultry & Meat LLC ARP-21064 4 items 428.663; Gulf Spice & Tea Traders GST-3390; Muscat Fish Market Traders MFM-1102.

### New goods receipt drawer (right side, 520px, white #fff, full height)
Title "New goods receipt" (Cormorant 24/300) + sub "ADDS STOCK AND RE-WEIGHTS AVERAGE COST", "CLOSE" link top-right.
Fields (labels 11px uppercase muted; selects = 34px white boxes w/ hairline border 2px radius; inputs = underline):
- TYPE: "GOODS RECEIPT (ADD STOCK)" | "GOODS RETURN (REMOVE STOCK)"
- PURCHASE DATE: 02/12/2026 + calendar icon; help "The day the goods arrived. Today by default — pick the real day when recording late."
- VENDOR (OPTIONAL): "NO VENDOR" select
- REFERENCE NO. (OPTIONAL): placeholder "Invoice / delivery note"
- LINES — RAW INGREDIENTS OR MENU ITEMS: [SELECT INGREDIENT OR ITEM… ▾] [Qty] [Cost] ✕ ; "+ ADD LINE" (crimson outline small)
- Box: ☐ "This invoice includes VAT"
- ATTACHMENTS: two 48px buttons "📷 Take photo" | "📎 Photo or PDF";
  help "THE SUPPLIER'S INVOICE OR DELIVERY NOTE — TAKE A PHOTO, OR ADD A PDF. SEVERAL PAGES ARE FINE."
- NOTES (OPTIONAL)
- Sticky footer: full-width "RECORD" button (muted #837a71 when disabled, black when ready).

---------------------------------------------------------------------------------------------------
# Part 2 — deeper pass (screens 04–59)

## Stock — details you can open
Hover tooltips (title text) on recipe-dish cells: In stock "≈ 17" → “Limited by Tiger Prawns”;
Min → “Turns low at this count (from ingredient alerts)”; Max → “Possible if the limiting ingredient is
restocked”; Avg cost → “Recipe cost of one dish”. Limiting ingredients seen: Hammour Fillet, Lamb Shoulder,
Spiced Lamb Filling, Premium Charcoal, Tahini, Whole Chicken, Black Tea Leaves, Plain Flour.
Own-count dish row (Chargrilled Mishkak Platter): In stock / Min / Max are underline inputs (aria “Stock of…”,
“Low-stock threshold of…”, “Max-stock level of…”), checkbox “Auto-disable … when empty” (16px, crimson accent),
Restock input placeholder “+” + “ADD” (crimson text) — all of these SAVE, not touched.
Untracked dish rows (Saffron Garden Bowl, Smoked Beef Ribs, Spicy Chicken Masala, Strawberry Mint Cooler,
Strawberry Panna Cotta, Warm Chocolate Brownie, Water Refill): dashed “TRACK” button (muted) + restock “+”/ADD +
HISTORY. **Track** (not clicked) saves immediately: it switches the dish to its own count starting at 0
(code: quantity_available: 0) — after that the row would look like the Mishkak row.

### Log drawer — recipe dish (04-stock-log-drawer-recipe-dish-en-desktop.jpg)
Click “LOG” (outline square-ish button). Right panel x=951, 400px wide, white, left hairline, shadow
0 12px 40px rgba(10,8,5,.14), **no dim backdrop** (table stays visible on the left).
Title = dish name (Cormorant 24/300, x=976,y=24), “CLOSE” top-right. Empty state: *“No stock movement yet.”*
(Cormorant italic 15px muted) — recipe dishes have no own movements; their ingredients move instead.

### History drawer — own-count dish (05-stock-history-drawer-own-count-en-desktop.jpg)
Click “HISTORY” on Chargrilled Mishkak Platter. Same 400px panel. Scrolling list, newest first, rows ~41px
with hairline divider: left = change (13px/600; “-1”, “-2” crimson #8b1a1a; “+80” green #2d6a4f) + type
(11px uppercase muted: “ORDER”, “GRN”); right = “→ 37 · 7 Nov, 10:44 pm” (count after the move · date/time,
11px uppercase muted). Sample: -1 ORDER → 37 · 7 Nov 10:44 pm; … +80 GRN → 82 · 5 Nov 09:15 am (the delivery);
then -1/-2 ORDER rows back to 4 Nov. Only ORDER and GRN appear in this demo.

### Filters (06/07/08)
- “LOW STOCK” → empty state *“Nothing matches this filter.”* (centered Cormorant italic, y≈380). As observed,
  the two recipe dishes tagged LOW are NOT listed — this filter only looks at own-count dishes.
- “OUT OF STOCK” → lists all 12 RECIPE dishes + Water Refill (observed; their dish-level count is 0 even though
  ≈ plates are available) — a quirk; don't build an animation on it.
- “UNTRACKED” → every row except Chargrilled Mishkak Platter (recipe dishes + untracked dishes).
- Active filter pill = crimson text on accent tint + crimson border (same as active tab).

### “Ingredients →” button
Dashed 1px border, crimson-soft text, on every RECIPE row. Click → switches to the **Ingredients** tab
(whole list, not filtered to that dish).

### Phone (390 px) — 46-stock-en-phone.jpg, 58, 59
Sidebar becomes a top bar: ☰ left, “ORDERA” wordmark centered (Cormorant), 50px tall. h1 “Inventory”.
The 11 tabs become a 3-column grid of 44px-tall outline buttons (Stock/Purchases/Adjustments ·
Stocktake/Transfers/Ingredients · Recipes/Production/Vendors · Storage/Packaging). Banner wraps to 3 lines;
filter pills wrap (Untracked drops to line 2). Table keeps only ITEM · IN STOCK · MIN · MAX; “Avg cost 1.650”
moves under the dish name (13px muted). **Tap a row → bottom sheet** (grab handle, white, rounded top):
- Recipe dish (58): title, RECIPE tag, 2×2 grid IN STOCK ≈17 / MIN 7 / MAX 87 / AVG COST 2.336 (values 20px),
  heading “Ingredients in stock” (Cormorant 20), one card per ingredient: name, crimson-outline tag
  “LIMITS IT” on the limiting one, “≈ 17 plates” bold right, green progress bar, “On hand 4.3 kg” · “Per plate
  0.25 kg”. (Tiger Prawns ≈17, Basmati Rice ≈87, Olive Oil ≈277, Saffron ≈348.) Footer: “LOG” (outline) |
  “INGREDIENTS →” (black).
- Own-count dish (59): IN STOCK input 37 / AVG COST 1.650 / MIN 5 / MAX —, “Auto-disable” switch,
  “Restock” + “+” input + “ADD” outline button, then “HISTORY” and “SAVE”.

## Purchases — more
Type filter (15): “ALL TYPES” ✓ / “GOODS RECEIPT (ADD STOCK)” / “GOODS RETURN (REMOVE STOCK)” (truncated with …
in the 100px box). App also has “Clear filters”, pager “Page {page} of {pages}” “← Previous” “Next →” and empty
states “No purchases match these filters.” / “No purchases recorded yet.” (from app strings; not visible here).
All 14 rows (date · type · vendor · ref · items · total · by):
7 Nov RECEIPT Oman Dairy Fresh ODF-77290 1 36.225 (incl. VAT 1.725) Monther Alsadrani · 6 Nov RECEIPT Muscat
Fish Market Traders MFM-1102 2 84.200 Maha Al Farsi · 5 Nov RETURN Muscat Fresh Foods LLC MFF-5512-R 1 6.300 ·
5 Nov RECEIPT Oman Dairy Fresh ODF-77231 36.225 · 5 Nov RECEIPT Al Rawahi Poultry & Meat LLC ARP-21064 4
428.663 (incl. VAT 20.413) · 4 Nov RECEIPT Gulf Spice & Tea Traders GST-3390 4 246.330 (VAT 11.730) Omar Al
Balushi · 4 Nov Muscat Fish Market MFM-1077 84.200 · 3 Nov Oman Dairy ODF-77188 · 3 Nov Al Rawahi ARP-21007 2
74.130 · 2 Nov Muscat Fresh Foods MFF-5512 6 190.650 · 1 Nov Oman Dairy ODF-77120 · 1 Nov Al Rawahi ARP-20931 3
290.063 · 1 Nov Muscat Fish MFM-1041 84.200 · 2 Aug 2026 Muscat Fresh Foods GRN-UAT-001 4 42.900 (📄 PDF).

### Edit purchase drawer (16 top, 17 VAT part) — opened on ARP-21064, closed without saving
Title “Edit purchase”, sub “CHANGING A QUANTITY MOVES STOCK BY THE DIFFERENCE ONLY; A CHANGED PRICE CORRECTS
THE AVERAGE COST.” Fields: TYPE shown as plain text “Goods receipt (add stock)” (cannot be changed); PURCHASE DATE
05/11/2026 + calendar icon + help line; VENDOR (OPTIONAL) select “AL RAWAHI POULTRY & MEAT LLC”;
REFERENCE NO. (OPTIONAL) ARP-21064; LINES — RAW INGREDIENTS OR MENU ITEMS, each line = picker (≈245px) |
Qty (underline) | Unit cost (underline) | ✕:
WHOLE CHICKEN · KG — RAW 25 × 2.25 · LAMB SHOULDER · KG — RAW 40 × 4.7 · CHICKEN BREAST · KG — RAW 10 × 3.2 ·
CHARGRILLED MISHKAK PLATTER 80 × 1.65; “+ ADD LINE”.
VAT box (bordered, 2px radius): ☑ “This invoice includes VAT”; VAT % = 5; THE PRICES ABOVE ARE select
“BEFORE VAT” (options: BEFORE VAT / INCLUDING VAT); VAT AMOUNT 20.413; help “Worked out for you. If the
supplier’s invoice shows a different VAT (some items are zero-rated), type the figure on the paper.”;
summary box: Before VAT 408.250 · VAT 20.413 · **Invoice total 428.663** (13px, right-aligned numbers).
Then “Photos and PDFs are added or removed from the Attachments column in the list.”; NOTES (OPTIONAL);
footer black “SAVE”. (App also has error “Check the VAT: the rate must be 0–100 and the VAT cannot be more
than the invoice.”; removing a line asks “Remove this line?” — “Nothing is saved until you record it.”)

### Vendor picker (19)
NO VENDOR / AL RAWAHI POULTRY & MEAT LLC / GULF SPICE & TEA TRADERS / MUSCAT FISH MARKET TRADERS /
MUSCAT FRESH FOODS LLC / OMAN DAIRY FRESH (selected one crimson with ✓).

### Ingredient-or-item picker (18) — same 45-entry list in New goods receipt, New adjustment, New stocktake
Searchable (“TYPE TO SEARCH…”): 25 ingredients written “NAME · UNIT — RAW” (prep items “— PREP”):
Basmati Rice·kg, Black Tea Leaves·kg, Chicken Breast·kg, Chickpeas·kg, Espresso Beans·kg, Fresh Milk·l, Fresh
Spinach·kg, Garlic Sauce Cup·pcs, Hammour Fillet·kg, Kraft Meal Box·pcs, Lamb Shoulder·kg, Napkin Pack·pcs,
Olive Oil·l, Paper Carry Bag·pcs, Paper Cup 12oz + Lid·pcs, Plain Flour·kg, Premium Charcoal·kg, Rice Container
750ml·pcs, Saffron·g, Spiced Lamb Filling·kg — PREP, Sugar·kg, Tahini·kg, Tiger Prawns·kg, Whole Chicken·kg,
Wooden Cutlery Set·pcs; then the 20 menu dishes by name only (Saffron Chicken Machboos … Strawberry Mint Cooler).

### Attachments (20, 21)
Clicking “📄 PDF” (title “View attachments”) opens a full-screen dark viewer (rgba(12,10,9,.97)):
top-left “1 OF 1” / file name “Oman.pdf”, round ✕ (aria Close) top-right; centre a PDF tile ~70×88 with
“PDF”, file name, black “OPEN PDF” button, note “PDFS OPEN IN YOUR DEVICE’S OWN VIEWER.”; bottom toolbar:
“↗ Open original” · “📷 Take photo” · “📎 Photo or PDF” · “Remove” (crimson outline).
Clicking “+ ATTACH” opens the same dark screen titled “ATTACHMENTS” with *“No attachments yet”* and two buttons
“Take photo” | “Photo or PDF”. (Not used: they open the camera/file picker.)

### Phone (47-purchases-en-phone.jpg)
Header + black “+ NEW GOODS RECEIPT” side by side (button text wraps to 2 lines). FROM / TO date boxes side by
side, TYPE select below, summary right-aligned. Table: DATE (2 lines) · VENDOR (ref under name, 11px muted) ·
TOTAL (incl. VAT under) · 📎 column with dashed “+ ATTACH”. Type/Items/By/Edit columns hidden on phone.

## Adjustments
**Purpose:** write stock off (or correct it) when it did not leave through a sale: food that spoiled or was
dropped, staff meals, or a count that was simply wrong. Each record lowers (or, for corrections, raises)
the ingredient on hand and shows the money value lost.

Screen (22): header “Stock Adjustments”, sub “RECORD CONSUMPTION, WASTAGE, OR A MANUAL CORRECTION.”, button
“+ NEW ADJUSTMENT” (x=1146, 180px). Table (x=280, w=1046) cols: DATE · TYPE · REASON · ITEMS · ATTACHMENTS · BY.
Rows: 7 Nov, 04:05 pm · CONSUMPTION (NOT VIA ORDER) (amber tag) · Staff meals — week · 3 · + ATTACH · Omar Al
Balushi | 5 Nov, 09:50 pm · WASTAGE (SPOILAGE / DAMAGE) (crimson tag) · Two hammour fillets dropped during
service · 1 · Salim Al Rawahi | 3 Nov, 03:20 pm · WASTAGE · Jar dropped in the dry store · 1 · Maha Al Farsi |
2 Nov, 10:40 pm · WASTAGE · Fridge door left ajar overnight — milk spoiled · 1 · Maha Al Farsi.
Empty state (app string): “No adjustments recorded yet.”

**Row click → detail sheet (23)**: centered modal 560px (x=403, from y=103 to bottom), grab handle, title
“Consumption (not via order)” (Cormorant 24/400), amber tag “3 LINES”; 2×2 info grid (white cells, labels 11px
uppercase, values 20px/500): DATE 7 Nov, 04:05 pm · BY Omar Al Balushi · BRANCH Muscat Waterfront; reason in
quotes “Staff meals — week” (17px); ATTACHMENTS + “+ ATTACH”; line cards: Basmati Rice **−2.5 kg** (crimson 17px)
“Ingredient · Left after 27.6 kg · 2.964 OMR”; Chicken Breast −1.5 kg (left 9.75 kg, 4.800); Fresh Milk −2 l
(left 53 l, 1.382); box “Value lost **9.146**” (20px); note “Values use today’s cost — the price at the time
was not recorded.”; full-width outline “CLOSE”. (Corrections show “Value adjusted” instead.)

**New adjustment drawer (24)**: title “New adjustment”, sub depends on type: “QUANTITY TO REMOVE” (Wastage,
Consumption) or “USE A NEGATIVE VALUE TO REMOVE STOCK” (Correction). Fields: TYPE select — WASTAGE (SPOILAGE /
DAMAGE) ✓ / CONSUMPTION (NOT VIA ORDER) / CORRECTION (+/-); REASON (OPTIONAL) placeholder “e.g. Spoiled in
storage”; LINES — RAW INGREDIENTS OR MENU ITEMS: [SELECT INGREDIENT OR ITEM… ▾] [Qty] ✕ (Qty placeholder
becomes “+/-” for Correction); “+ ADD LINE”; ATTACHMENTS two 48px buttons “📷 Take photo” | “📎 Photo or PDF”
(second has dashed crimson border); help “A PHOTO OF WHAT WAS THROWN AWAY OR COUNTED — TAKE ONE NOW, OR ADD A
FILE. PHOTOS ARE MADE SMALLER BEFORE THEY UPLOAD.”; footer “RECORD” (muted until filled).
Phone (48): table squeezes; DATE wraps 4 lines, Attachments/By cut off at the right (scrolls sideways).

## Stocktake
**Purpose:** the physical count. Walk the fridge or store, type what you actually see; the system compares it
with what it thinks you have, records the difference (variance) and sets stock to the counted amount.

Screen (25): header “Stocktake”, sub “ENTER COUNTED QUANTITIES — THE SYSTEM COMPUTES THE VARIANCE AND
RECONCILES STOCK.”, button “+ NEW STOCKTAKE”. Table cols DATE · AREA · ITEMS · TOTAL VARIANCE · NOTES · BY;
one row: 7 Nov, 11:35 pm · Walk-in Fridge · 7 · **1.200** · Weekly walk-in count after close · Maha Al Farsi.
Rows are not clickable. Empty state (app string): “No stocktakes recorded yet.”

**New stocktake drawer (26, 27)**: title “New stocktake”, sub “VARIANCE = COUNTED − SYSTEM · BLANK LINES ARE
SKIPPED”. COUNT WHERE? select (aria “Storage Areas”): WHOLE BRANCH ✓ / CHARCOAL STORE / DRY STORE / PREP KITCHEN /
WALK-IN FRIDGE. Full-width outline button “LOAD COUNT SHEET — ALL INGREDIENTS & TRACKED GOODS” (label becomes
“LOAD COUNT SHEET — WALK-IN FRIDGE” when an area is picked). Pressing it only fills the form (nothing saved):
Whole branch → 25 ingredient lines + CHARGRILLED MISHKAK PLATTER; Walk-in Fridge → 7 lines (Chicken Breast,
Fresh Milk, Fresh Spinach, Hammour Fillet, Lamb Shoulder, Tiger Prawns, Whole Chicken). Each line: picker |
“Counted” input | ✕. “+ ADD LINE”, NOTES (OPTIONAL), footer “RECORD”.
Phone (49): cols DATE · AREA · ITEMS · TOTAL VARIANCE (Notes/By hidden).

## Transfers
**Purpose:** move stock from one branch to another (e.g. central kitchen to a second shop) — it subtracts at
the source and adds at the destination. Only works when the business has more than one branch.

Screen (28): header “Stock Transfers”, sub “MOVE STOCK BETWEEN BRANCHES.”, NO button; centered empty state
*“Transfers need more than one branch.”* (Cormorant italic 15px muted, y≈340). Saffron Table UAT has one branch
(Muscat Waterfront), so the list and form cannot be opened. From the app's text, with 2+ branches the screen
would show “+ New transfer”, a list (empty: “No transfers recorded yet.”), and a drawer “New transfer” — sub
“Subtracts at source, adds at destination”, fields “Source branch”, “Destination branch”, lines
(raw ingredients or menu items + qty), notes. Phone (50): same empty state.

## Ingredients
**Purpose:** the master list of raw materials — each with its unit (g, kg, ml, l, pcs), what one unit costs and
how much this branch has. Low-stock marks here drive the LOW tags and the "≈ plates" on the Stock tab.

Screen (09): header “Ingredients & raw stock”, sub “RAW MATERIALS WITH A UNIT AND PRICE, AND HOW MUCH IS ON HAND
AT THIS BRANCH.”, button “+ NEW INGREDIENT” (x=1138, 173px). Search underline input “Search ingredient…”
(240px) + amber outline pill “LOW STOCK · 2” (toggle filter, 10). Table cols: NAME · UNIT · COST / UNIT (OMR) ·
ON HAND · LOW AT · RESTOCK · (EDIT REMOVE). LOW rows first (amber tag, on-hand number amber #b5701a).
ON HAND and LOW AT are inline inputs that save when you leave the field; RESTOCK “+” input + “ADD” — not touched.
Data (unit · cost · on hand · low at): Black Tea Leaves kg 3 0.438 0.5 LOW · Tahini kg 3.2 0.76 1 LOW · Basmati Rice
kg 1.1857 15.78 5 · Chicken Breast kg 3.2 8 4 · Chickpeas kg 1 7.64 2 · Espresso Beans kg 9 2.746 1 · Fresh Milk
l 0.6909 36.26 3 · Fresh Spinach kg 1.2 1.32 1 · Garlic Sauce Cup pcs 0.04 298 100 · Hammour Fillet kg 9.8 2.88 2 ·
Kraft Meal Box pcs 0.12 357 100 · Lamb Shoulder kg 4.8 7.45 3 · Napkin Pack pcs 0.01 368 100 · Olive Oil l 3.2 4.165
2 · Paper Carry Bag pcs 0.06 109 100 · Paper Cup 12oz + Lid pcs 0.055 400 100 · Plain Flour kg 0.4 9.22 3 · Premium
Charcoal kg 0.342 50 8 · Rice Container 750ml pcs 0.09 340 100 · Saffron g 2.5 27.86 5 · Spiced Lamb Filling kg 4.86
2.26 1 · Sugar kg 0.45 8.1 3 · Tiger Prawns kg 7.5 4.3 2 · Whole Chicken kg 2.2846 11.8 4 · Wooden Cutlery Set pcs
0.03 318 100.
Empty states (app): “Add ingredients first, then build recipes.” / “Nothing matches.”

**New ingredient drawer (11, 12)**: “New ingredient” · NAME (ph “e.g. Basmati rice”) · NAME (ARABIC) ·
UNIT select [G ✓ / KG / ML / L / PCS] (230px) beside COST PER G (OMR) (ph “e.g. 0.0009”; label follows unit) ·
help “COST PER GRAM FOR RICE (E.G. 0.0009), OR PER KG FOR BEEF (E.G. 3.000) — WHICHEVER UNIT YOU USE IN RECIPES.” ·
bordered box BOUGHT AS: “1 [Carton, box, tin, jerry can…] = [10] [G ▾]” (pack-unit options follow the base unit:
g → G/KG) + help “Optional — e.g. 1 Carton = 10 kg, 1 Jerry can = 18 l, or 1 Box = 24 pcs. Receipts can then be
typed in packs and still land in the right unit.” · ON HAND NOW (G) (ph “e.g. 10”) | LOW-STOCK ALERT AT (G)
(ph “optional”) · help “OPENS THIS BRANCH’S RAW STOCK WITH THE AMOUNT YOU HAVE RIGHT NOW (LEDGERED AS A
RESTOCK).” · footer “SAVE”.
**Edit ingredient (13)**: same minus the on-hand/low fields; Black Tea Leaves / أوراق شاي أسود / KG / 3; SAVE black.
**Remove (14)**: “Remove ingredient?” — ““Black Tea Leaves” will be deleted. If a recipe or option still uses it,
you will be asked to take it out there first.” CANCEL | REMOVE (cancelled).
Phone (51, 57): cols NAME (cost “3 / kg” under) · ON HAND (with unit) · LOW AT. Tap row → bottom sheet: name +
LOW tag, grid ON HAND (input, amber) / LOW AT (input) / COST / UNIT “3 / kg” / UNIT kg; “Restock” + “+” + “ADD”;
dashed crimson “Remove”; footer “EDIT” (outline) | “SAVE” (muted until changed).

## Recipes
**Purpose:** say exactly what one plate of a dish is made of. The app then knows the plate cost, the profit and
food-cost %, the profit after takeaway packaging, and — with “Availability from ingredients” on — how many plates
can still be made, deducting the ingredients every time the dish sells.

Screen (29): header “Recipes”, sub “SEARCH A DISH, LIST WHAT IT’S MADE OF, AND SEE ITS COST AND PROFIT.”;
underline search “Search a dish by name…” (crimson underline, 370px) with a scroll list (white, hairline, 160px
tall) of the 20 dishes; below, centered italic *“Search and pick a dish to build its recipe.”*
(empty search result: “No dishes match.”).
Pick “Saffron Chicken Machboos” (30): dish name (Cormorant 20) + outline “CHANGE DISH”; row “Availability from
ingredients” + hint “Sellable count is what this recipe can make from the branch’s raw stock. Restocking an
ingredient updates the menu automatically; item-level stock stops counting this dish.” + switch (44×26, crimson
when on — saves, not touched). Left card (655px): cols INGREDIENT · QUANTITY · UNIT · COST; lines =
[BASMATI RICE (KG) ▾] [0.22] [KG ▾] 0.261 ✕ · OLIVE OIL (L) 0.02 L 0.064 · SAFFRON (G) 0.15 G 0.375 · WHOLE
CHICKEN (KG) 0.35 KG 0.800; TOTAL 1.499; “+ ADD INGREDIENT” (crimson outline) + black “SAVE RECIPE”.
Ingredient dropdown (31): searchable, the 25 ingredients as “NAME (UNIT)”, prep shown “SPICED LAMB FILLING (KG) ·
PREP”. Unit dropdown offers the same family (kg line: G / KG).
Right card (360px): table MENU PRICE 4.500 · INGREDIENT COST 1.499 (crimson label) “Food cost 33.3%” · NET PROFIT
3.001 (green 20px) “66.7% margin”; “PROFIT WHEN PACKED TO GO” table ORDER TYPE · PACKAGING · PROFIT: Takeaway
−0.160 “+0.060 per order” 2.841 · Curbside same · Delivery same.
Dish without recipe (32, Saffron Garden Bowl): switch off, “NO INGREDIENTS YET — ADD THE FIRST ONE BELOW.”,
amber notice “No ingredients on this recipe yet — the profit below counts the dish as free to make.”,
price 2.600, cost 0.000, profit 2.600 “100.0% margin”, packaging −0.150 → 2.450.
Removing a line asks “Remove this line?” — “Nothing changes until you press Save recipe.” (app string).
Phone (52): search + list full width.

## Production
**Purpose:** for things you cook in batches before service (a pot of sauce, filling, tea). Recording a batch
takes the raw ingredients off stock and adds the finished prep item; dishes linked to it then draw from that pot.

Screen (33): header “Production & Prep”, sub “BATCH-MAKE PREP ITEMS — BREWING A POT CONSUMES RAW INGREDIENTS AND
FILLS THE PREP ITEM’S STOCK.”, button “+ NEW PREP RECIPE”. Card 328×416 (#fdfbf8, hairline, 4px radius):
“Spiced Lamb Filling” (Cormorant 24) · “1 BATCH = 2 KG” · italic “Minced lamb shoulder, onion, seven spices —
cooled and portioned” · “2 KG LAMB SHOULDER · 0.1 L OLIVE OIL” · crimson “SERVES: LAMB SAMBOUSEK (0.08 KG)” ·
stat grid ON HAND 2.26 kg | MIN 1 kg | MAX — / BATCH COST 9.920 | BATCHES 4 (labels 10px uppercase, values 17px) ·
italic “LAST PRODUCED 6 NOV, 10:46 AM” · footer 3 buttons “Produce” (crimson) | “Edit” | “Remove” (muted).
(App strings: “Running low — produce {n} batch(es) to refill.”, empty “No prep recipes yet — start with the tea
pot or house sauce.”, “Not serving any menu item yet — Edit to connect dishes.”)
“Batch history” (20px) table: DATE · PREP ITEM · BATCHES · PRODUCED · TOTAL COST · UNIT COST · BY — 6 Nov 10:46 am
1 batch 2 kg 9.920 4.96 Maha Al Farsi; 5 Nov 10:18 am Omar Al Balushi; 3 Nov 10:29 am Maha; 1 Nov 10:37 am Omar.

**Produce drawer (34)**: “Produce — Spiced Lamb Filling”, sub “1 BATCH = 2 KG”; BATCHES MADE (underline, 1,
focused crimson); summary box: WILL PRODUCE 2 kg (crimson label) · − LAMB SHOULDER 2 kg · − OLIVE OIL 0.1 l ·
EST. COST 9.920; italic help “RAW INGREDIENTS ARE DEDUCTED AND THE YIELD IS ADDED TO THE PREP ITEM’S STOCK — ITS
UNIT COST UPDATES FROM WHAT THIS BATCH REALLY COST.”; NOTES (OPTIONAL) ph “e.g. Morning brew”; black “RECORD BATCH”.
(App may show “Suggested: {n} — refills the pot to your Max level.”)
**Edit drawer (35)**: “Edit — Spiced Lamb Filling”, sub “WHAT ONE BATCH IS MADE OF, AND HOW MUCH IT YIELDS”;
YIELD PER BATCH (KG) 2; ALERT WHEN BELOW (MIN KG) 1 | REFILL UP TO (MAX KG) ph “e.g. 5000”; INGREDIENTS PER BATCH:
[LAMB SHOULDER (KG)] 2 [KG] 9.600 ✕ · [OLIVE OIL (L)] 0.1 [L] 0.320 ✕ · “+ ADD INGREDIENT”; USED BY MENU ITEMS —
AMOUNT PER SERVING: [LAMB SAMBOUSEK ▾] 0.08 [KG] ✕ · “+ ADD MENU ITEM” (menu-item list = the 20 dishes);
italic help “SELLING A LINKED DISH DRAINS THIS POT AUTOMATICALLY; THE DISH HIDES FROM THE MENU WHEN THE POT RUNS
OUT.”; box BATCH COST 9.920 · COST PER KG 4.96; NOTES; black “SAVE RECIPE”.
**New prep recipe (36)**: PREP ITEM (WHAT THE BATCH PRODUCES) select: “＋ CREATE A NEW PREP ITEM…” (default) +
the existing ingredients; when creating: NAME (ph “e.g. Brewed Tea”), NAME (ARABIC, OPTIONAL), UNIT [G/KG/ML ✓/L/PCS],
YIELD PER BATCH (ML) ph “e.g. 5000”, MIN ph “e.g. 1000”, MAX ph “e.g. 5000”, ingredient line [INGREDIENT…] [Qty] —
✕, menu-item line [MENU ITEM…] [Qty] [ML], BATCH COST 0.000, COST PER ML —, NOTES ph “e.g. Steep 8 minutes,
strain”, “SAVE RECIPE” muted.
**Remove**: “Remove prep recipe?” — ““Spiced Lamb Filling” — recipes that were already produced are archived
instead, so the ledger keeps its history.” (cancelled). Phone (53): card full width.

## Vendors
**Purpose:** your supplier address book. Vendors are picked on every goods receipt; a vendor marked as adding
VAT makes new receipts start with VAT switched on.

Screen (37): header “Vendors”, sub “SUPPLIERS YOU RECEIVE STOCK FROM.”, button “+ NEW VENDOR”. Table NAME ·
CONTACT · PHONE · EMAIL · (EDIT REMOVE). Green “VAT” tag after VAT-registered names. Rows (use fake phones/emails
in any animation, e.g. +968 9000 0001 / orders@example.om): Al Rawahi Poultry & Meat LLC VAT · Saif Al Rawahi |
Gulf Spice & Tea Traders VAT · Anwar Al Lawati | Muscat Fish Market Traders · Juma Al Mukhaini · email “—” |
Muscat Fresh Foods LLC · Nasser Al Habsi | Oman Dairy Fresh VAT · Rashid Al Amri.
(The screenshot shows the demo's phone numbers/emails — blur them if the image is reused.) Empty: “No vendors yet.”
**New vendor drawer (38)**: NAME · CONTACT PERSON · PHONE | EMAIL · ADDRESS · PAYMENT TERMS (ph “e.g. Net 30”) |
CREDIT LIMIT · ☐ “This supplier adds VAT to its invoices” + help “New goods receipts from this supplier start with
VAT switched on. You can still change it on any invoice.” · SAVE (muted).
**Edit vendor (39)**: same + (when VAT ticked) SUPPLIER VAT NUMBER (OPTIONAL); Al Rawahi example: address
“Al Mawaleh Central Market, Seeb”, terms “Net 15”, credit limit 800.000, VAT no. “OM1100234567” (demo).
**Remove**: “Remove vendor?” — ““Al Rawahi Poultry & Meat LLC” will be removed.” (cancelled).
Phone (54): cols NAME (VAT tag under) · PHONE · EDIT/REMOVE stacked.

## Storage
**Purpose:** the rooms where stock is kept (walk-in fridge, dry store…). Assign each ingredient to a room so a
stocktake can load just that room's count sheet, and see what each room is worth.

Screen (40): header “Storage Areas”, sub “THE ROOMS YOUR STOCK LIVES IN — ASSIGN INGREDIENTS AND GOODS, THEN
STOCKTAKE AREA BY AREA.”, button “+ NEW AREA”. 3-column card grid (333×244, gap 24): name (Cormorant 24) ·
branch “MUSCAT WATERFRONT” (11px upper muted) · optional italic description · three stats (20px/600 over 11px
labels) RAW · GOODS · VALUE · footer “Contents” (crimson) | “Edit” | “Remove”.
Charcoal Store “Outside store beside the special room” 1 raw 0 goods 17.100 · Dry Store 9 / 0 / 145.121 ·
Prep Kitchen 1 / 0 / 10.984 · Walk-in Fridge 7 / 0 / 175.428.
Empty states (app): “No storage areas yet — start with the walk-in fridge.” / card “Empty — add what is stored here.”
**Contents drawer (41)**: title “Walk-in Fridge”, sub “WHAT LIVES IN THIS AREA — COUNTED TOGETHER AT STOCKTAKE”;
picker “ADD INGREDIENT OR TRACKED ITEM…” + muted “ADD” button (saves — not used). Picker lists items not yet here,
e.g. “BASMATI RICE · KG (MOVES HERE)” (already in another room), “GARLIC SAUCE CUP · PCS” (unassigned), plus tracked
dishes (Chargrilled Mishkak Platter, Saffron Garden Bowl, …). Section “RAW INGREDIENTS · 7”: Chicken Breast 8 KG,
Fresh Milk 36.26 L, Fresh Spinach 1.32 KG, Hammour Fillet 2.88 KG, Lamb Shoulder 7.45 KG, Tiger Prawns 4.3 KG,
Whole Chicken 11.8 KG, each with ✕ (asks “Remove from this area?” — “… will no longer be listed in {area}. Its
stock is not touched.”). Section “TRACKED GOODS · 0” — *“NOTHING HERE YET.”*
**New storage area (42)**: quick-pick chips (pill, 11px upper): WALK-IN FRIDGE · FREEZER · DRY STORE · BAR · PANTRY ·
PREP KITCHEN; NAME (ph “e.g. Walk-in fridge”); DESCRIPTION (OPTIONAL) (ph “e.g. Below 5°C — dairy & greens”); SAVE.
**Edit storage area**: NAME / DESCRIPTION / SAVE. **Remove**: “Remove storage area?” — ““Charcoal Store” will be
removed — its contents fall back to Unassigned.” (cancelled). Phone (55): cards one per row, full width.

## Packaging
**Purpose:** decide what every takeaway, curbside or delivery order is packed in — boxes, containers, cutlery,
sauce cups, bags, napkins. Those items are ingredients, so each one used comes off stock and its cost is counted
in the dish profit. Rules go from general to specific: default → category → single-dish exception, plus
per-order extras. Changes save as you make them (no Save button) — nothing was changed.

Screen (43, 45, 44): header “Packaging” + long intro (11px muted, sentence case): “What each dish is packed in when
it leaves the restaurant. A dish uses its own exception if it has one, otherwise its category, otherwise the
default for every dish; per-order items are added once. Boxes, bags and sauces are ingredients, so their cost comes
from your purchases and every one used comes off stock.”
Two columns: left sections (695px, #fdfbf8 cards) and right sticky card “Try an order” (320px, sticky top 16px).
Each packaging rule row: [ITEM · PCS — PRICE ▾] (246px) · qty underline (64px) · [WITH EVERY DISH ▾] (190px) · line
cost + OMR · ✕; under it order-type chips (pill 999px radius, 29px): Takeaway · Curbside · Delivery (on = crimson
text, 8% tint, crimson border) · Walk-in · Dine-in (off = muted outline). Chip toggles save — not touched.
Dropdowns: item list = 24 ingredients “NAME · UNIT — COST” (e.g. KRAFT MEAL BOX · PCS — 0.120); how-often =
WITH EVERY DISH / ONCE PER ORDER.
1. **Every dish (default)** (Cormorant 20) “Used by any dish whose category or dish has no packaging of its own.” —
   Kraft Meal Box ×1 with every dish 0.120; “+ ADD PACKAGING ITEM”.
2. **By category** “Every dish in the category gets these — e.g. Pizza: box + ketchup; Pasta: container + plastic
   fork.” + select “+ ADD A CATEGORY” (only DESSERTS · 3 DISHES left). Category blocks (name Cormorant 15 + “9 DISHES”,
   checkbox “No packaging”, ✕): Signature Mains — Rice Container 750ml 0.090, Wooden Cutlery Set 0.030, Garlic
   Sauce Cup 0.040 (every dish), Paper Carry Bag 0.060 (once per order) · Small Plates (3) — Kraft Meal Box 0.120,
   Wooden Cutlery Set 0.030 · Beverages (3) — Paper Cup 12oz + Lid 0.055 · Special Room Services (2) — *“Goes out
   with no packaging.”*
3. **Dish exceptions** “A dish that differs from its category uses only what is listed here. It starts as a copy of
   its category.” + select “+ ADD A DISH EXCEPTION” (desserts category + every dish “NAME · CATEGORY”).
   Chargrilled Mishkak Platter (SIGNATURE MAINS): Kraft Meal Box ×2 0.240, Garlic Sauce Cup ×2 0.080, Wooden
   Cutlery Set ×1 0.030, Paper Carry Bag once per order 0.060.
4. **Per order** “Added once to every order of the chosen types — napkins, wet wipes, or a bag per few dishes.” —
   Napkin Pack ×1 once per order 0.010.
**Try an order** (simulator, nothing saved): “Build a sample order to see exactly what it is packed in — from the
rules on screen, before you save.”; order-type chips (single choice, Takeaway on); dish lines [CHARGRILLED MISH… ▾]
− 1 + · [LAMB SAMBOUSEK ▾] − 1 + · “+ ADD DISH” (dashed); result list: Garlic Sauce Cup ×2 0.080 · Kraft Meal Box
×3 0.360 · Napkin Pack ×1 0.010 · Paper Carry Bag ×1 0.060 · Wooden Cutlery Set ×2 0.060 · **Packaging for 2
dishes 0.570**. (App: with no packaging ingredients yet → “You have no stock items yet. Add your boxes and cutlery
under Inventory → Ingredients first (unit pcs, with what each one costs you)…”)
Phone (56): one column; rule row wraps — item select + ✕, then qty + how-often + cost, then chips; Try an order
moves to the bottom (not sticky).

## Screenshot index (this pass)
04 stock log (recipe dish, empty) · 05 stock history (own count) · 06 filter Low (empty) · 07 filter Out of stock ·
08 filter Untracked · 09 ingredients list · 10 ingredients Low stock · 11 new ingredient · 12 unit dropdown ·
13 edit ingredient · 14 remove-ingredient confirm · 15 purchases Type filter · 16/17 edit purchase (top/VAT) ·
18 ingredient picker · 19 vendor picker · 20 attachment viewer · 21 attach (empty) · 22 adjustments list ·
23 adjustment detail · 24 new adjustment + type dropdown · 25 stocktake list · 26 new stocktake + area dropdown ·
27 count sheet loaded · 28 transfers empty · 29 recipes picker · 30 recipe (Machboos) · 31 recipe ingredient
dropdown · 32 empty recipe · 33 production · 34 produce drawer · 35 edit prep · 36 new prep recipe ·
37 vendors · 38 new vendor · 39 edit vendor · 40 storage areas · 41 area contents · 42 new area ·
43/45/44 packaging (top / by category / exceptions + per order) · Phone: 46 stock · 47 purchases ·
48 adjustments · 49 stocktake · 50 transfers · 51 ingredients · 52 recipes · 53 production · 54 vendors ·
55 storage · 56 packaging · 57 ingredient row sheet · 58 stock sheet (recipe dish) · 59 stock sheet (own count).
Desktop shots are 800 px wide (the pane scaled 1366 → 800); phone shots are cropped to 384 × 830.
Not opened: Track (saves instantly), Transfers form (needs 2+ branches), inline Restock/ADD, switches, chips,
✕ remove-line buttons, camera/file pickers, “OPEN PDF”.

## Proposed walkthrough topics (route /inventory for all; tab named in each)
Format: animation → narration (≤ 90 chars).

### admin.inventory.overview — How Inventory fits together
Subtitle: From delivery to plate — what each Inventory tab does.
1. Inventory opens on Stock; tab row glows one by one. → Inventory tracks what you buy, cook and sell.
2. Finger taps “Vendors”; supplier list slides in. → Vendors are the suppliers you buy from.
3. Taps “Purchases”; a RECEIPT row pulses green. → Each delivery you record here adds stock.
4. Taps “Recipes”; Machboos ingredient lines appear. → Recipes say what one plate is made of.
5. Taps “Stock”; “≈ 17” ticks down to 16. → When a dish sells, its ingredients come off stock.
6. Taps “Adjustments”, then “Stocktake”. → Write off waste in Adjustments; count shelves in Stocktake.

### admin.inventory.stock-check — See what you can still sell
Subtitle: Read the Stock tab and a dish's history. Tab: Stock.
1. Stock table highlighted. → Stock shows how many of each dish you can still sell.
2. Pointer hovers “≈ 17”; tooltip “Limited by Tiger Prawns”. → “≈” is worked out from the recipe's ingredients.
3. LOW tag on Roasted Garlic Hummus pulses. → A LOW tag means the dish has reached its low mark.
4. Tap “Log” on Grilled Tiger Prawns; side panel opens. → Tap “Log” to see the stock moves for a dish.
5. Tap “History” on Mishkak; -1 ORDER and +80 GRN rows. → Each sale shows as ORDER, each delivery as GRN.
6. Tap “Ingredients →”; Ingredients tab opens. → Tap “Ingredients →” to check the raw stock behind it.
(Phone variant: tap a row → sheet “Ingredients in stock” with the “LIMITS IT” tag.)

### admin.inventory.stock-restock-dish — Top up a dish you count by hand
Subtitle: For dishes counted as whole pieces. Tab: Stock.
1. Mishkak row highlighted (In stock 37). → Some dishes are counted by the piece, not by recipe.
2. Tap the Restock “+” box, type 20. → Type how many you added in the Restock box.
3. Tap “Add”; In stock changes 37 → 57. → Tap “Add” and the count goes up straight away.
4. Tap Min, type 5. → Set Min so the dish is flagged LOW in time.
5. Tick the Auto-disable box. → Tick Auto-disable to hide the dish when it reaches zero.

### admin.inventory.purchases-receive — Record a delivery
Subtitle: Add a supplier's goods to stock. Tab: Purchases.
1. Purchases list. → Purchases is your book of deliveries and returns.
2. Tap “+ New goods receipt”; drawer slides in. → Tap “+ New goods receipt” when goods arrive.
3. Pick Vendor “Oman Dairy Fresh”, type reference. → Choose the vendor and type the invoice number.
4. Line picker: search “milk”, pick Fresh Milk · L, qty 50, cost 0.69. → Add each item with its quantity and cost.
5. Tick “This invoice includes VAT”; totals appear. → Tick VAT if the invoice has it; the totals work out.
6. Tap “Take photo”. → Snap the supplier's invoice so it stays with the receipt.
7. Tap “Record”; new RECEIPT row on top. → Tap “Record” — stock and average cost update.

### admin.inventory.purchases-return — Send goods back
Subtitle: Remove returned goods from stock. Tab: Purchases.
1. Tap “+ New goods receipt”. → Returns use the same form as deliveries.
2. Type → “Goods return (remove stock)”. → Switch Type to “Goods return (remove stock)”.
3. Pick the vendor, the returned item and qty. → Pick the supplier and what you are sending back.
4. Tap “Record”; red RETURN row appears. → Tap “Record” — the stock goes down.

### admin.inventory.purchases-edit — Fix a delivery you already recorded
Subtitle: Change quantities, prices or VAT. Tab: Purchases.
1. Tap “Edit” on ARP-21064; “Edit purchase” opens. → Tap “Edit” on a receipt to correct it.
2. Sub-heading highlighted. → Only the difference moves stock; a new price fixes the cost.
3. Whole Chicken qty 25 → 24. → Change any quantity or unit cost.
4. “The prices above are” → “Including VAT”. → Say whether the prices you typed include VAT.
5. Totals box updates; tap “Save”. → Check the invoice total, then tap “Save”.

### admin.inventory.purchases-attach — Keep the invoice photo
Subtitle: Attach or view the paper invoice. Tab: Purchases.
1. Tap “+ Attach” on a row; dark screen opens. → Tap “+ Attach” to add the supplier's paper.
2. Tap “Take photo” (or “Photo or PDF”). → Take a photo, or choose a PDF.
3. Row now shows “📄 PDF”; tap it. → Tap the file badge to view it any time.
4. Viewer with “Open PDF”; tap ✕. → Open the original, or close with ✕.

### admin.inventory.adjustments-wastage — Record waste or staff meals
Subtitle: Write off stock that wasn't sold. Tab: Adjustments.
1. Adjustments list. → Adjustments records stock that left without a sale.
2. Tap “+ New adjustment”. → Tap “+ New adjustment”.
3. Type list: Wastage / Consumption / Correction. → Choose Wastage, Consumption or Correction.
4. Reason “Fridge door left open”; line Fresh Milk, qty 2. → Give a reason and the amount lost.
5. Tap “Take photo”. → Add a photo of what was thrown away.
6. Tap “Record”; new WASTAGE row. → Tap “Record” — the ingredient goes down.
7. Tap the row; sheet shows “Value lost 9.146”. → Tap a row to see what it cost you.

### admin.inventory.stocktake — Count the fridge
Subtitle: Make the system match the shelves. Tab: Stocktake.
1. Stocktake list. → A stocktake makes the system match what is really there.
2. Tap “+ New stocktake”. → Tap “+ New stocktake”.
3. Count where? → Walk-in Fridge. → Pick the room you are counting.
4. Tap “Load count sheet — Walk-in Fridge”; 7 lines fill. → Tap “Load count sheet” to list everything in it.
5. Type counted numbers; one left blank. → Type what you count; blank lines are skipped.
6. Tap “Record”; row with Total variance. → Tap “Record” — the differences are fixed and saved.

### admin.inventory.transfers — Move stock between branches
Subtitle: Only for businesses with two or more branches. Tab: Transfers.
1. Transfers shows “Transfers need more than one branch.” → Transfers move stock from one branch to another.
2. (Multi-branch mock) Tap “+ New transfer”. → With two branches, tap “+ New transfer”.
3. Pick Source branch and Destination branch. → Choose where it leaves and where it arrives.
4. Add lines, tap “Record”. → Add the items; stock leaves one branch and lands in the other.

### admin.inventory.ingredients-new — Add a new ingredient
Subtitle: Name, unit, cost and opening stock. Tab: Ingredients.
1. Ingredients list. → Ingredients is your list of raw materials.
2. Tap “+ New ingredient”. → Tap “+ New ingredient”.
3. Name “Basmati rice”, Unit → KG, Cost per kg 1.186. → Pick the unit you use in recipes and its cost.
4. Bought as: 1 Bag = 5 kg. → Optional: say how it is packed, like 1 bag = 5 kg.
5. On hand now 15, Low-stock alert at 5. → Enter what you have now and when to warn you.
6. Tap “Save”; row appears. → Tap “Save” — it is ready for recipes and deliveries.

### admin.inventory.ingredients-restock — Top up or correct an ingredient
Subtitle: Quick fixes from the list. Tab: Ingredients.
1. Tap “Low stock · 2”; two rows remain. → Tap “Low stock” to see what is running out.
2. Restock “+” on Tahini: 2, tap “Add”. → Type the amount and tap “Add” to top it up.
3. Tap “Low at”, change it. → Change “Low at” to move the warning level.
4. Tap “Edit”. → Use “Edit” to change the name, unit or price.
(Phone variant: tap the row → bottom sheet with the same fields and “Save”.)

### admin.inventory.recipes-build — Build a dish recipe and see its profit
Subtitle: Ingredients per plate, cost and margin. Tab: Recipes.
1. Recipes picker list. → Recipes say what one plate of a dish uses.
2. Type “mach”, tap Saffron Chicken Machboos. → Search for the dish and tap it.
3. “+ Add ingredient” → Basmati Rice (kg), qty 0.22. → Add each ingredient and the amount per plate.
4. Right card: Food cost 33.3%, Net profit 3.001. → See the plate cost, profit and margin straight away.
5. “Profit when packed to go” table highlighted. → See the profit after takeaway packaging too.
6. Switch on “Availability from ingredients”, tap “Save recipe”. → Save; every sale now takes ingredients off stock.

### admin.inventory.production-batch — Make a batch of prep
Subtitle: Record a pot or tray you cooked. Tab: Production.
1. Spiced Lamb Filling card. → Production is for things you cook in batches.
2. Tap “Produce”. → Tap “Produce” on the prep item.
3. Batches made 2; summary −Lamb, −Olive oil, +4 kg. → Say how many batches and see what is used.
4. Tap “Record batch”; On hand rises, history row added. → Tap “Record batch” — raw goes down, prep goes up.

### admin.inventory.production-new — Set up a prep recipe
Subtitle: What one batch uses and yields. Tab: Production.
1. Tap “+ New prep recipe”. → Tap “+ New prep recipe”.
2. Name “Brewed Tea”, Unit ML, Yield 5000. → Name the prep item and how much one batch makes.
3. Add ingredient lines. → List the raw ingredients for one batch.
4. Add menu item Saffron Karak + amount per serving. → Link the dishes that use it, per serving.
5. Batch cost appears; tap “Save recipe”. → Check the batch cost and tap “Save recipe”.

### admin.inventory.vendors — Add a supplier
Subtitle: Keep supplier details for deliveries. Tab: Vendors.
1. Vendors list. → Vendors are the suppliers you buy from.
2. Tap “+ New vendor”. → Tap “+ New vendor”.
3. Fill Name, Contact person, Phone, Email (fake values). → Fill in the name and how to reach them.
4. Payment terms “Net 30”, Credit limit. → Add payment terms and a credit limit if you have them.
5. Tick “This supplier adds VAT to its invoices”. → Tick VAT so their receipts start with VAT on.
6. Tap “Save”; row with VAT tag. → Tap “Save” — pick them on your next delivery.

### admin.inventory.storage — Set up rooms for counting
Subtitle: Storage areas and what lives in each. Tab: Storage.
1. Storage cards. → Storage areas are the rooms your stock lives in.
2. Tap “+ New area”, chip “Freezer”, “Save”. → Tap “+ New area”, pick a name and save.
3. Tap “Contents” on Walk-in Fridge. → Tap “Contents” to see what is kept there.
4. Picker → Fresh Milk, tap “Add”. → Add the ingredients stored in this room.
5. Stocktake “Count where?” now lists the room. → Now you can count one room at a time.

### admin.inventory.packaging — Choose what orders are packed in
Subtitle: Boxes, cutlery and bags for takeaway. Tab: Packaging.
1. Packaging intro. → Packaging decides what each dish is packed in.
2. Every dish (default): Kraft Meal Box; chips Takeaway/Curbside/Delivery. → Set the default box and the order types.
3. By category: “+ Add a category” → Desserts, add an item. → Give a category its own packaging.
4. Dish exceptions: Mishkak with 2 boxes. → Give one dish an exception if it is different.
5. Per order: Napkin Pack once per order. → Add things that go once per order, like napkins.
6. Try an order: two dishes → “Packaging for 2 dishes 0.570”. → Try a sample order to check the packing cost.
