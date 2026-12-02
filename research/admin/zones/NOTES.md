# Kitchen zones — `/zones`

**Purpose** — Kitchen zones split the kitchen screen (KDS) into stations, such as a hot kitchen, grill or
cold section, so each cook only sees the dishes they make. You choose which dishes belong to each zone, give
it a colour, and can send its tickets to its own printer. Until you create zones, the kitchen screen shows
everything together.

Screens in this folder:
- 01-zones-list-en-desktop.jpg — list with one zone
- 02-new-zone-drawer-en-desktop.jpg — "New zone" drawer
- 03-edit-zone-hot-kitchen-en-desktop.jpg — "Edit Hot Kitchen" drawer (filled)
- 04-remove-zone-confirm-en-desktop.jpg — "Remove “Hot Kitchen”?"
- 05-zones-list-en-phone.jpg — phone

Coordinates: CSS px at 1366 × 860.

## Main screen
- Title "Kitchen zones" (Cormorant 32px light) at (280,51). **New zone** solid black button top-right
  (x1209 y40 w118 h48).
- Zone cards in a grid (card x280 y112 w339 h132; bg #FDFBF8; border rgba(10,8,5,0.12); radius 4;
  3 px left border in the zone colour):
  - 10 px colour dot (zone colour, demo #C0392B red) + zone name in Cormorant 17px "Hot Kitchen".
  - Right: text buttons **Edit** (grey) and **Remove** (red #8B1A1A), 11px uppercase.
  - If a printer is set: caption "printer 192.168.x.x".
  - "3 ITEMS" (11px uppercase grey).
  - Item names joined by " · " (13px #4A4540): "Saffron Chicken Machboos · Slow-Cooked Lamb Shuwa ·
    Chargrilled Mishkak Platter" (first 6, then "· +n more").
- Empty state: "No zones yet — the KDS shows everything together until you split it."

## New zone / Edit zone drawer
Right drawer x972 w~394 (420 incl. padding), full height, white, dim overlay over the page.
- Title "New zone" / "Edit Hot Kitchen" (Cormorant 24px light).
- NAME — E.G. HOT KITCHEN — text (underline input).
- NAME (ARABIC) — text, RTL (demo "المطبخ الساخن").
- KDS COLOR — colour swatch button 56×36 (default #C0392B) | PRINTER IP (OPTIONAL) — text, placeholder
  "192.168.1.50".
- "ITEMS IN THIS ZONE (3)" — boxed scroll list (h280, bg #FDFBF8, border, radius 4) of every dish with a
  checkbox (red accent when ticked), rows separated by hairlines: Saffron Chicken Machboos, Roasted Garlic
  Hummus, Saffron Milk Cake, Saffron Karak, Premium Charcoal Service, Water Refill, Slow-Cooked Lamb Shuwa,
  Chargrilled Mishkak Platter, Hammour in Spinach Cream, Grilled Tiger Prawns, Shish Taouk Plate, Smoked Beef
  Ribs, Lamb Madfoon, Spicy Chicken Masala, Saffron Garden Bowl, Lamb Sambousek, Warm Chocolate Brownie,
  Strawberry Panna Cotta, Spanish Latte, Strawberry Mint Cooler. The count in the heading updates as you tick.
- Footer: **Cancel** (ghost) · **Create** (solid; greyed until a name is typed) — or **Save** when editing.
  Toasts: "Zone created." / "Zone updated."

## Remove zone
Centered confirm: "Remove “Hot Kitchen”?" (Cormorant 24px) · "Its items fall back to the general queue on
the KDS." · **Cancel** / **Remove** (solid black).

## Phone (390 × 844)
Title with New zone button on the same row; zone card full width; drawer covers most of the screen
(leaves a ~40 px strip of the dimmed page on the left).

## Proposed walkthrough topics

### admin.zones.create — Split the kitchen into zones
Subtitle: Send each dish to the right station on the kitchen screen. Route `/zones`.
1. Zones page with "Hot Kitchen" card. — Kitchen zones show each cook only the dishes they prepare.
2. Tap "New zone"; drawer slides in. — Tap “New zone” to add a station.
3. Type "Grill" and Arabic name. — Name the zone in English and Arabic.
4. Tap the "KDS COLOR" swatch, pick orange. — Pick a colour so cooks spot their tickets fast.
5. Tick "Shish Taouk Plate", "Smoked Beef Ribs"; heading shows (2). — Tick the dishes this station makes.
6. Tap "Create"; new card appears. — Tap “Create” to add the zone.

### admin.zones.printer — Print a zone's tickets on its own printer
Subtitle: Give a station its own kitchen printer. Route `/zones`.
1. Tap "Edit" on "Hot Kitchen". — Tap “Edit” on a zone.
2. Type 192.168.1.50 in "PRINTER IP (OPTIONAL)". — Enter the printer’s address to print this zone’s tickets there.
3. Tap "Save"; card shows "printer 192.168.1.50". — Tap “Save”; the card now shows its printer.

### admin.zones.edit-remove — Change or remove a zone
Subtitle: Move dishes between zones or merge them back. Route `/zones`.
1. Tap "Edit"; untick "Chargrilled Mishkak Platter". — Untick a dish to take it out of the zone.
2. Tap "Save". — Tap “Save” to update the zone.
3. Tap "Remove"; dialog "Remove “Hot Kitchen”?". — Tap “Remove” to delete a zone.
4. Highlight body text; tap "Remove". — Its dishes go back to the general kitchen queue.
