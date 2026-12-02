# Loyalty — `/loyalty`

## Purpose
Loyalty is the restaurant's rewards club. Guests join at checkout (QR app or till) and collect points
on every bill — or stamps on a punch card in cafés — then spend them as money off later. Here the
owner sets how many points a rial earns and what a point is worth, sees every member and their
balance, adjusts points by hand, and sends members an offer on WhatsApp to bring them back.

Sidebar item "LOYALTY". One page (no tabs): program card on the left, members list on the right.
Note: contact details below are replaced with fake ones; the demo shows real-looking emails/phones.

## Screenshots
| file | state |
|---|---|
| 01-points-and-members-en-desktop.jpg | main page |
| 02-member-detail-drawer-en-desktop.jpg | "DETAIL" → member drawer (balance, adjust points, history) |
| 03-add-member-dialog-en-desktop.jpg | "ADD MEMBER" centred dialog |
| 04-whatsapp-outbox-en-desktop.jpg | "OUTBOX" bottom sheet |
| 05-member-selected-en-desktop.jpg | one member ticked → selection bar "1 SELECTED · CLEAR · WHATSAPP 1 MEMBER" |
| 06-whatsapp-offer-sheet-en-desktop.jpg | "WHATSAPP 1 MEMBER" → "WhatsApp offer" composer sheet |
| 07-members-pagination-en-desktop.jpg | bottom of list: "35 MEMBERS · PAGE 1 / 2", "← PREV" / "NEXT →" |
| 08-points-program-en-phone.jpg / 09-members-en-phone.jpg | phone layout |

## Layout (1366×860)
- `h1` "Loyalty" x280 y40 (Cormorant 32px).
- Left column 340px wide (x280). Right column "Members" from x660 to x1311.

### Left — "Points program" card
x280 y101 340×790, bg rgb(253,251,248), 1px border, radius 4px, **3px red left border** rgb(139,26,26)
when the program is running.
- `h2` "Points program" (Cormorant 20px) + badge "RUNNING" (green) — or "PAUSED" (red).
- "PROGRAM NAME" — text input, value "Saffron Rewards".
- Section caption "EARNING" (red, 11px caps).
- "POINTS EARNED PER 1 ﷼ SPENT" — value "2.00".
- Section caption "REDEEMING" (red).
- "WHAT 1 POINT IS WORTH (﷼)" — value "0.0100".
- "MINIMUM POINTS TO REDEEM" — value "100".
- PREVIEW box (pink tint rgba(139,26,26,.08), red border .25, radius 4px, 288×126):
  caption "PREVIEW" (red caps), "Spend **25** ﷼ → earn **50** points" (50 in red),
  "**100** points → **1.000** ﷼ off (SMALLEST REDEMPTION)". Updates live as numbers change.
- Checkbox (red when ticked) "Program active" — ticked. Help under it changes:
  ticked: "CUSTOMERS CAN JOIN AND EARN AT THE QR APP AND THE TILL." · if the other program is also
  running: "Saving will pause the other program — one offer runs at a time." · unticked: "Paused —
  hidden from the QR app and till; settings stay saved."
