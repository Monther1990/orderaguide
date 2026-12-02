# Menu — `/dishes`

**Purpose** — Menu is where the owner or manager builds what guests and staff can order: the sections
(categories), every dish with its price, photo and description, the options guests can pick (like rice
type or size), and when a dish is served. Changes here show up on the guest QR menu, the POS and the
kitchen screens. Use it when you open, when prices change, or when a dish runs out.

Screens in this folder:
- 01-all-items-en-desktop.jpg — default: "All items", 20 items table
- 02-category-signature-mains-en-desktop.jpg — category selected (dish drag handles appear)
- 03-edit-category-dialog-en-desktop.jpg, 04-edit-category-prints-on-dropdown-en-desktop.jpg
- 05-remove-category-confirm-en-desktop.jpg, 06-remove-item-confirm-en-desktop.jpg
- 07-show-removed-empty-en-desktop.jpg — "Show removed" (no removed dishes in demo)
- 08/09/10-new-item-drawer-*.jpg — "New item" drawer top / allergens & photo / bottom
- 11-new-item-serving-hours-on-en-desktop.jpg — "Serve at certain hours only" ticked
- 12/13-edit-item-*.jpg — "Edit item" for Slow-Cooked Lamb Shuwa (filled)
- 14-options-extras-drawer-en-desktop.jpg — "Options & extras" drawer (Rice Choice group)
- 15-options-edit-group-en-desktop.jpg — group editor
- 16/17/18-options-*inventory*.jpg — choice "Inventory" link → ingredient line + ingredient dropdown
- 19-options-add-option-group-form-en-desktop.jpg — blank "Add option group" form
- 20-menu-top-en-phone.jpg, 21-menu-item-cards-en-phone.jpg — phone

Coordinates: CSS px at 1366 × 860 (screenshots are 800-wide renders, ×0.585).

## Page layout
- Title "Menu" (Cormorant 32px light) at (280,40).
- Two columns: **categories column** x280 w280; **items column** x600 → right edge (w ≈ 711; the
  table is wider than the viewport, so the last action column "Remove" is clipped at 1366 and the
  table area scrolls sideways).

## Categories column (left)
- "ALL ITEMS" row (x280 y101 w280 h38): 11px uppercase; selected = red text #B52626 on red tint with a
  2 px red left bar.
- One row per category (h≈65): drag handle "⠿" (grey, 23×44) · name in Cormorant 17px · Arabic name under
  it (11px, grey, right-aligned) · "✎" edit (aria "Edit <name>") · "×" remove (aria "Remove <name>",
  red on hover). If the section prints elsewhere, a small red line "→ Bar tickets" appears under the name.
  Selected category = red tint background + red left bar + red name.
  Demo categories: Signature Mains / الأطباق الرئيسية · Small Plates / المقبلات · Desserts / الحلويات ·
  Beverages / المشروبات · Special Room Services / خدمات الغرفة الخاصة.
- Add-category form under the list: input placeholder "Category name (English)…" (x280 y478 w280 h41,
  underline style) · input placeholder "اسم القسم (عربي) — اختياري" (RTL) · ghost button **Add category**
  (w280 h40, 1 px border, radius 2). Hint (11px uppercase grey): "DRAG TO REORDER — GUESTS SEE THIS ORDER."

### Edit category dialog (✎)
Centered modal (x500 y~190 w~360), white, title "Edit category" (Cormorant 20px).
- NAME (ENGLISH) — text, "Signature Mains"
- الاسم (عربي) — text RTL, placeholder "اختياري", "الأطباق الرئيسية"
- PRINTS ON — custom dropdown (h34, border, radius 2), value "KITCHEN (DEFAULT)". Options:
  KITCHEN (DEFAULT) ✓ · KITCHEN TICKETS · BAR TICKETS · DESSERT TICKETS · SPECIAL ROOM TICKETS · LABELS.
  Selected option: red text on tint with ✓.
- Help (11px grey): "Send this section to its own printer — drinks to the bar, desserts to the pass.
  Everything else keeps printing in the kitchen. If the printer you pick is not set up, the ticket still
  prints in the kitchen rather than nowhere."
