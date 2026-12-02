# Curbside QR — `/curbside`

**Purpose** — Curbside QR gives you QR codes to put at your door or in the car park. A guest scans one,
orders and pays on their phone, adds their name and car, and the order goes to the kitchen once paid; staff
then carry it out to the car. The owner uses this page to create and print those codes, pause them, and
set the hours when guests may order.

Screens in this folder:
- 01-curbside-main-en-desktop.jpg — main page
- 02-new-code-dialog-en-desktop.jpg — "New curbside code"
- 03-qr-and-print-dialog-en-desktop.jpg — "QR & print" dialog
- 04-rename-dialog-en-desktop.jpg — "Rename Al Mouj Pickup Bay"
- 05-curbside-main-en-phone.jpg — phone (high-res capture, 745 × 1614)

Coordinates: CSS px at 1366 × 860.

## Header
- Title "Curbside QR" (Cormorant 32px light) at (280,46). **New code** solid black button top-right
  (x1207 y40 w120 h48).
- "How it works" strip of 3 steps (y104): each = 24 px circle (red-tint border, red Cormorant numeral
  1/2/3) + 13px #4A4540 text:
  1. "A guest scans the code at your door or parking."
  2. "They order from their phone and add their name and car."
  3. "The order reaches the kitchen once it is paid — you bring it to the car."