- "SAVE POINTS PROGRAM" black full-width button (288×48). Nothing saves until pressed.
- **Punch card program** (only for business type Café / Café-bakery; not shown for Saffron, which is
  a restaurant): a second card above, "Punch card program", fields "PROGRAM NAME" (default "Punch
  Card"), "STAMPS FOR A FREE ITEM" (default 5) with help "Buy 5, the next one is free. Each
  qualifying item stamps once — mark items with “Punch card item” in the Menu editor.", PREVIEW
  "Buy 5 coffees → coffee 6 FREE (cheapest qualifying item on the bill)", "Program active", button
  "SAVE PUNCH CARD". Only one program can run at a time. App also has member-filter labels for
  punch mode: "All members" / "With stamps" / "Full cards" and columns Card / Stamps / Free earned.

### Right — "Members"
- Header row y40: `h2` "Members" (Cormorant 24px) · search input placeholder
  "Search name, email or phone…" (220 wide, underline) · "ADD MEMBER" black button (120×40).
- Row 2 y96: caption "TICK MEMBERS — OR SELECT EVERYONE — TO SEND AN OFFER ON WHATSAPP" · pill button
  "EVERYONE WITH A PHONE" (radius 999px, outline).
- Row 3: outline buttons "OUTBOX" and "EXPORT CONTACTS" (34px tall).
- Table card from y175 (651 wide, scrolls sideways inside): columns
  [checkbox "Select every member on this page"] · "MEMBER" · "CONTACT" · "BALANCE" · "EARNED" ·
  "REDEEMED" · "JOINED" · (actions "DETAIL" text button + "✕" remove).
  - CONTACT cell: email (caps caption) then phone (bold caption) + green "WHATSAPP" link (opens a
    wa.me chat).
  - BALANCE in red bold 13px; EARNED / REDEEMED / JOINED grey captions.
- Footer: "35 MEMBERS · PAGE 1 / 2" + "← PREV" (disabled on page 1) / "NEXT →" outline buttons.
- Empty states: "No loyalty members yet — they enroll at checkout." / search: "No members match."

Sample rows (fake contacts):
| Member | Contact | Balance | Earned | Redeemed | Joined |
|---|---|---|---|---|---|
| Ahmed Al Hinai | ahmed@example.com · 968 9000 0001 | 205 | 205 | 0 | 1 Nov |
| Yousef Al Habsi | yousef@example.com · 968 9000 0002 | 168 | 168 | 0 | 1 Nov |
| Hamad Al Siyabi | 968 9000 0003 | 165 | 265 | 100 | 2 Nov |
| Muna Al Hashmi | muna@example.com · 968 9000 0004 | 133 | 233 | 100 | 3 Nov |
| Fatma Al Lawati | 968 9000 0005 | 73 | 273 | 200 | 3 Nov |

### Selecting members
Ticking a row (red checkbox) replaces the caption with "1 SELECTED" (red) · "CLEAR" · black button
"WHATSAPP 1 MEMBER" (label counts: "WhatsApp N members"). "EVERYONE WITH A PHONE" selects every
member who has a phone ("Selecting…"; error "Couldn’t select everyone"); the header checkbox selects
the page ("Select all matching" for the whole list).

## Member detail drawer ("DETAIL")
Right drawer 400px (x951), white, shadow. Contents:
- `h2` member name (Cormorant 24px) + "CLOSE" text button top-right.
- Caption "ahmed@example.com · 968 9000 0001".
- "BALANCE **205** PTS   STAMPS **0**" (numbers red).
- "SEND CARD TO EMAIL" outline full-width button (emails the digital loyalty card; disabled
  "No email on file" when missing). Not pressed.
- "ADJUST POINTS" box (bg card, border): input placeholder "+50 or -20" (90 wide) + input
  "Reason (required)" + "APPLY" outline button. Not used.
- "HISTORY": list rows — "+82" (green bold) "EARN · EARNED ON ORDER #3899", date
  "7 NOV 2026, 10:53 PM", running balance "→ 205" on the right. Demo: +82 → 205, +43 → 123,
  +24 → 80, +28 → 56, +28 → 28.

## Add member dialog
Centred white dialog 360×455 (radius 4px) over dimmed page:
- `h2` "Add member"; caption "ENTER AN EMAIL OR A PHONE NUMBER — EITHER ONE IDENTIFIES THE MEMBER."
- "EMAIL" (placeholder "name@example.com") · "PHONE" (placeholder "9XXXXXXX") · "NAME (OPTIONAL)"
  (placeholder "Member name").
- Buttons "CANCEL" (outline) / "ADD" (black, grey/disabled until email or phone given; "Adding…").

## Remove member (✕) — not clicked
Confirm (from app text): "Remove {name}?" — "Their card, points and stamps, and their full points
history are deleted. Messages already sent to them stay in the Outbox. This cannot be undone." —
button "Remove member".

## WhatsApp offer sheet
Bottom sheet centred, 560 wide, max 92% height, rounded top corners 6px, slides up.
- `h2` "WhatsApp offer"; caption "1 SELECTED · 1 REACHABLE" (+ "· N without a usable number").
- "THE OFFER" — input placeholder "e.g. 20% off every grill this Thursday".
- "MESSAGE · {NAME} {RESTAURANT} {OFFER}" + right caption "YOUR SAVED TEMPLATE" — textarea with the
  template, e.g. "Hi {name}, it's {restaurant} 👋 / {offer} / See you soon!".
- "UPDATE SAVED TEMPLATE" small outline button (disabled until edited) + caption "EDITS HERE APPLY
  TO THIS SEND ONLY UNTIL YOU SAVE THEM." (Also "Save as template" / "Revert to saved".)
- Live preview box (green left border) showing the final message.
- When no sender is configured (Saffron's case): pink warning box "No WhatsApp number is set for this
  restaurant yet (Settings → WhatsApp → Sender number)." + "Until then you can send from your own
  phone — open each chat with the message ready, or copy the list into WhatsApp Business."
  Buttons "COPY MESSAGE" · "COPY NUMBERS", then one row per member: name, phone, green
  "OPEN CHAT →" link. "DONE" black button closes.
- When WhatsApp is set up: the main button reads "Send to {n}"; after sending "Sent to {n}
  member(s)." / "Delivered {a} of {b} queued" / "Anything not delivered stays queued and retries
  automatically — check the Outbox." Other warnings: "WhatsApp is set up for this restaurant but
  sending is switched OFF — turn it on in Settings → WhatsApp." / "No WhatsApp API key is saved yet
  (Settings → WhatsApp)."

## Outbox
Bottom sheet 620 wide: `h2` "WhatsApp outbox"; rows: phone, message type/time caption
("AI_REPORT:10 · 1 DEC, 23:14"), status badge "SENT" (green). Black "CLOSE" button.
Empty: "Nothing sent yet."

## Export contacts — not clicked (exporting is forbidden)
Downloads contactable members; toast "Exported {n} contactable members".

## Phone (390×844)
Program card full width first; Members below: search + ADD MEMBER on one row, then the caption,
pill + OUTBOX, EXPORT CONTACTS; table shows MEMBER · CONTACT · BALANCE · DETAIL ✕ (other columns
scroll sideways).

## Proposed walkthrough topics

### admin.loyalty.setup — Set up the points program
Subtitle: Decide how guests earn and spend points. Route: `/loyalty`
1. Left card highlighted — "Loyalty rewards regulars with points they spend on later bills."
2. Program name "Saffron Rewards" — "Give your program a name guests will see."
3. "Points earned per 1 ﷼ spent" → 2 — "Set how many points each rial earns."
4. "What 1 point is worth" → 0.010 — "Set what one point is worth in rials."
5. "Minimum points to redeem" → 100; preview updates — "Set the minimum to redeem; the Preview shows the result."
6. Tick "Program active" — "Tick “Program active” so guests can join at the QR app and till."
7. Tap "Save points program" — "Tap “Save points program”."

### admin.loyalty.member — Look up a member and adjust points
Subtitle: See a guest's balance and history. Route: `/loyalty`
1. Members table — "Every member with their balance, earned and redeemed points."
2. Type a name in "Search name, email or phone…" — "Search by name, email or phone."
3. Tap "Detail" — "Tap “Detail” to open the member."
4. Drawer shows balance and History — "See their balance and every point they earned or spent."
5. Type "+50" and reason "Birthday gift" — "To give or take points, type +50 or -20 and a reason."
6. Tap "Apply" — "Tap “Apply”. The history shows the change."

### admin.loyalty.add — Add a member by hand
Subtitle: Enroll a guest who asks at the counter. Route: `/loyalty`
1. Tap "Add member" — "Tap “Add member”."
2. Dialog; type phone — "Enter an email or a phone — either one is enough."
3. Type name — "Add their name if you know it."
4. Tap "Add" — "Tap “Add”. They appear in the list with 0 points."

### admin.loyalty.whatsapp — Send members an offer on WhatsApp
Subtitle: Bring regulars back with a message. Route: `/loyalty`
1. Caption highlighted — "Tick members to send them an offer on WhatsApp."
2. Tick 3 rows or tap "Everyone with a phone" — "Tick members, or tap “Everyone with a phone”."
3. Tap "WhatsApp 3 members"; sheet slides up — "Tap the black “WhatsApp” button."
4. Type offer "20% off grills this Thursday" — "Write the offer in one line."
5. Preview updates with {name} filled — "Check the message preview — names fill in by themselves."
6. Tap "Send to 3" (or "Open chat →" when no sender number) — "Tap “Send”, or open each chat if WhatsApp isn't set up."
7. Tap "Outbox" — "Open “Outbox” to see what was sent."