- Buttons: **Cancel** (ghost, w150 h48) · **Save** (solid black #0A0805, cream text, w149 h48).

### Remove category (×)
Confirm dialog: title "Remove “Special Room Services”?" (Cormorant 24px), body "The category is hidden from
guests; its items remain." Buttons **Cancel** (ghost, focused red outline) / **Remove** (solid black).

## Items column (right)
- Header row: caption "20 ITEMS" (or "9 ITEMS · SIGNATURE MAINS" when a category is selected) at x600 y55;
  buttons **Show removed** (ghost, x1031 y40 w159 h48) and **New item** (solid black, x1197 w114 h48).
- Table card (x600 y104, bg #FDFBF8, border, radius 4). Columns (11px uppercase grey headers):
  [drag] [#] [photo] ITEM · PRICE · COURSE · STOCK · AVAILABLE · FEATURED · [actions]
  - Drag handle "⠿" appears only when one category is selected ("Drag to reorder this dish").
  - Position number 13px grey; photo 44×33 radius 2 (or a letter tile, e.g. "P", "C", in Cormorant).
  - ITEM name 13px; red "86" badge if sold out.
  - PRICE: inline underline input 80 px, 13px bold, e.g. "4.500" (saves when you leave the field — not touched).
  - COURSE: MAIN / STARTER / DESSERT / DRINK / OTHER. STOCK: "∞" or a number (e.g. 37).
  - AVAILABLE / FEATURED: switches 38×22 radius 11; on = #8B1A1A fill with black knob at right; off =
    white with grey border, knob at left. (They save instantly — not touched.)
  - Actions (11px uppercase text buttons): **Options** · **Edit** · **Remove** (red). Hover: tint bg + lift.
- Branch owners with several branches also get a branch selector ("<Branch> menu") and a red "●" next to
  values overridden for that branch ("Overridden for this branch") — not shown in this single-branch demo.

Demo items (price · course · available/featured):
1 Saffron Chicken Machboos 4.500 MAIN on/on · 2 Roasted Garlic Hummus 1.800 STARTER on/on ·
3 Saffron Milk Cake 2.400 DESSERT on/on · 4 Saffron Karak 0.700 DRINK on/on ·
5 Premium Charcoal Service 2.500 OTHER off/off · 6 Water Refill 0.300 OTHER on/off ·
7 Slow-Cooked Lamb Shuwa 6.900 MAIN on/on · 8 Chargrilled Mishkak Platter 4.800 MAIN stock 37 on/off ·
9 Hammour in Spinach Cream 7.900 MAIN on/on · 10 Grilled Tiger Prawns 6.800 · 11 Shish Taouk Plate 4.200 ·
12 Smoked Beef Ribs 7.500 · 13 Lamb Madfoon 7.200 (featured) · 14 Spicy Chicken Masala 4.600 ·
15 Saffron Garden Bowl 2.600 STARTER · 16 Lamb Sambousek 2.200 STARTER · 17 Warm Chocolate Brownie 2.300 ·
18 Strawberry Panna Cotta 2.200 · 19 Spanish Latte 1.600 DRINK · 20 Strawberry Mint Cooler 1.700 DRINK.
Category counts: Signature Mains 9, Small Plates 3, Desserts 3, Beverages 3, Special Room Services 2.

### Remove dish / Show removed / Restore
- **Remove** → dialog "Remove “Saffron Chicken Machboos” from the menu?" body "It comes off the menu and out
  of this list. Every past order, bill and report that names it is untouched. You can put it back from
  "Show removed"." Buttons Cancel / Remove.
- **Show removed** swaps the list to removed dishes; the button becomes **Back to the menu** (red outline).
  Empty state (italic Cormorant): "No dishes here yet — create the first one." Removed rows show
  **Restore** and red **Delete forever** instead of Options/Edit/Remove. Delete forever → "Delete <name>
  permanently?" "This erases the dish and its options, recipe and stock rows for good. It is only possible
  for a dish that was never sold or counted — if it has any history, the removal above is what you want."
  (button "Delete forever").

## New item / Edit item drawer
Right-side drawer x906 w460 full height, white, dim overlay over the page, scrolls. Title "New item" /
"Edit item" (Cormorant 24px light). Fields (labels 11px uppercase, inputs underline style h49):
1. NAME — text
2. NAME (ARABIC) — text (RTL)
3. DESCRIPTION — textarea (h73)
4. DESCRIPTION (ARABIC) — textarea
5. PRICE (OMR glyph) — text (half width) | CATEGORY — select (Signature Mains, Small Plates, Desserts,
   Beverages, Special Room Services; defaults to the first)
6. COURSE — select (Starter, Main, Dessert, Drink, Other; default Other) | PREP TIME (MIN) — default 15
7. CALORIES — number
8. Boxed panel (border, radius 4): ALLERGENS chips (pill radius 8, 11px, grey border; selected = red text on
   red tint): Gluten, Dairy, Eggs, Nuts, Peanuts, Soy, Fish, Shellfish, Sesame, Mustard, Celery, Lupin,
   Molluscs, Sulphites; then PROTEIN (G) · CARBS (G) · FAT (G) in three columns.
9. CHEF'S NOTE — "SLOW-ROASTED OVER APPLEWOOD…" — textarea; CHEF'S NOTE (ARABIC) — textarea
10. PHOTOGRAPH — 4:3 placeholder tile (56×42) + **Upload** button; with a photo: thumbnail + **Replace** +
    red **Remove** text.
11. Checkboxes (red accent): ☑ Available (default on) · ☐ Featured
12. ☐ Serve at certain hours only. When ticked: FROM and UNTIL time inputs ("--:-- --" with clock icon),
    red warning "SET BOTH TIMES — A WINDOW NEEDS A START AND AN END." until both are set. Help: "Off = served
    all day. On, guests see this item crossed out with its hours outside the window (a window may pass
    midnight — 18:00 to 02:00 works). The till is never restricted; staff can always ring it."
13. SPECIAL ROOM: ☐ Goes to the special room · ☐ Show as a request button (QR) · ☐ Hide from the menu ·
    ☐ Complimentary — never charged. Help (11px uppercase): "Charcoal and the like. Complimentary means it
    appears on the ticket and is counted in the reports, but is never charged — the price above stays as
    the item's real value. Untick it for anything the room actually sells." Ticking "Goes to the special
    room" hides Category/Course/Prep/Calories and shows "FILED UNDER “SPECIAL ROOM” AUTOMATICALLY — NO
    CATEGORY OR COURSE NEEDED. COMPLIMENTARY: COUNTED, NEVER CHARGED." (also hides the serving-hours block).
14. Footer: **Cancel** (ghost, w201 h48) · **Create item** (solid; greyed #7D736A until required fields are
    filled) / **Save changes** in Edit mode.
Edit example (Slow-Cooked Lamb Shuwa): price 6.900, Signature Mains, Main, prep 240, calories 820,
protein 48.0, carbs 70.0, fat 35.0, chef's note "Cooked slowly for four hours for a soft, aromatic finish.",
photo set, Available ☑, Featured ☑.

## Options & extras drawer (row → "Options")
Right drawer w440, white. Title = dish name (Cormorant 24px) + caption "OPTIONS & EXTRAS".
- Empty: italic "No option groups yet."
- Group card (bg #FDFBF8, border, radius 4): "Rice Choice" (Cormorant 17px) + caption "REQUIRED · MAX 1"
  (or "OPTIONAL", and "· ± QTY" when quantities are on); red text buttons **Edit** and **Remove** at right
  (Remove deletes the group immediately — not pressed).
  Choice rows: 26 px dashed "+" photo tile · choice name 13px · "INVENTORY" link · price add-on "+0.000".
  Demo: Saffron Rice +0.000, Brown Rice +0.300.
- **Inventory** (per choice) expands an ingredient editor: row = "INGREDIENT…" searchable dropdown
  ("TYPE TO SEARCH…", list e.g. BASMATI RICE (KG), CHICKEN BREAST (KG), LAMB SHOULDER (KG), SAFFRON (G),
  SPICED LAMB FILLING (KG) · PREP, PAPER CUP 12OZ + LID (PCS) …) + "±Qty" input + unit + "✕"; red link
  "+ INGREDIENT (− REMOVES)"; "cost +0.000" preview; small red-tint **Save** button.
- **Add option group** / Edit opens an inline form card:
  GROUP NAME — E.G. SIZE (text) · GROUP NAME (ARABIC) (RTL) · ☐ Required · MAX [1] ·
  ☐ Each choice has its own quantity + long help ("Puts a − / + on every choice, and each one counts as
  its own serving: Lemon 2 means two lemon drinks, added as their own line. …") · CHOICES: rows of
  [+ photo] [Name] [+0.000] · "+ ANOTHER CHOICE" · buttons **Discard** (ghost) / **Save group** (solid,
  disabled until a name and one choice exist). Warning if no choice: "Add at least one choice — a group
  with nothing in it shows the guest a heading they cannot answer."
- Full-width ghost buttons **Add option group** and **Done** (Done just closes).

## Phone (390 × 844)
Single column: title, categories list full width, add-category form, then "20 ITEMS" with Show removed /
New item side by side, then each dish becomes a card: number + photo + name + price input on top, course
and "STOCK ∞" under, "AVAILABLE [switch]" and "FEATURED [switch]" row, then OPTIONS · EDIT · REMOVE.
Drawers take the full width (max 95vw).

## Proposed walkthrough topics

### admin.menu.overview — Find your way around the menu
Subtitle: Sections on the left, dishes on the right. Route `/dishes`.
1. Menu page, "ALL ITEMS" selected, 20 items. — Menu is where you build everything guests and staff can order.
2. Tap "Signature Mains" on the left; list shows 9 items. — Tap a section to see only its dishes.
3. Highlight PRICE, COURSE, STOCK columns. — Each row shows the price, course and how many are left.
4. Highlight AVAILABLE and FEATURED switches. — “Available” shows the dish; “Featured” puts it up front.
5. Highlight Options · Edit · Remove. — Use “Options”, “Edit” or “Remove” on any dish.

### admin.menu.categories — Add, rename and sort sections
Subtitle: Organise the menu into sections guests understand. Route `/dishes`.
1. Categories column. — Sections group your dishes, like Mains or Drinks.
2. Type "Breakfast" in "Category name (English)…" and the Arabic name. — Type the section name in English and, if you like, Arabic.
3. Tap "Add category"; new row appears. — Tap “Add category” to create it.
4. Drag a row by "⠿" to a new place. — Drag “⠿” to reorder; guests see this order.
5. Tap "✎"; "Edit category" opens. — Tap “✎” to rename a section.
6. Open "Prints on", pick "BAR TICKETS", tap "Save". — Choose “Prints on” to send drinks to the bar printer.

### admin.menu.add-dish — Add a new dish
Subtitle: Name, price, photo and details in one form. Route `/dishes`.
1. Tap "New item"; drawer slides in. — Tap “New item” to add a dish.
2. Type "Chicken Shawarma Plate" and Arabic name; description. — Fill in the name in English and Arabic, then a short description.
3. Type 3.500 in "PRICE"; pick "Signature Mains" and "Main". — Set the price, the section and the course.
4. Tap "Gluten" and "Sesame" chips; enter calories. — Tap allergens so guests know what is inside.
5. Tap "Upload" and pick a photo; 4:3 preview fills. — Tap “Upload” to add a photo.
6. "Available" ticked; tick "Featured". — Tick “Featured” to show it at the top of the guest menu.
7. Tap "Create item"; row appears in the list. — Tap “Create item” to put it on the menu.

### admin.menu.serving-hours — Serve a dish only at certain hours
Subtitle: Breakfast in the morning, late dishes at night. Route `/dishes`.
1. Tap "Edit" on a dish. — Open a dish with “Edit”.
2. Scroll to "Serve at certain hours only" and tick it. — Tick “Serve at certain hours only”.
3. Red hint "SET BOTH TIMES…" shows; set FROM 07:00 and UNTIL 11:00. — Set both “From” and “Until”; a window can pass midnight.
4. Highlight help text. — Outside these hours guests see it crossed out; staff can still ring it.
5. Tap "Save changes". — Tap “Save changes” to apply.

### admin.menu.options — Add options and extras
Subtitle: Let guests choose rice, size or add-ons. Route `/dishes`.
1. Tap "Options" on Saffron Chicken Machboos; drawer shows "Rice Choice". — “Options” lists the choices guests can make on a dish.
2. Tap "Add option group". — Tap “Add option group” to start a new group.
3. Type "Size", tick "Required", MAX 1. — Name the group, and tick “Required” if guests must choose.
4. Type choices "Regular +0.000", "Large +1.000"; tap "+ ANOTHER CHOICE". — Add each choice with its extra price.
5. Tap "Save group"; card appears. — Tap “Save group” to save it.
6. Tap "INVENTORY" on a choice; add "BASMATI RICE (KG)" 0.1, tap "Save". — Link a choice to stock so it is counted.
7. Tap "Done". — Tap “Done” when you are finished.

### admin.menu.edit-price-availability — Change a price or hide a dish
Subtitle: Quick changes straight from the list. Route `/dishes`.
1. List view. — You can change prices and availability right in the list.
2. Tap price "4.500", type 4.800, tap away. — Tap a price, type the new one and tap away to save.
3. Flip "AVAILABLE" off on a dish; switch turns white. — Turn “Available” off when a dish runs out.
4. Flip "FEATURED" on. — Turn “Featured” on to promote a dish.

### admin.menu.remove-restore — Remove and bring back a dish
Subtitle: Take a dish off without losing its history. Route `/dishes`.
1. Tap "Remove" on a dish; dialog opens. — Tap “Remove” to take a dish off the menu.
2. Highlight body text. — Past orders and reports keep the dish; only the menu changes.
3. Tap "Remove"; row disappears. — Tap “Remove” to confirm.
4. Tap "Show removed". — Tap “Show removed” to see dishes you took off.
5. Tap "Restore" on the dish. — Tap “Restore” to put it back on the menu.
6. Tap "Back to the menu". — Tap “Back to the menu” to return.