## Left column — "Your codes" (x280 w606)
- Section title "Your codes" (Cormorant 20px) + count chip "1" (22 px white circle).
- **Count visits** box (bg #FDFBF8, border, radius 2, h92): "Count visits" + "See how many people open each
  code and how many of them order. The printed QR stays exactly the same — nothing to reprint." Switch
  (44×26) at right — off. Saves instantly; not touched. When on, each card shows big numbers "visits" and
  "paid orders" plus "Since <date>". (Owners only.)
- **Code card** (`article`, x280 y330 w606 h209, bg #FDFBF8, radius 4, 3 px red left border when live;
  greyed "is-paused" style when off):
  - QR thumbnail 78×78 (white, border) — tap = open "QR & print".
  - Name "Al Mouj Pickup Bay" (Cormorant 22px), branch "MUSCAT WATERFRONT" (11px uppercase grey; "All
    branches" when not tied to one).
  - Status: green dot + "Taking orders" (green #2D6A4F) — or "Paused" when switched off.
  - On/off switch at top-right (44×26, on = #8B1A1A; aria "Disable"/"Enable"). Saves instantly — not touched.
  - Link box (dashed border, red 12px text, full width): "ordera-omcode.com/menu/pickup/<long code>…" —
    tapping copies the link (toast "Link copied.").
  - Bottom bar of three equal buttons (h44, 11px #4A4540, hairline dividers): **QR & print** ·
    **Copy link** · **Rename**.
- Empty state: "No curbside codes yet — create one and print it for your door or parking." + New code.

## Right column — "When curbside takes orders" (`aside` x926 y183 w400, card, radius 4)
- Title "When curbside takes orders" (Cormorant 20px).
- Row: "Only take orders during opening hours" (13px) + switch (off in demo) + help (13px grey): "Off means
  guests can order at any time, day or night. On, the menu still shows outside these hours but nothing can
  be ordered — and it tells the guest when you open again. Times are your local time in Muscat."
- Footer note (top hairline): "These are the restaurant's opening hours — they apply to table QR codes as
  well, so guests can never order from one entrance while the other says you are closed. Changing them
  here changes them everywhere."
- When the switch is turned on (from the app's code; I did not flip it — the study tool blocked toggling
  this control, so no screenshot): a two-way segmented choice **Same every day** | **Different by day**.
  - Same every day: row "Every day" with two time inputs (default 10:00 — 23:00).
  - Different by day: seven rows Saturday → Friday, each with an Open/Closed switch and, when open, two
    time inputs "10:00 — 23:00".
  - Hint: "A closing time earlier than the opening time means you serve past midnight — 18:00 to 02:00
    stays open until two in the morning."
  - Any change slides up a bar: "Unsaved changes" + **Cancel** (ghost) + **Save hours** (solid). Saving
    shows the toast "Saved.".

## Dialogs
- **New curbside code** (centered modal, x453 w460): title "New curbside code"; LABEL (OPTIONAL) input,
  placeholder "Front Door · Parking Lot 2"; (multi-branch owners also get a BRANCH select: "All branches" +
  each branch); **Create & show QR** (solid, full width); **Close** (ghost). Creating shows toast
  "Curbside code created." and opens its QR.
- **QR & print**: title = code name "Al Mouj Pickup Bay" (Cormorant 24px); QR (≈252 px); link button in red
  uppercase on #FDFBF8 with border ("HTTPS://ORDERA-OMCODE.COM/MENU/PICKUP/<code>"); buttons **Download PNG**
  (solid) · **Print** (ghost) / **Copy link** · **Share…** (ghost) / **Close** (full width).
  Download saves "Curbside_<name>_QR.png"; Share uses the phone's share sheet ("Order to your car — <name>").
- **Rename**: "Rename Al Mouj Pickup Bay" (Cormorant 24px) · "Only the name you see here changes. The QR keeps
  working — nothing needs reprinting." · input prefilled "Al Mouj Pickup Bay" (placeholder "Front Door ·
  Parking Lot 2") · **Cancel** / **Save**.
- (The app also contains a "Regenerate the QR for <name>?" flow that asks for your password — "Every printed
  copy stops working the moment you confirm…" — but no Regenerate button is shown on this page today.)

## Phone (390 × 844)
Title with New code button beside it; the 3 steps stack vertically; Count visits box; code card full width
with action buttons wrapping to 2 per row (QR & print | Copy link, then Rename); the hours card moves below
the codes.

## Proposed walkthrough topics

### admin.curbside.overview — How curbside ordering works
Subtitle: Guests order to their car from a QR at your door. Route `/curbside`.
1. Page with the three numbered steps. — Curbside QR lets guests order and pay from their car.
2. Highlight step 1. — A guest scans your code at the door or car park.
3. Highlight step 2. — They order on their phone and add their name and car.
4. Highlight step 3. — Once paid, the order reaches the kitchen and you bring it out.
5. Highlight the card "Taking orders". — Each code shows if it is “Taking orders” right now.

### admin.curbside.new-code — Create and print a curbside code
Subtitle: Make a code for each door or parking area. Route `/curbside`.
1. Tap "New code". — Tap “New code” to make a new curbside QR.
2. Type "Parking Lot 2" in "LABEL (OPTIONAL)". — Give it a name so you know where it hangs.
3. Tap "Create & show QR"; QR dialog opens. — Tap “Create & show QR”.
4. Tap "Print". — Tap “Print” to print it for your door or car park.
5. Tap "Download PNG". — Or tap “Download PNG” to send it to a printer shop.
6. Tap "Close". — Tap “Close” when you are done.

### admin.curbside.manage-code — Pause, rename or share a code
Subtitle: Keep codes tidy without reprinting. Route `/curbside`.
1. Code card visible. — Each code has quick actions under it.
2. Flip the red switch off; status becomes "Paused". — Turn the switch off to pause orders from this code.
3. Tap "Rename", type a new name, tap "Save". — Tap “Rename” to change its name; the QR keeps working.
4. Tap "Copy link"; toast "Link copied.". — Tap “Copy link” to share the ordering link in messages.
5. Tap "QR & print", then "Share…". — Use “Share…” to send the code from your phone.

### admin.curbside.hours — Set ordering hours
Subtitle: Only take curbside orders while you are open. Route `/curbside`.
1. Highlight "When curbside takes orders" card. — Here you decide when guests can place orders.
2. Turn on "Only take orders during opening hours". — Turn this on to stop orders when you are closed.
3. Pick "Same every day", set 10:00 — 23:00. — Choose “Same every day” and set the opening and closing time.
4. Tap "Different by day"; set Friday 13:00 — 01:00. — Or choose “Different by day” for each day’s hours.
5. Bar "Unsaved changes" appears; tap "Save hours". — Tap “Save hours”; these hours apply to table QRs too.

### admin.curbside.count-visits — See how often each code is used
Subtitle: Count scans and paid orders per code. Route `/curbside`.
1. Highlight "Count visits" box. — “Count visits” shows how many people open each code.
2. Turn the switch on. — Turn it on; the printed QR does not change.
3. Card shows "visits" and "paid orders". — Each card then shows its visits and paid orders.
