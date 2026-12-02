# Tables & QR — `/tables`

**Purpose** — Tables & QR is where you set up the tables in your dining room and get the QR code that
sits on each one. Guests scan a table's QR to see the menu and order straight to that table. Use it when
you open, add seats or rearrange the room; you can also draw a floor map so staff see where each table is.

Screens in this folder:
- 01-grid-en-desktop.jpg — Grid view (default)
- 02-new-table-dialog-en-desktop.jpg — "New table"
- 03-bulk-add-dialog-en-desktop.jpg — "Bulk add tables"
- 04-table-qr-dialog-en-desktop.jpg — QR dialog for T-1
- 05-remove-table-confirm-en-desktop.jpg — "Remove T-8?"
- 06-map-no-areas-en-desktop.jpg — Map view, empty state
- 07-map-add-area-input-en-desktop.jpg — "+ Area" inline name field
- 08-grid-en-phone.jpg — phone

Coordinates: CSS px at 1366 × 860.

## Header
- Title "Tables & QR" (Cormorant 32px light) at (280,51).
- Right side toolbar (y40, h48 unless noted):
  - Segmented **Grid | Map** (x707 w106 h38, outer border rgba(10,8,5,0.24) radius 2; each half 52×36,
    11px; active half = red text on red tint). Not uppercase ("Grid", "Map").
  - **Print all** (ghost, x821 w117) — opens a new browser window with an A4 sheet of all table QR
    cards (3 per row, each: QR 38 mm, table number, "SCAN TO ORDER") and prints it. Shows "Working…" while
    preparing; if pop-ups are blocked: "Allow pop-ups to print." (Not pressed.)
  - **Export ZIP** (ghost, x945 w127) — downloads "ordera-table-qrs.zip" with Table_<name>_QR.png for every
    table; toast "8 QR codes exported." (Not pressed.)
  - **Bulk add** (ghost, x1080 w116)
  - **New table** (solid black, cream text, x1203 w123)
  - Owners with several branches also get a branch filter dropdown here ("All branches") and tables are
    grouped under "BRANCH · n" dividers.
- In Map view the toolbar shows only Grid | Map.

