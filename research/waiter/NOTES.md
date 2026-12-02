# Waiter app — research notes (https://ordera-omcode.com/waiter/, Saffron Table UAT)

Studied 2026-12-02 at 390×844 (light/day) in an own tab, plus one 1366×860 shot of the main screen.
Signed in as the owner; no sign-in or passcode screen appeared, so the lock screen was NOT seen (see end).
Nothing was saved: no table seated, no order sent, no call answered, no payment, no car delivered.
Where opening something would itself change data, the layout below comes from the app's own
code/strings (the page's JS bundle read in place) and `research/i18n/waiter-en-ar.json`.
Staff names on screen are real — they are NOT copied here; the re-creation uses "Demo Waiter".

## Purpose
The Waiter app is the phone a waiter carries on the floor. It shows every table with its bill and
time, lets the waiter seat guests, take orders by tapping dish photos, send them to the kitchen,
answer guests' calls and bill requests, serve what the kitchen has ready, look after curbside cars,
and collect payment at the table.

## Shell (phone 390 wide)
- Header 52 px, bg #fdfbf8, bottom hairline. Logo 28 px (x15,y12), "Saffron Table UAT" Cormorant
  20/300 (truncates "Saffron T…"), "WAITER" 11 px caps muted (truncates), "ع" button 36×36
  (border rgba(10,8,5,.24), radius 2, Readex 19/600), moon button 36×36, green dot 4×8 (#2d6a4f, Live),
  staff name 11 px caps muted, 2 lines, "· Out" (signOutShort) — never pressed.
- Bottom nav 64 px (y 780), bg #fdfbf8, top hairline, 6 equal buttons 65 px: TABLES · MAP · CURBSIDE ·
  CALLS · ORDERS · MENU (11 px caps, muted; active = #b52626 with a 39×2 crimson bar on top).
  ORDERS carries a 16 px crimson badge with the count of ready orders (demo: 4).
- Content padding 16. Background #f7f4ef. Sheets: overlay rgba(10,8,5,.55), white sheet from the
  bottom, top radius 6, padding 24, max-height 88dvh, slide up (spring).
- RTL: buttons Readex 15 px no caps, labels/captions 13 px, status badge 12 px.
- 1366 (21-tables-en-desktop.jpg): same app stretched; header one line, table grid 7 columns
  (auto-fill minmax 165), bottom nav spread across. It is a phone app.

## Tab: Tables (01, 21)
Purpose: the home screen — every table of the section, who is seated, the bill so far.
- Grid 2 columns at 390 (173×104, gap 12). Card = ops-card: bg #fdfbf8, 1px border, radius 4,
  3 px inline-start edge coloured by state: occupied = accent #8b1a1a, bill requested = warning
  #b5701a, calling = danger, reserved = info, free = border (free cards at opacity .7).
- Card text: table number Cormorant 28/400 ("T-1"); occupied: amount 13/600 + rial glyph
  ("14.070"), caption "⏱ 35791 MIN · 4 PAX" (+ " · bill" / " · calling"); free: "FREE" caption;
  reserved: "Booked" (+ "unconfirmed" pill), guest name, "{n} guests · time".
- Demo: T-1 14.070 4 pax, T-2 0.000 2 pax, T-3…T-8 free.
- Owners with several branches see branch dividers "Name · n".

### Table sheet — occupied (02, 03)
Bottom sheet (top y≈101): "T-1" Cormorant 32/300 + total right; "👥 4 GUESTS" button (opens the
guests sheet). Order block: checkbox + "#261108-7BCCDB · 14.070" 13/600 + "KOT-TA-0001 · 8 NOV,
02:15 AM" caption + status badge (PREPARING amber). Lines: checkbox + "1× Slow-Cooked Lamb Shuwa"
13 px + "SERVED" ghost button 78×36 (marks that dish served — not pressed).
Totals: SUBTOTAL 13.400, TAX 0.670, TOTAL 14.070 (20/600 + glyph), OUTSTANDING 14.070.
LOYALTY: "Scan loyalty card" ghost 48 h, Email | Phone inputs, "Name (optional)" + "Add".
Buttons: primary "COLLECT · 14.070" 52 h (literal English "Collect · " in the code, also in Arabic),
caption "Tick items to collect or split per guest.", ghost "NEW ORDER" 52 h, row "REQUEST BILL" |
"CLOSE" 48 h. When items are ticked: "n items selected · Clear", "Collect · x" + "Split bill".
When fully paid: green "Payment complete ✓" bar + primary "Free table" (→ toast "Table freed.";
if food not ready: "Food isn’t ready yet — free the table?" / "Free table anyway").

### Table sheet — free (08)
"T-3" + "0.000"; red caption button "👥 SEAT GUESTS"; italic Cormorant 20 muted
"The table is free — start an order below."; primary "NEW ORDER"; ghost "CLOSE".

### Guests sheet (06, 07, 09)
Caption "TABLE T-3"; title Cormorant 24/300 "Seat this table" (free) / "How many guests?" (seated).
4×3 grid of 80×64 buttons 1…12 (Cormorant 24; chosen = black fill). "13 OR MORE" + small input "—",
"CLEAR". Red caption "+ Add guest name or phone" → "NAME (OPTIONAL)", "PHONE (OPTIONAL)" inputs.
Footer: "SKIP" | "SEAT TABLE" (free) or "CANCEL" | "SAVE" (seated); primary 206 w, ghost 129 w, 48 h.
When opened from New order: hint "Choose how many are sitting here to carry on to the menu." and
after saving the order builder opens. Offline: "Offline — guest count saved locally…".

## Order builder (14, 16) — full-screen dialog (white)
Header: "New order" (Cormorant 24/300) [+ " · T-3"], buttons 44×44 "Switch card size" and "✕".
"Search the menu…" underlined input; category pills (radius 8, 40 h): ALL (active tint) · SIGNATURE
MAINS · SMALL PLATES · DESSERTS · BEVERAGES · SPECIAL ROOM SERVICES (scroll sideways).
Grid 2 columns (167×197, gap 8): photo 4:3 (165×124), name 13 px (2 lines), price 11/600.
No photo → big Cormorant initial ("C"). Added dish: crimson border, tint bg, red 26 px count
badge top-end, name bold, price #b52626, and a "− 1 +" row under it. Sold out: grey photo + "Sold out".
Bottom bar (white, top hairline): primary 54 h, 17 px caps: "TAP DISHES TO ADD" (disabled, muted
bg) → "REVIEW ORDER · 1 · 4.725 ﷼".
### Dish options sheet (15)
Title dish name (Cormorant 20); "✕" 40×40. Group "RICE CHOICE" label + "Required" (or "Optional",
"Choose up to {n}"); rows 48 h: radio 20 px + "Saffron Rice"; "Brown Rice" "+0.300". Footer:
"−" 1 "+" (44×44) + primary "ADD · 4.500 ﷼". Missing required → "Choose {name} first".
### Review order sheet (17)
"Review order" + "✕". Line: name 17 px + price; option names caption; "−" qty "+" (48), "HOLD"
(⏸ Held, amber), "REMOVE" (red text); input "Note for the kitchen…". SUBTOTAL, TAX (5%), TOTAL.
Footer by case: new table → ghost "Edit order" + ghost "Send & collect payment" + primary
"Send {n} to kitchen" (+ " (holds wait)"); seated table / curbside → "Pay later" + "Collect · x";
curbside first step → "Edit order" + "CAR DETAILS · 4.725"; other system → "Send to kitchen · x".
Sent → toast "Sent to kitchen." (italic).
Demo prices: Machboos 4.500, Shuwa 6.900, Mishkak 4.800, Hammour 7.900, Prawns 6.800, Shish Taouk
4.200, Beef Ribs 7.500, Madfoon 7.200, Chicken Masala 4.600, Hummus 1.800, Garden Bowl 2.600,
Sambousek 2.200, Milk Cake 2.400, Brownie 2.300, Panna Cotta 2.200, Karak 0.700, Spanish Latte 1.600,
Strawberry Mint Cooler 1.700, Water Refill 0.300. Tax 5 %.

## Tab: Curbside (13, 18)
Purpose: guests who order from their car. Ghost "+ NEW CURBSIDE ORDER" 48 h full width; empty
"No cars waiting." (italic Cormorant 20). The button opens the order builder; review → "CAR
DETAILS · total" → "Car details" sheet: caption "Review order · 1 · 4.725"; "PLATE NUMBER" (ph
"12345"); "CAR — TYPE / COLOUR (OPTIONAL)" (ph "Toyota Land Cruiser · white") + round chips Toyota ·
Land Cruiser · Prado · Lexus · Nissan · Patrol · Mitsubishi · Pajero; "CUSTOMER NAME (OPTIONAL)";
"MOBILE NUMBER (OPTIONAL)" with "+968" prefix box (ph 9XXXXXXX) + hint "With a number, the customer
joins the loyalty programme…"; gold ghost "★ ADD LOYALTY MEMBER" + "⌗" scan; hint "With an email…".
Footer: "BACK" | "PAY LATER" | "COLLECT · 4.725" (disabled until a plate is typed).
Car card (from code): ops-card min-h 110, edge accent (green when ready + pulsing green ring), car
icon + yellow plate chip (#F4C430, 2px #111 border, radius 5; type small caps above, plate 800),
customer name Cormorant, badge OPEN / PREPARING / READY + pickup number caption (C-101 style).
Car sheet: car icon + big plate + pickup no.; name + gold "★ Loyalty"; per order "#no · total"
+ "unpaid"/"paid ✓" + badge; items "1× name  price"; totals; "Split bill"; primary "Delivered to car"
(only when ready AND paid); "Collect payment before handing over" (amber) when ready but unpaid;
"Kitchen is still preparing this order."; red ghost "Cancel order"; primary "Collect · x"; "Close".
Toast "Delivered to car.".

## Tab: Calls (12) — "All quiet on the floor." when empty
Card (from code): ops-card, 3 px edge (waiter call = accent, bill = warning; resolved = border,
opacity .45). 40×40 icon box (tint), table number Cormorant 2xl, caption "Waiter · now" /
"Bill · 2 min ago", badge pending (red) / on the way (amber) / resolved (green). Optional guest
note in an italic quote box. Buttons 48 h: primary "On my way" (only while pending) + ghost "Resolve".
Pop-up alerts: "Table {n} is calling", "Bill requested", "A team member is on the way.".
Table cards show " · calling" / " · bill". Waiter can tap "Request bill" in a table sheet.

## Tab: Orders (19) — ready at the pass
Purpose: what the kitchen has ready. Cards (ops-card, green edge): table/pickup number Cormorant 24,
caption "KOT-TA-0001 · #261108-7BCCDB" + date; lines "1× dish" with "serve" (tap → ✓, crossed out);
primary "DELIVER" 40 h (curbside: "Delivered to car" or "Collect payment before handing over").
Empty: "Nothing waiting at the pass.". Toast "Delivered.".

## Tab: Map (20) — "No floor map yet." + hint to arrange tables in Admin → Tables & QR → Map.

## Tab: Menu (10, 11)
"Search…" + list/photo toggle (44×48). List: category headings Cormorant 20 ("Signature Mains",
"Small Plates", "Desserts", "Beverages", "Special Room Services"), rows name 13 px + price 13/600.
Photo view: 2-column cards 175×233, photo 171×171. Read-only.
Order from another system (from code): when the restaurant has the "other system" feature, the Menu
tab starts with ghost "+ Order from another system" (or "+ New {p} order" when one app, e.g.
Talabat), and a collapsible "{p} orders today · n". Sheet: "Where did this order come from?" /
"New {p} order", hint "The other system already took the payment…", source chips (Cormorant, black
when chosen), "THEIR ORDER NUMBER · optional" input (ph "—"), hint "What that platform calls this
order…", "Cancel" | "Add the items" → builder → review shows "Already paid on {source} · ref" (green
italic) and primary "Send to kitchen · total". Toast "Recorded — {source} {pickup}". Void hint
"Entered by mistake? Cancel it here…". NOT enabled for Saffron → not seen live.

## Payment sheet (04, 05)
Sheet: handle 36×4, "×" 32 round; caption "COLLECT PAYMENT"; amount Cormorant 44/300 + glyph.
CASH | CARD (labels are literal English in the code; chosen = crimson border + tint). Cash:
TENDERED / CHANGE boxes (165×80, bg #fdfbf8, value 24/600 "—"; change green when > 0, tendered red
when short); keypad 3×4 (110×60, 32/600, ⌫ darker) ; primary "COLLECT · 14.070" 56 h.
Card: italic "Confirm card payment of 14.070 ﷼ — tap Collect after the terminal approves." (literal
English) then "COLLECT · 14.070". Toast "Payment collected.". Optional print switch.

## Not seen live (built from code + strings)
Staff passcode / sign-in screen ("Welcome back", "Enter your {n}-digit passcode", keypad, "Back to
passcode") — never appeared. Calls list with calls, curbside car cards and car sheet, other-system
flow, payment result, "Free table", "Payment complete ✓", reserved table cards, split bill.

## Proposed topics (built in help/topics/waiter/)
waiter.tables.overview · waiter.tables.seat · waiter.orders.take-order · waiter.orders.serve ·
waiter.orders.other-system · waiter.calls.calls · waiter.curbside.new-car · waiter.curbside.deliver ·
waiter.payment.cash · waiter.payment.card (steps: see each area's index.js).
