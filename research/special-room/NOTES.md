# Special room — https://ordera-omcode.com/special-room/

**Purpose** — The special room is the restaurant's charcoal / hookah / prep station (Admin → Open app
card: "Special Room — CHARCOAL, HOOKAH & PREP STATION"). Its screen is a live queue of *requests*:
"fresh charcoal for table 5", "water refill for table 9". Requests come from guests (QR menu request
buttons), the till, waiters, or from dishes on an order that are marked "Goes to the special room"
(Admin → Menu → item → SPECIAL ROOM). Staff in the room read each card, tap **Start** when they begin,
and **Done** when it has been taken out; the card then leaves the screen. The device in the room can
also print every request on its own printer ("Special room tickets").

**Device** — a fixed screen in the room (desktop / tablet-landscape). At 390 px the header does NOT
adapt: the title, mode button and printers button overlap and the right half of the header is cut off
(03-queue-empty-en-phone.jpg). So walkthroughs use the desktop frame (`device: 'desktop'`).

Visited signed in as the owner (header "ALMUNDHAR AL SADRANI · OUT" — real name, NOT to be reused; help
uses the invented "Maha Al Farsi"). No sign-in, passcode or room-picker screen appeared. The queue was
EMPTY during the whole study ("0 WAITING"), so the request cards were rebuilt from the app's own code
(bundle `/special-room/assets/index-CrgLU2zo.js`, component `Yy`) and CSS (`index-XjBDErMa.css`).
Nothing was started, completed, printed or changed. The mode button was NOT pressed (it cycles this
device's mode and saves it in `localStorage ordera_special_room_mode`), Sound was NOT pressed.
"This device's printers" was opened and closed (it only shows; nothing was assigned or test-printed).

Screens:
- 01-queue-empty-en-desktop.jpg — main screen, empty queue.
- 02-printers-panel-en-desktop.jpg — "This device's printers" panel open (QZ Tray not running).
- 03-queue-empty-en-phone.jpg — 390 × 844: header overflows (not built for phones).

Coordinates: CSS px at 1366 × 860.

## Colours / fonts (day mode, same tokens as KDS)
bg #F7F4EF · surface #FDFBF8 · elevated #FFF · ink #0A0805 · ink-2 #4A4540 · muted #837A71 · border
rgba(10,8,5,.12) / strong .24 · accent #8B1A1A · accent-soft #B52626 · accent-tint #8B1A1A14 · warning
#B5701A · success #2D6A4F · danger #8B1A1A. UI font Instrument Sans; display Cormorant Garamond; prose
Instrument Serif (italic toasts / notes); Arabic Readex Pro (captions 13px, no caps, no letter-spacing).

## Header (h60, padding 0 24, bottom hairline, transparent on bg)
Left (baseline row, gap 12): "SPECIAL ROOM" (11px 500 caps, accent-soft #B52626, x24) · [" | branch"
when the device is tied to a branch — not here] · "0 WAITING" ("{n} waiting", 11px caps muted, x125).
`n` = all requests still open (waiting + in progress).
Right (gap 12):
- **"SCREEN + PRINT"** mode button (x669 w121 h36, 1px strong border, radius 2, 11px caps ink-2; title
  "How this device handles requests"). Each tap cycles Screen → Screen + Print → Print only → Screen;
  saved on this device; shows an italic toast with the new mode name. First value = restaurant setting
  (Admin → Settings → Kitchen → Special room: Monitor only / Printer only / Both), default "both".
  Unlike KDS it does NOT turn pink when printing.
- **"THIS DEVICE’S PRINTERS"** button (x801 w170 h36, same style; when open: accent-soft text, accent
  border). Toggles the printers panel.
- **"SOUND"** text button (x982 w42, no border, 11px caps ink-2) → toggles to **"MUTED"**.
- "ع" language (40×40, border, Readex 19px) — not touched.
- Night-mode moon (40×40, border) — not touched.
- Live dot 9×9 round: green #2D6A4F (title "Live") / red (title "Reconnecting").
- "ALMUNDHAR AL SADRANI · OUT" (11px caps muted) = sign out — not touched.

Sound bar (only when the browser blocks audio and sound is on): full-width button under the header,
bg accent-tint, text accent-soft 13px, padding 10 24, centred: "🔔 Tap once to enable sound alerts".
Any tap/key anywhere unlocks audio. New requests play a two-note chime (880 Hz + 1175 Hz).

## Printers panel ("This device's printers") — 02
In-flow block under the header (white #FFF, padding 16 24, bottom hairline), content max-width 520:
- "THIS DEVICE’S PRINTERS" (11px caps ink) · "ASSIGN A PRINTER TO EACH JOB THIS DEVICE PRINTS. SAVED ON
  THIS DEVICE ONLY." (11px caps muted).
- Status row: 8px dot + 13px text + **REFRESH** ghost button (w81 h48) at the end:
  "Looking for QZ Tray…" (grey) → "QZ Tray is not running on this device" (red dot) / "QZ Tray is running"
  (green dot). When running: caption "Found 3 · checked 19:58:04".
  If the ORDERA print agent is running: green-barred note "ORDERA print agent is running on this device"
  + "This device prints through the ORDERA print agent — network and USB printers both. QZ Tray is
  optional; it is only needed to print Arabic on paper."
- Red caps warning seen live: "PRINTING IS SWITCHED OFF BECAUSE REQUESTS CANNOT BE SIGNED — AN UNSIGNED
  REQUEST WOULD BE REJECTED BY QZ. CERTIFICATE REQUEST FAILED (NETWORK)".
- Bordered box (hairline, x24 y222 w520 h131): "SPECIAL ROOM TICKETS" (11px caps) · native select
  (h46, 15px) "No printer assigned" (+ printer names when found) · buttons **USE THIS DEVICE’S DEFAULT**
  (ghost w206 h48) · **TEST PRINT** (solid; disabled = muted #837A71 bg) · **TEST ARABIC** (ghost). All
  three disabled while no printer is found. Result line: "Sent to <printer>" / "Could not print — …".
- Other texts (strings file): "This printer is no longer on this computer", "Clear it", "Just added or
  renamed a printer in Windows and it is not listed? Press Refresh…", "QZ Tray is running but reports
  no installed printers.", "Install QZ Tray on this computer and open it, then press Refresh…".

## Queue (main, padding 24)
- Loading: 3 grey skeleton boxes h150.
- Error: "Couldn’t reach the server." + black **RETRY**.
- Empty: italic Cormorant 20px muted, centred, margin-top 64: "Nothing waiting. The room is clear."
- Cards grid: repeat(auto-fill, minmax(260px, 1fr)), gap 12 (5 columns at 1366, 4 in the 1280 help
  frame). Refreshes by itself (live feed + every 15 s); cards fade/slide in (y 12 → 0) and shrink out.

### Request card (`ops-card`, padding 16, column gap 8, surface bg, hairline, radius 4,
3px START border: red #8B1A1A = waiting, amber #B5701A = in progress)
1. Row: table number big (h2, Cormorant 32px light, line-height 1) — "5" (or "#123" with no table) ·
   right: caption "⏱ 4 min" ("{n} min", muted; turns red at 10 min or more).
2. Row: status badge (10px 600 caps, letter-spacing .12em, radius 2, padding 3 8):
   "WAITING" (red on accent-tint) / "IN PROGRESS" (amber on amber 14 %) · caption source:
   "GUEST" (QR) / "TILL" (POS) / "WAITER" / "ORDER" (a dish on an order) + " · <guest name>" if given.
3. Lines, 17px: "2×" (600, tabular, accent-soft) + " Premium Charcoal Service". Note (if any): italic
   Instrument Serif 13px ink-2, "▸ Mint flavour, please" (◂ in Arabic).
4. Buttons row (margin-top auto, gap 8): **START** (ghost, flex 1, h44 — only while waiting) ·
   **DONE** (solid black, flex 1, h44) · **⎙** small bordered square (only when the mode prints;
   title "Print this ticket again", aria "Print again") → toast "Reprinting…" (italic).
   Start → card turns amber "IN PROGRESS", Start disappears. Done → card leaves the queue.
   Print failure toast: "✕ That ticket did not print — check the printer, then reprint."

### "Print only" mode
Cards are replaced by a list (max-width 560, centred): caption "PRINTER STATION — TICKETS PRINT
AUTOMATICALLY AS THEY ARRIVE." then one row per request (padding 10 0, bottom hairline):
"Table 5" (13px) + caption "2× Premium Charcoal Service, 1× Water Refill" · right: green caption
"PRINTED" (once printed) · **PRINT AGAIN** (small bordered, 11px caps) · **DONE** (green caption text
button). Empty → "Nothing waiting. The room is clear." In Screen + Print and Print only, every new
request prints automatically on this device's "Special room tickets" printer.

## Where it is set up (Admin)
- Menu → item → SPECIAL ROOM: "Goes to the special room" · "Show as a request button (QR)" · "Hide from
  the menu" · "Complimentary — never charged". Category "Special Room Services" (Premium Charcoal
  Service 2.500, Water Refill 0.300).
- Settings → Kitchen → card "Special room": HOW THE ROOM RECEIVES REQUESTS Monitor only / Printer only /
  Both; "Each device in the room can override this from its own header."
- Settings → Printing: printer type "Special room tickets". Team: app access "Special Room".

## Not in the app (do not show)
No zones, no clock, no history/served list, no filters, no request editing, no sold-out (86).

## Proposed topics (special-room.*), device desktop
- special-room.room-requests.reading — Reading a request card.
- special-room.room-requests.start-done — Start → In progress → Done.
- special-room.room-station.print-modes — Screen / Screen + Print / Print only, Print again.
- special-room.room-station.printer — This device's printers: check, choose, test.
- special-room.room-station.sound — Sound, Muted, enable bar, live dot.