## Grid view
- **Count visits** box (x280 y128 w760 h92, bg #FDFBF8, border, radius 2): title "Count visits" 13px,
  help 13px grey "See how many guests open each table's QR and how many paid orders they place from it.
  The printed QR stays exactly the same — nothing to reprint." Switch at right (44×26, radius 13; off =
  white with dark knob at left; on = #8B1A1A). Saves instantly — not touched. When on, every table card
  gains a stats strip: big number "visits", number "paid orders", "Since <date>".
- **Table cards**: grid of 200 × 128 cards, 5 per row (x 280 / 491 / 703 / 914 / 1126), gap ≈ 11.
  Card bg #FDFBF8, border rgba(10,8,5,0.12), radius 4; occupied tables have a 3 px red left border.
  - Table number Cormorant 28px ("T-1") top-left; "4 SEATS" 11px uppercase grey top-right.
  - Status line: 7 px dot + "OCCUPIED" (dot #8B1A1A) or "FREE" (dot green #2D6A4F), 11px uppercase grey.
  - Bottom bar split in two (h38, top hairline, divider between): **QR** (grey #4A4540, 11px) and
    **Remove** (red #8B1A1A, 11px).
  - Demo: T-1 and T-2 Occupied; T-3 … T-8 Free; all 4 seats.
- Empty state (no tables): "No tables yet — start with “Bulk add”."

### New table dialog
Bottom-anchored modal (x453 w460, white, radius 6, rises from the bottom of the screen over a dim overlay).
- Title "New table" (Cormorant 24px).
- TABLE NUMBER / NAME — text, placeholder "T-13 or VIP-1".
- CAPACITY — number, default 4.
- **Create & show QR** (full width, solid; greyed #837A71 until a name is typed) — creates the table and
  then shows its QR. **Close** (ghost, full width).

### Bulk add tables dialog
Same bottom modal. Title "Bulk add tables".
- HOW MANY [10] | CAPACITY EACH [4]
- NAMING PREFIX [T-] | START FROM [1]
- Live caption: "PREVIEW: T-1, T-2, T-3, T-4, T-5 … T-10"
- **Create 10 tables** (solid; number follows "How many") · **Close**.
- After creating, hint: "Use “Export ZIP” to download all QRs."

### QR dialog (card → "QR")
Bottom modal (x453 w460). Title "Table T-1" (Cormorant 24px). Large black QR on white (≈ 252 px box).
Under it the table's link in 11px uppercase grey: "HTTPS://ORDERA-OMCODE.COM/MENU/<long code>".
Buttons: **Download PNG** (solid, half) · **Print** (ghost, half) · **Close** (ghost, full width).
(Download/Print not pressed.) There is also a "Regenerate" action in the app ("Regenerate the QR for T-1?
The printed code on the table stops working immediately.") — not visible for this table in the study.

### Remove table
Centered confirm: "Remove T-8?" (Cormorant 24px) · "Open sessions block removal; history is kept." ·
**Cancel** / **Remove** (solid black).

## Map view — floor map editor
**Purpose:** Draw each room ("area") and drag tables and decor into place so staff see the real layout.
- Toolbar row (y118): left **+ Area** ghost button (x280 h36); right **Saved** solid button (x1235 w91
  h46; greyed while nothing has changed, becomes **Save layout** once you move something, "Saving…" while saving).
- Empty state (centred): italic Cormorant 20px "No areas yet." + 11px uppercase grey "CREATE AN AREA (E.G.
  “MAIN HALL”, “TERRACE”) TO START ARRANGING TABLES ON A MAP." + solid button **+ Create first area**.
- "+ Area" / "+ Create first area" → inline field "Area name" (underline input w160) + small solid **Add**
  button (greyed until typed). Enter adds, Esc cancels.
- With areas (from the app's code — the demo has none, so not screenshotted):
  - Area tabs (pill buttons, active = red tint) along the top, then "+ Area"; red text **Delete area** next
    to Save → dialog "Delete “<area>”?" "Its decor is removed and its tables become unplaced (they stay in
    the grid). This can't be undone." (button "Delete area").
  - Two-column editor: canvas (border, radius 4, 50 px grid lines, scales to width; default room 1200 × 800)
    and a 250 px side panel.
  - Tables on the map: rounded rectangles / circles / squares tinted rgba(139,26,26,0.14), table number in
    the middle (bold), little seat dots around the edge (one per seat); selected = 2.5 px red outline.
    Drag to move (kept inside the room).
  - Side panel, nothing selected: "Select a table or object to edit it. Drag items on the map to move them."
  - "TABLES TO PLACE (n)" — chips "+ T-3" for tables not yet on a map (or "All tables are on a map.").
    Tapping a chip drops the table in the middle of the room.
  - "ADD DECOR" chips: Wall, Pillar, Divider, Door, Window, Entrance, Bar, Counter, Host stand, Kitchen,
    Station, Buffet, Restroom, Stairs, Plant, Sofa, Stage, TV, Zone, Text.
  - Selected table panel: "Table T-3", Seats (1–24), Shape (rectangle / circle / square), Width, Height
    (24–400), Rotation (0–359), red "Remove from map".
  - Selected decor panel: type name, Label, Width, Height, Rotation, Colour (colour picker), red "Delete object".

## Phone (390 × 844)
Title, then the Grid | Map switch full width, then the four buttons in a 2 × 2 grid (Print all / Export ZIP,
Bulk add / New table). Count visits box full width. Table cards stack one per row (full width), with the
QR | Remove bar at the bottom of each.

## Proposed walkthrough topics

### admin.tables.overview — Your tables at a glance
Subtitle: See every table, its seats and whether it is in use. Route `/tables`.
1. Grid view with 8 table cards. — Tables & QR lists every table and its QR code.
2. Highlight T-1 "OCCUPIED" red edge. — A red edge and “Occupied” means guests are seated now.
3. Highlight "FREE" green dot on T-3. — A green dot and “Free” means the table is empty.
4. Highlight "4 SEATS". — Each card shows how many seats the table has.
5. Point at "Count visits" switch. — Turn on “Count visits” to see how often each QR is scanned.

### admin.tables.bulk-add — Add many tables at once
Subtitle: Create a whole room of tables in one go. Route `/tables`.
1. Tap "Bulk add"; dialog rises. — Tap “Bulk add” to create several tables together.
2. Type 12 in "HOW MANY", 4 in "CAPACITY EACH". — Enter how many tables and the seats at each.
3. Keep "T-" in "NAMING PREFIX", set "START FROM" 9. — Choose the name prefix and the first number.
4. Preview updates: "T-9, T-10 … T-20". — Check the preview to see the names you will get.
5. Tap "Create 12 tables"; new cards appear. — Tap “Create 12 tables” to add them.

### admin.tables.new-table — Add one table
Subtitle: Add a single table, like a VIP booth. Route `/tables`.
1. Tap "New table". — Tap “New table” to add one table.
2. Type "VIP-1" in "TABLE NUMBER / NAME". — Give it a number or name, like “VIP-1”.
3. Change "CAPACITY" to 6. — Set how many seats it has.
4. Tap "Create & show QR"; QR appears. — Tap “Create & show QR” to save it and see its code.

### admin.tables.print-qr — Print or download QR codes
Subtitle: Put a QR on every table so guests can order. Route `/tables`.
1. Tap "QR" on T-1; QR dialog opens. — Tap “QR” on a table to see its code.
2. Highlight the QR and link. — Guests scan this code to open the menu for this table.
3. Tap "Download PNG". — Tap “Download PNG” to save the image.
4. Tap "Print". — Or tap “Print” to print it straight away.
5. Close; tap "Print all". — Tap “Print all” to print every table’s QR on A4 sheets.
6. Tap "Export ZIP". — Tap “Export ZIP” to download all the QR images at once.

### admin.tables.floor-map — Draw your floor map
Subtitle: Arrange tables on a map that matches your room. Route `/tables`.
1. Tap "Map"; "No areas yet." shows. — Tap “Map” to arrange your tables on a floor plan.
2. Tap "+ Create first area", type "Main Hall", tap "Add". — Create an area, like “Main Hall” or “Terrace”.
3. Tap "+ T-1", "+ T-2" chips; tables drop onto the grid. — Tap a table under “Tables to place” to put it on the map.
4. Drag T-1 to the window side. — Drag tables to where they really stand.
5. Select T-2; set Shape "circle", Seats 6. — Select a table to change its shape, seats or rotation.
6. Tap "Bar" and "Entrance" under "ADD DECOR". — Add decor like the bar, doors and plants.
7. Tap "Save layout"; button turns "Saved". — Tap “Save layout” to keep your map.

### admin.tables.remove — Remove a table
Subtitle: Take away a table you no longer use. Route `/tables`.
1. Tap "Remove" on T-8. — Tap “Remove” on the table you no longer need.
2. Dialog "Remove T-8?". — A table with guests seated cannot be removed; its history is kept.
3. Tap "Remove". — Tap “Remove” to confirm.
