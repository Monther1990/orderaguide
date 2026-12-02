# Kitchen Display (KDS) — https://ordera-omcode.com/kds/

**Purpose** — The kitchen screen shows every order the kitchen has to cook, one card ("ticket") per
order, oldest first. Cooks read the dishes, tap "Start preparing" when they begin and "Mark ready" when
the food is done, and the card leaves the board. Zones let each station see only its own dishes, and the
header lets a station choose whether it shows tickets on screen, prints them, or both.

Visited signed in as the owner (header shows the owner's name + "· Out"). No sign-in, station picker or
passcode screen appeared. Nothing was started, readied, printed or changed. The zone filter was tried
(Hot Kitchen) and set back to All zones; it is stored on this device only (`localStorage ordera_kds_zone`).
The mode button was NOT pressed (it cycles the device's print mode and could auto-print).

Screens:
- 01-board-en-desktop.jpg — main board, All zones (4 live tickets, all "preparing").
- 02-printer-panel-clipped-en-desktop.jpg — after tapping "Printer": button turns pink but the 320 px
  panel is clipped by the 60 px header (overflow hidden) — it is in the DOM, not visible. (Live bug.)
- 03/04-zone-hot-kitchen-*.jpg — "Hot Kitchen" chip active: dishes of other zones fade to 30 %,
  tickets with no Hot Kitchen dish disappear ("Unassigned · 3" → "· 2").
- 05-board-en-tablet.jpg — 1024 × 768: same layout, 3 columns, zone chips squeeze (scroll sideways).
- 06-board-scrolled-en-desktop.jpg — lower row of tickets.

Coordinates: CSS px at 1366 × 860 (page width 1351 + scrollbar).

## Colours / fonts (day mode)
bg #F7F4EF · card #FDFBF8 · white #FFF · ink #0A0805 · ink-2 #4A4540 · muted #837A71 · border
rgba(10,8,5,.12) / strong .24 · accent/danger #8B1A1A · accent-soft #B52626 · tint #8B1A1A14 ·
warning #B5701A · success #2D6A4F. UI font Instrument Sans; display Cormorant Garamond (light); Arabic
Readex Pro. Labels/captions 11px 500 uppercase, letter-spaced.

## Header (h60, bg #FDFBF8, bottom hairline)
Left → right: logo 30×30 (x15) · "Saffron Table UAT" (Cormorant 24px light, x56) · "KITCHEN" caption
(muted) [+ " | branch" when the device is tied to a branch] · **zone chips** (pill radius 8, h32, 11px
uppercase): "ALL ZONES" (active: pink tint bg, red #B52626 text, red-ish border) then one chip per zone
with a 7px colour dot ("● HOT KITCHEN", dot #C0392B) · gap · **mode pill** "SCREEN" (x719 w74; cycles
Screen → Screen + Print → Print only; when not Screen it is pink/red) · **"PRINTER"** pill (opens
"This device’s printers" panel) · "ع" language (36×36) · moon icon (Night mode) · "SOUND ON" text button
(toggles to "MUTED") · clock "22:48" (17px 600) · 9px live dot (green = Live, red = "Reconnecting —
polling continues") · "ALMUNDHAR AL SADRANI · OUT" (sign out).
Mode pill tooltip: "How this station receives orders — click to change".
Sound button tooltip: "Mute alerts" / "Unmute alerts".

Under the header (only when the restaurant's Kitchen setting is "Printer only"): white strip, centred
11px grey: "This kitchen runs on printed tickets — the till prints them. This screen is here to look
at, and does not print." (shown in the demo).
If the browser blocks sound: full-width pink bar "🔔 Tap once to enable sound alerts for new orders".

## Board
Owner (no branch) sees tickets grouped by branch with a centred divider "MUSCAT WATERFRONT · 1",
"UNASSIGNED · 3" (hairlines either side). Grid: auto-fill columns min 248 px, gap 12 (5 columns at 1366).
Tickets sorted oldest first. Refreshes by itself (live feed + every 15 s).
Empty: italic Cormorant "No orders yet this evening." / with a zone: "Nothing for Hot Kitchen right now."
Error: "Couldn’t reach the kitchen feed." + "Retry".

## Ticket card (article, w255, radius 4, border hairline, 3px coloured START border)
- Start border colour = status: new red #8B1A1A · preparing amber #B5701A · ready green #2D6A4F.
- Top-left: table "T-1" (Cormorant 34px); KOT number "KOT-TA-0001" (17px 600 red #B52626);
  "#261108-7BCCDB" (11px caption) + for pickup orders " · TAKEAWAY" (red) / curbside / delivery;
  time "8 NOV, 02:15 AM". Curbside: car icon + yellow plate chip. Paid orders: green chip
  "PAID · FINISH & SERVE" (white on #2D6A4F).
- Top-right: status badge (10px 600 uppercase, radius 2): "NEW" (red on pink, pulsing red dot) /
  "PREPARING" (amber on amber 14 %) / "READY" (green). Under it a timer "mm:ss" counting from when the
  order was placed, 20px 600, and a word under it: green "WAITING" (< warning), amber "DELAYED"
  (≥ warning), red "URGENT" (≥ critical). Warning/critical minutes come from Admin → Settings → Kitchen
  (demo 7 / 15). Ready tickets show no timer.
- Dish rows (hairline between): qty box 28×28 (white, border, 13px 600) · dish name 17px (a button:
  "Hold to mark sold out (86)") · 8px zone-colour dot at the end. Options below a dish: "+ Extra
  garlic" (13px 600, pink tint, 2px red start bar, indented 40). Dish note same style. Order note at
  the bottom of the list, same style.
- Held course: grey box at 55 % "ON HOLD" + "1× Saffron Milk Cake  dessert".
- Bottom full-width button h48: new → "START PREPARING" (outline/ghost); preparing → "MARK READY"
  (solid black #0A0805, cream text). After Mark ready the card turns green/"READY" and fades out ~2 s
  later.
- 86: holding a dish name 0.6 s turns it pink, then a bottom sheet: "Mark “Roasted Garlic Hummus” as
  sold out?" / "It disappears from the guest menu, POS and waiter app instantly." / Cancel · "86 it".
- Toasts: "Order voided", "Saffron Karak removed", "Table 4 — bill requested", "Table 4 — waiter called".

## Zones (chips)
Tap a zone chip → only tickets that contain that zone's dishes stay; dishes of other zones on those
tickets fade to 30 %. "All zones" shows everything. Choice remembered on this device.
Zones are made in Admin → Kitchen zones (name, colour, dishes, optional printer).

## Print modes (mode pill — per device)
- "Screen" — tickets only on screen (default).
- "Screen + Print" — screen as usual, and every new ticket also prints on this device.
- "Print only" — the board is replaced by a print station: heading "🖨 Printer station" (or
  "🖨 Printer station — Hot Kitchen"), caption "New orders print automatically on this device — keep
  this tab open." + underlined "Test print"; waiting tickets as rows (amber border) "T-4  KOT-… ·
  #… · 2 items" with a black "Print" button; empty: "Waiting for orders…" / "All tickets printed.";
  then "PRINTED" list (faded rows) each with "Print again". Failed print toast: "That ticket did not
  print — check the printer, then press Print."
- "Printer" panel (320 wide): "THIS DEVICE’S PRINTERS" / "Assign a printer to each job this device
  prints. Saved on this device only." / QZ status "QZ Tray is not running on this device" + "REFRESH" /
  "KITCHEN TICKETS" "No printer assigned" "USE THIS DEVICE’S DEFAULT" "TEST PRINT" "TEST ARABIC".
Restaurant-wide default is in Admin → Settings → Kitchen ("Kitchen screen" / "Screen and printer" /
"Printer only"); "each kitchen screen can still choose what it does from its own header".

## Not in the app (do not show)
No "Bump", "Recall", "Serve" or all-day count panel, no filter other than zone chips.

## Proposed topics (kds.*)
- kds.tickets.reading — Reading a ticket (table, KOT, timer colours, options, paid chip, zone dot).
- kds.tickets.start-ready — Start preparing → Mark ready.
- kds.tickets.sold-out — Hold a dish to mark it sold out (86).
- kds.station.zones — Show only your station's dishes.
- kds.station.print-modes — Screen / Screen + Print / Print only.
- kds.station.sound — Sound alerts and the live dot.
