# Settings — `/settings` (`?tab=restaurant|billing|ordering|kitchen|printing|inventory|security|whatsapp`)

## Purpose
Settings is where the owner decides how the whole restaurant runs: its name and contact details on
every bill, tax and charges, how guests order from the QR menu, how orders reach the kitchen, where
tickets print, stock rules and the nightly email, the manager passcode and sign-in codes, and the
WhatsApp number used for loyalty offers. It is usually set once at the start and touched rarely.

Nothing was changed during research (no switch, field, radio or dropdown value was altered; dropdowns
were only opened and closed with Esc). Contact values below are replaced with fake ones.

## Screenshots
| file | state |
|---|---|
| 01/02-restaurant-top/bottom-en-desktop.jpg | Restaurant tab |
| 03/04-billing-top/bottom-en-desktop.jpg | Billing & tax |
| 05-billing-new-charge-dialog-en-desktop.jpg | "+ ADD CHARGE" → "New charge" dialog |
| 06/07-guest-ordering-top/bottom-en-desktop.jpg | Guest ordering |
| 08/09-kitchen-top/bottom-en-desktop.jpg | Kitchen |
| 10/11/12-printing-top/middle/bottom-en-desktop.jpg | Printing |
| 13-printing-split-dropdown-en-desktop.jpg | "When a bill is split" dropdown open |
| 14-printing-add-printer-form-en-desktop.jpg | "+ ADD PRINTER" inline form |
| 15-printing-this-device-printers-en-desktop.jpg | "+ CONFIGURE PRINTER ON THIS DEVICE" expanded |
| 16-inventory-daily-email-en-desktop.jpg | Inventory & daily email |
| 17/18-security-top/bottom-en-desktop.jpg | Security |
| 19/20-whatsapp-top/bottom-en-desktop.jpg | WhatsApp |
| 21/22-restaurant-…-en-phone.jpg | phone: tabs become a horizontal scrolling strip that sticks under the top bar |

## Page frame (1366×860)
- `h1` "Settings" x280 y40 (Cormorant 32px weight 300); subtitle 13px grey rgb(74,69,64):
  "Everything about how Saffron Table UAT runs — one topic per tab."
- **Left tab list** (sticky while scrolling), x280 from y143, 236 wide, each item 43px tall, 13px
  text with a 16px line icon on the left (x~297): "Restaurant" (shop icon) · "Billing & tax" (receipt)
  · "Guest ordering" (QR grid) · "Kitchen" (chef hat) · "Printing" (printer) · "Inventory & daily
  email" (box) · "Security" (padlock) · "WhatsApp" (WhatsApp logo). Active item: pink fill
  rgba(139,26,26,.08), 1px border rgba(139,26,26,.25), radius 4px, red icon. A small red dot appears
  on a tab that has unsaved changes ("Unsaved changes on this tab").
- **Content column** x556 → 1311 (755 wide). Each tab: `h2` title (Cormorant 24px) + 11px grey
  description, then white-ish section cards (bg rgb(253,251,248), radius 4px, 24px padding, no
  border, ~24px gap). Card title Cormorant 20px; card help 11px grey; rows separated by 1px lines.
- **Switches**: 44×26 pill, radius 13px. ON = solid red rgb(139,26,26) with white knob; OFF = white
  with 1px grey border rgba(10,8,5,.24) and dark knob.
- **Choice cards (radio cards)**: 227×102, radius 6px, 1px grey border; icon top-left, small radio
  circle top-right; bold title + grey caption. Selected = pink tint + red border + filled red radio.
- **Saving**: field/switch changes on tabs 1–6 are held until saved — a floating bar slides up at the
  bottom (max 720 wide, rounded, shadow): red dot + "Unsaved changes: {n}" · "DISCARD" (outline) ·
  "SAVE CHANGES" (black; "Saving…"). Security and WhatsApp have their own Save buttons; custom
  charges, printers and devices save from their own dialogs/forms.

---
## Tab 1 — Restaurant  (`?tab=restaurant`)
**Purpose:** the restaurant's name, logo, contact details and legal numbers that print on every bill.
Description: "Name, logo, contact details and the registration numbers printed on every bill."
- Card **Identity** (y216–530) — "How your restaurant appears on the menu, on receipts and on installed apps."
  - Logo tile 82×82 (radius, light border) with the Saffron Table logo; beside it "Logo" +
    "Square, at least 512 px. Used on the menu, receipts and app icons." and buttons
    "CHANGE LOGO" (146×48, outline; opens file picker; toast "Logo uploaded.") · "REMOVE" (105×48).
  - Two columns (344 wide each): "RESTAURANT NAME" = "Saffron Table UAT" · "NAME (ARABIC)" =
    "مائدة الزعفران التجريبية" (right-aligned). Error if empty: "The restaurant needs a name before saving."
- Card **Contact** — "Printed at the top and the foot of every receipt."
  - "BUSINESS EMAIL" (placeholder "hello@yourplace.com") = owner@example.com (fake)
  - "CONTACT NUMBER" (placeholder "+968 9xxx xxxx") = +968 9000 0000 (fake)
  - "LOCATION" full width (placeholder "Street / area / city — e.g. Al Mouj, Muscat") = "Al Mouj, Muscat, Oman".
- Card **Registration** — "Both print on every bill. The C.R identifies your business; the VAT
  number is what makes a tax invoice a valid one — leave it empty if you are not VAT-registered and it
  simply will not be printed."
  - "C.R NUMBER" (placeholder "1234567", empty) · "VAT NUMBER" (placeholder "OM1100xxxxxx", empty).

## Tab 2 — Billing & tax  (`?tab=billing`)
**Purpose:** what gets added to every bill (service, VAT, tips, delivery fee, extra charges), how
labour is counted in profit, and a live example of how a bill adds up.
Description: "Service charge, tax, tips, extra charges and packaging costs — and exactly how a bill adds up."
- Card **On every bill** (left, 460 wide) — "A charge switched off keeps its rate for when you turn
  it back on, and never appears on a bill." Rows (label 13px + grey help, control on the right):
  | row | help | control (current) |
  |---|---|---|
  | Service charge | "Dine-in only — takeaway, curbside and delivery never carry it." | number "0" (greyed) + "%" + switch OFF |
  | Tax (VAT) | "Charged on the subtotal plus the service charge." | "5" + "%" + switch ON |
  | Allow tips | "Guests can add a tip at checkout (excluded from tax)." | switch ON |
  | Delivery fee | "Flat fee added to home-delivery orders. 0 = free delivery." | "1.5" + ﷼ icon |
  | Currency | "The code printed beside every amount." | "OMR" |
- **Preview card** (right, x1031 y216, 280 wide, red 2px top border): caption
  "HOW A 10.000 BILL ADDS UP ﷼"; lines "Subtotal 10.000" · "Tax (VAT) (5%) 0.500" · divider ·
  bold "Total 10.500"; note "A dine-in bill before any discount, with the values above — unsaved
  changes included. Any tip the guest adds comes on top." (+ "Charges set for one branch are added at
  that branch only." when relevant). Updates live while typing.
- Card **How do you record labour?** — "Pick one. Using both would count the same staff twice in
  the profit." Two radio cards (346×120): **From the Team** (people icon) "each person’s hourly rate
  × shift hours, or a monthly salary (billed automatically each month)" — SELECTED; **As an expense**
  (receipt icon) "one salaries bill (or several) in a labour category, e.g. Payroll". Pink note box
  with red left bar: "Labour = hours × rate + monthly salaries from Team. A salaries bill typed into a
  labour category is refused, so nothing is counted twice." (Expense option note: "Labour = the paid
  bills in a labour category (Expenses → Categories → Labour). Hourly rates and salaries on Team are
  ignored and no salary bills are generated.")
- Card **CUSTOM CHARGES** — "+ ADD CHARGE" outline button (top-right); caption "EXTRA PERCENTAGE
  CHARGES (E.G. TOURISM TAX) ADDED ON EVERY BILL — FOR ALL BRANCHES OR A CHOSEN ONE." Row:
  "Service Charge **5%**" (rate red) / "SUBTOTAL (AFTER DISCOUNT) · ALL BRANCHES"; right: checkbox
  "ACTIVE" (unticked → row faded), "EDIT", red "REMOVE".
  - **New charge** dialog (centred, 460 wide, white, slides up): `h2` "New charge"; "NAME"
    (placeholder "Tourism Tax"); "NAME (ARABIC)"; "PERCENTAGE" + "%"; "CALCULATED ON" select:
    "Subtotal (after discount)" / "Subtotal + service charge"; "APPLIES TO" select: "All branches" /
    "Muscat Waterfront"; checkbox "Active" (ticked); buttons "+ ADD CHARGE" (black, disabled until
    filled) and "CLOSE". Edit version: title "Edit charge", button "SAVE CHARGE" (values: Service
    Charge / رسوم الخدمة / 5 / Subtotal (after discount) / All branches / Active unticked).
- Card **Packaging** — "Packaging is now set in Inventory — by category, by dish and per order, with a
  live cost preview." + outline button "OPEN INVENTORY → PACKAGING".

## Tab 3 — Guest ordering  (`?tab=ordering`)
**Purpose:** what guests can do from the table QR menu and when they can order.
Description: "How guests order and pay from the QR menu, and when ordering is open."
| card | row title | help | switch |
|---|---|---|---|
| QR menu | Guests can order from the QR | "Off = the QR only shows the menu. Guests cannot order, pay, call a waiter or send requests from it — staff take every order on the POS or Waiter app." | ON |
| Payment | Let guests pay online from the QR menu | "Off: the "Pay online" button is removed from the guest menu and "Pay with a waiter" becomes the main action — the guest calls a member of staff and pays at the table or the counter." | ON |
| Payment | Require online payment before kitchen (QR) | "QR orders are held off the kitchen screen until the guest pays online, then sent automatically. (Curbside is always pay-first.)" | ON |
| Menu display | Show preparation time on the guest menu | "The “~15 min” badge on each dish card in the QR menu. The wait estimate a guest sees after ordering is unaffected." | ON |
| Ordering hours | Only take orders during opening hours | "Off means guests can order at any time, day or night. On, the menu still shows outside these hours but nothing can be ordered — and it tells the guest when you open again. Times are your local time in Muscat." | OFF |
- When "Ordering hours" is ON (from app code): segmented choice "Same every day" / "Different by
  day", rows "Every day" (or each weekday) with Open/Closed and from–to times; note "A closing time
  earlier than the opening time means you serve past midnight — 18:00 to 02:00 stays open until two
  in the morning."
- Warnings: QR view-only → "View-only is on: the QR shows the menu, prices and descriptions only. Any
  order sent from an old cached page is refused by the server." Pay-online OFF + pay-first ON →
  "Online payment is off and orders are held until paid, so nothing will reach the kitchen until the
  guest taps "Pay with a waiter" and a member of staff goes over. …"
- Optional card (only when the "other system" feature is enabled; not shown for Saffron): **Orders
  from other systems** — chips of platform names, input placeholder "Talabat", hint "Type a name and
  press Enter. Up to 12."

## Tab 4 — Kitchen  (`?tab=kitchen`)
**Purpose:** how orders reach the kitchen (screen, printer or both), when kitchen tickets turn amber
and red, and how the special charcoal/hookah room gets its requests.
Description: "How orders reach the kitchen, the ticket timers, and the special room."
- Card **How the kitchen receives orders** — "A decision for the whole restaurant — each kitchen
  screen can still choose what it does from its own header." Three radio cards:
  "Kitchen screen" (monitor icon) "staff tap Start preparing and Ready" · "Screen and printer"
  "the screen, plus a ticket prints" · **"Printer only"** (printer icon) "no kitchen screen at all"
  — SELECTED. Pink explanation box (red left bar): "The ticket prints as soon as an order is placed
  and the order goes straight to preparing — nobody has to tap anything. Staff attach the ticket to
  the plate; waiters see those orders in their list and mark them delivered. There is no Ready step,
  because nobody stands at a screen." + grey "Printing is done by a till that is switched on and
  signed in. With several tills, only one prints each ticket — never two."
- Card **Kitchen display timer** — "Each KDS ticket counts up from when it’s placed. It turns amber
  past the warning time and red past the critical time." Two inputs with coloured dots: amber dot
  "WARNING (MINUTES)" = 7 "minutes"; red dot "CRITICAL (MINUTES)" = 15 "minutes". Under them a
  3-colour bar (green → amber → red) with ticks "0", "at 7 min", "at 15 min+".
- Card **Special room** — "The charcoal / hookah / prep station. Its device prints on its own printer
  — never the till’s or the kitchen’s." "HOW THE ROOM RECEIVES REQUESTS": radio cards "Monitor only"
  "a screen shows the queue" · "Printer only" "tickets print, no screen" · **"Both"** "screen and
  auto-print" (SELECTED). Caption "Each device in the room can override this from its own header."
  "ROOM PRINTER ADDRESS (OPTIONAL)" input placeholder "192.168.1.50" (empty) + "For your records —
  printing happens on the room’s own device, on whichever printer that machine uses."

## Tab 5 — Printing  (`?tab=printing`)
**Purpose:** decide where each kind of ticket prints, when receipts print, whether waiter handhelds
print, and register the restaurant's printers and devices.
Description: "Where each kind of ticket prints, receipts, handheld printing and your printers."
- Card **Where tickets print** — "One answer per kind of order. “Kitchen” means a kitchen screen or a
  print station; “Till” means the POS. Choose Both only if you genuinely want two copies — a slip at
  the pass and one for the runner." Three rows, each with a 4-way segmented pill (grey track, selected
  segment pink): "Kitchen only | Till only | Both | Do not print".
  - "Orders sent from the till" — "A cashier rings up an order and sends it to the kitchen." → Till only
  - "Orders from a guest’s phone (QR)" — "A guest orders from a table QR code, or from the kerb.
    Nobody is standing at the till when it arrives." → Till only
  - "Orders sent from the waiter app" — "A waiter takes an order at the table on their phone." → Till only
  - Possible warning: "This restaurant has no kitchen screen (Kitchen is set to “printer only”), so
    anything sent to the kitchen has nothing to print it. Choose Till for those, or add a print station."
- Card **Receipts**:
  - "Print the guest’s receipt when a payment is collected" — "Prints on the till that took the
    money, straight away. A till with no printer can switch this off for itself in its own Printer
    panel." → switch OFF.
  - "When a bill is split" — help "Four colleagues expensing lunch each need their own proof; a table
    splitting one round usually wants a single slip at the end. The final bill prints on its own the
    moment the last portion is paid." Dropdown (300 wide): "A RECEIPT FOR EACH PERSON WHO PAYS" ✓ /
    "ONE BILL AT THE END, WHEN IT IS FULLY PAID" / "BOTH — A SLIP PER PERSON AND A FINAL BILL" /
    "DO NOT PRINT ANYTHING".
- Card **Waiter handhelds**:
  - "Waiter handhelds print the bill & receipt themselves (Sunmi)" — long help about Sunmi V3 → OFF.
  - "Waiter handhelds can print the kitchen ticket (KOT)" — "Every order card in the waiter app gains
    a "Print KOT" button … expect two copies." → OFF.
  - (When the first is ON, a third row appears: "Print the bill automatically when a payment is taken".)
- Card (no title) — **PRINT AGENT** box: red dot "Not running on this computer"; "A small program
  installed once on the till. With it, receipts print silently — to a network printer or a USB one —
  no browser dialog and a real paper cut. Install it on the computer that prints, not on an office
  laptop." Buttons "DOWNLOAD FOR WINDOWS · 11 MB" · "DOWNLOAD FOR MACOS · 33 MB" (not clicked) + note
  "Windows: run the downloaded file — it installs, starts, and comes back after every reboot. macOS:
  unzip, then run “bash install-macos.sh” in Terminal."
  - **PRINTERS** — "Receipt and kitchen printers for each branch. The till looks these up when it
    prints." "+ ADD PRINTER" (outline). Row: "Pos" + "RECEIPTS & BILLS — PRINTED BY THE TILL" /
    "MUSCAT WATERFRONT · 192.168.x.x:9100 · 80MM"; buttons "TEST PRINT" · "EDIT" · red "REMOVE".
  - **Add / Edit printer inline form** (bordered box, opens under the list): "NAME" (placeholder
    "Main Counter") · "BRANCH" dropdown (Muscat Waterfront) · "PRINTS" dropdown: "Receipts & bills —
    printed by the till" / "Kitchen tickets" / "Bar tickets" / "Special room tickets" / "Labels";
    help "A printer is described by WHAT it prints, not by which app sends it. …" · "CONNECTION":
    WiFi / Ethernet / USB · "PAPER WIDTH": 80mm / 58mm · "COPIES" = 1 + checkbox "Print automatically"
    (ticked) + help "These apply to every device in this branch. …" · checkbox "Print this one from
    the server (no till or agent needed)" + help · "IP ADDRESS" (placeholder 192.168.1.50) · "PORT"
    9100 · checkbox "Active". Red caption "FILL IN NAME · IP ADDRESS BEFORE SAVING." Buttons
    "CANCEL" / "SAVE" (black, disabled until valid).
  - **DEVICES** — "The tills, kitchen screens and room displays signed in to this restaurant. A device
    chooses its OWN printers — only the machine can see what is plugged into it — so open this page on
    that device and use “This device’s printers” below." Rows: grey dot + "Till" + type caption
    ("TILL" / "WAITER"), "No printer chosen on this device yet", right "LAST SEEN 2026-12-02 17:09:49",
    red "REMOVE". (4 devices in demo.)
  - "+ CONFIGURE PRINTER ON THIS DEVICE" full-width outline toggle (becomes "−" when open) + note
    "The settings above describe the branch. This maps each job to the physical printer installed on
    THIS computer — open it on the till, kitchen screen or room display itself." Expanded:
    "THIS DEVICE’S PRINTERS" / "ASSIGN A PRINTER TO EACH JOB THIS DEVICE PRINTS. SAVED ON THIS DEVICE
    ONLY." · red dot "QZ Tray is not running on this device" + "REFRESH" · red caps warning "PRINTING
    IS SWITCHED OFF BECAUSE REQUESTS CANNOT BE SIGNED …" · "RECEIPTS & BILLS" select "No printer
    assigned" · buttons "USE THIS DEVICE’S DEFAULT" · "TEST PRINT" · "TEST ARABIC" (all disabled here).

## Tab 6 — Inventory & daily email  (`?tab=inventory`)
**Purpose:** whether running out of ingredients stops dishes from being sold, and the owner's nightly
sales & stock email.
Description: "Whether ingredient stock limits what can be sold, and the 01:00 sales & stock email."
- Card **Selling and stock**: "Limit sales by ingredient stock" — switch OFF — help: "When on, a
  recipe dish shows “Not available” on every menu once its ingredients run out, an order the kitchen
  cannot make is refused, and a production batch the store cannot supply is refused. Switch it on only
  once your ingredient counts are kept right (deliveries received, production recorded). When off,
  ingredients are still deducted and Inventory still shows how many can be made — nothing is hidden or
  refused."
- Card **Daily email**: "Daily sales & stock email" — switch OFF — help: "Every day at 01:00 the
  owner receives one report covering every branch: the day that just ended (net sales vs the same day
  last week, collections by payment method, what is still unpaid, sales by order type and the
  best-selling dishes), then this morning's stock — … Branch managers do not receive it. Nothing is
  sent on a day with no sales and nothing low." When ON a nested row "Email language" appears with
  choices "العربية" / "English".
  Row "Send me a test now" — "Sends today’s email to you only, in the language chosen above — even
  before you save." — outline button "SEND TEST" (121×48; not clicked).

## Tab 7 — Security  (`?tab=security`)
**Purpose:** the manager passcode that lets a cashier void a sent item, and how owners receive their
one-time sign-in codes.
Description: "The manager passcode for cancelling sent orders, and how sign-in codes reach you."
- Card **Void passcode** + green badge "SET" top-right — "A 4–6 digit code a manager gives a
  cashier/waiter to authorise voiding an item or order after it’s sent to the kitchen. Owners and
  branch managers void without it." Input (spaced digits, placeholder "4–6 digits") + "UPDATE
  PASSCODE" (grey/disabled until 4–6 digits typed; "SET PASSCODE" when none) + "REMOVE" (outline).
  Status line: "A passcode is currently set." (or "No passcode set — only managers can void.").
- Card (caption **SIGN-IN CODES**) — "AN OWNER SIGNING IN ON A DEVICE WE HAVEN’T SEEN BEFORE ANSWERS
  A ONE-TIME CODE. CHOOSE HOW IT REACHES THEM. PASSWORD-RESET LINKS USE THE SAME CHANNELS."
  - "Send it by email" — "TO THE ADDRESS ON THE ACCOUNT, FROM THIS RESTAURANT’S OWN MAILBOX." — ticked.
  - "Send it by WhatsApp" — "SENT BY ORDERA FROM THE PLATFORM’S NUMBER — NOT THIS RESTAURANT’S
    WHATSAPP, SO YOUR OWN MARKETING SETTINGS CAN NEVER AFFECT WHETHER YOU CAN SIGN IN. ONLY REACHES
    PEOPLE WHOSE MOBILE IS VERIFIED BELOW." — unticked.
  - Black "SAVE" button (81×48).
  - "MY MOBILE": green "✓ +968 9000 0000 IS VERIFIED — IT CAN RECEIVE YOUR SIGN-IN CODES." (fake number)

## Tab 8 — WhatsApp  (`?tab=whatsapp`)
**Purpose:** connect the WhatsApp number that sends loyalty offers to guests.
Description: "The number your loyalty offers are sent from."
- Single card, caption "WHATSAPP OFFERS"; top-right checkbox "SENDING ON" (ticked, red).
- "SENDS THROUGH" select: **"OpenWA gateway — free text and files (PDF)"** (current) / "atyaftrd
  gateway — free-text messages" / "WhatsApp Cloud API (Meta) — approved template".
- OpenWA help: "Paste the Session ID and API key from the OpenWA dashboard (openwa.omcode.net). Use one
  key per restaurant, limited to this restaurant's session only. Then press Test connection."
- Row of 3 fields: "SESSION ID · PER RESTAURANT" (red tag; placeholder
  "xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx", empty) · "API KEY · SAVED ••••XXXX" (green tag; password
  field, placeholder "Leave blank to keep") · "GATEWAY URL" (= the OpenWA API address).
- Row 2: "COUNTRY CODE" = 968 · "MESSAGES PER MINUTE" = 10 + "Protects the number from being blocked.
  Messages beyond the limit wait and leave over the next minutes." · "SENDS FROM" dashed box
  "Unknown — press Test connection".
- "TEST CONNECTION" outline button (disabled until session ID is filled).
- Checkbox "If sending fails, retry instantly over the other provider" — unticked — "Needs both
  providers configured — until then it changes nothing. Switch the selector above to fill in the other
  one; saved values are kept."
- "OFFER MESSAGE · {NAME} {RESTAURANT} {OFFER}" textarea (placeholder "Hi {name}, it's {restaurant} 👋
  / {offer} / See you soon!").
- Bottom: black "SAVE WHATSAPP SETTINGS" (226×48) · input "Test to number" · "SEND TEST" (disabled).
  Red caps status: "CAN’T SEND YET — ADD THE OPENWA SESSION ID."
- Other providers (from app text, not switched): atyaftrd → "Sender number · per restaurant", "API
  key" ("Blank = use platform key"), "Country code"; intro lines "Loyalty offers go out through this
  restaurant’s own WhatsApp number (atyaftrd gateway)." / "No API key yet — until one is set, the
  Loyalty page falls back to wa.me links staff tap themselves." Meta Cloud API → "Phone number ID",
  "Access token" ("Permanent system-user token"), "Marketing template name", "Template language" + note
  "Meta only delivers offers as a pre-approved marketing template — your composed message is sent as
  its {{1}} variable, and Meta bills each message."

## Phone (390×844)
Title + subtitle; the 8 tabs become a horizontal, swipeable strip (icon + label chips) that sticks
under the "☰ ORDERA" top bar while scrolling; cards are full width, two-column fields stack.

## Proposed walkthrough topics

### admin.settings.restaurant — Set your restaurant details
Subtitle: Name, logo and the numbers printed on every bill. Route: `/settings?tab=restaurant`
1. Settings opens on Restaurant — "Settings controls how your restaurant runs, one topic per tab."
2. Finger taps "Change logo"; logo tile swaps — "Tap “Change logo” to upload a square logo."
3. Name and Arabic name highlighted — "Check the restaurant name in English and Arabic."
4. Email, phone, location fill — "Add the email, phone and location printed on receipts."
5. C.R and VAT numbers fill — "Add your C.R number, and your VAT number if registered."
6. Save bar slides up; tap "Save changes" — "Tap “Save changes” in the bar at the bottom."

### admin.settings.billing — Tax, service charge and tips
Subtitle: Decide what is added to every bill. Route: `/settings?tab=billing`
1. Tap "Billing & tax" — "Billing & tax decides what is added to every bill."
2. Tax switch on, 5 % — "Switch on Tax (VAT) and type the rate."
3. Service charge switch + rate — "Turn on a service charge for dine-in if you use one."
4. Preview card updates (10.000 → 10.500) — "The preview shows exactly how a 10.000 bill adds up."
5. Allow tips switch, delivery fee 1.5 — "Allow tips and set the delivery fee."
6. Tap "Save changes" — "Tap “Save changes”."

### admin.settings.charges — Add an extra charge (e.g. tourism tax)
Subtitle: A percentage on every bill, for all or one branch. Route: `/settings?tab=billing`
1. Scroll to Custom charges — "Custom charges add an extra percentage to bills."
2. Tap "+ Add charge"; dialog — "Tap “+ Add charge”."
3. Name "Tourism Tax", Arabic name, 4 % — "Type the name in both languages and the percentage."
4. "Calculated on" + "Applies to" dropdowns — "Choose what it is calculated on and which branch."
5. Tap "+ Add charge" — "Tap “+ Add charge”. Untick “Active” later to pause it."

### admin.settings.labour — Choose how labour is counted
Subtitle: Avoid counting staff twice in profit. Route: `/settings?tab=billing`
1. Labour card — "Pick one way to count staff costs in your profit."
2. Tap "From the Team" — "“From the Team” uses hourly rates, shifts and salaries."
3. Tap "As an expense" — "“As an expense” uses salary bills in a labour category instead."
4. Note box highlighted; Save — "Read the note, then tap “Save changes”."

### admin.settings.ordering — Control QR ordering and payment
Subtitle: What guests can do from the table QR. Route: `/settings?tab=ordering`
1. Tap "Guest ordering" — "Guest ordering controls the QR menu guests scan."
2. Switch "Guests can order from the QR" — "Turn this off to make the QR menu view-only."
3. "Let guests pay online" — "Allow online payment, or make guests pay with a waiter."
4. "Require online payment before kitchen" — "Hold QR orders until paid, if you prefer."
5. "Only take orders during opening hours" on; hours appear — "Limit ordering to your opening hours."
6. Tap "Save changes" — "Tap “Save changes”."

### admin.settings.kitchen — Kitchen screen or printer, and ticket timers
Subtitle: How orders reach the kitchen. Route: `/settings?tab=kitchen`
1. Three choice cards — "Choose how the kitchen receives orders."
2. Tap "Printer only"; explanation box — "“Printer only” prints tickets with no kitchen screen."
3. Warning 7 / Critical 15; bar — "Set when tickets turn amber and red on the kitchen screen."
4. Special room cards; tap "Both" — "Choose how the charcoal / hookah room gets requests."
5. Tap "Save changes" — "Tap “Save changes”."

### admin.settings.printing — Decide where tickets print
Subtitle: Kitchen, till, both or none, per order type. Route: `/settings?tab=printing`
1. Where tickets print card — "Choose where each kind of order prints."
2. Tap "Kitchen only" on the QR row — "Pick Kitchen, Till, Both or Do not print for each row."
3. Receipt switch — "Print the guest's receipt automatically when payment is taken."
4. Split dropdown opens; pick "One bill at the end…" — "Choose what prints when a bill is split."
5. Waiter handheld switches — "Let Sunmi handhelds print bills or kitchen tickets."
6. Tap "Save changes" — "Tap “Save changes”."

### admin.settings.printers — Add a printer
Subtitle: Register a receipt or kitchen printer. Route: `/settings?tab=printing`
1. Printers list — "Printers lists every receipt and kitchen printer per branch."
2. Tap "+ Add printer"; form opens — "Tap “+ Add printer”."
3. Name "Main Counter", Prints "Kitchen tickets" — "Name it and choose what it prints."
4. Connection WiFi, paper 80mm, copies 1 — "Pick the connection, paper width and copies."
5. IP address + port 9100 — "Type the printer's IP address and port."
6. Tap "Save", then "Test print" — "Tap “Save”, then “Test print” to check it."

### admin.settings.inventory — Stock limits and the nightly email
Subtitle: Stop selling when ingredients run out. Route: `/settings?tab=inventory`
1. Tap "Inventory & daily email" — "This tab links stock to what can be sold."
2. Switch "Limit sales by ingredient stock" — "Turn it on only when your stock counts are accurate."
3. Switch "Daily sales & stock email"; language row — "Get one sales and stock email every day at 01:00."
4. Tap "Send test" — "Tap “Send test” to get today's email now."
5. Tap "Save changes" — "Tap “Save changes”."

### admin.settings.security — Void passcode and sign-in codes
Subtitle: Protect voids and sign-ins. Route: `/settings?tab=security`
1. Void passcode card with "SET" — "The void passcode lets a manager approve cancelling sent items."
2. Type 4–6 digits; tap "Update passcode" — "Type a new 4–6 digit code and tap “Update passcode”."
3. Sign-in codes; tick email / WhatsApp — "Choose how one-time sign-in codes reach you."
4. Tap "Save" — "Tap “Save”."
5. My mobile line — "Your verified mobile can receive codes on WhatsApp."

### admin.settings.whatsapp — Connect WhatsApp for loyalty offers
Subtitle: Send offers from your own number. Route: `/settings?tab=whatsapp`
1. WhatsApp tab — "WhatsApp sets the number your loyalty offers are sent from."
2. "Sends through" dropdown — "Choose the gateway you use."
3. Session ID + API key fill — "Paste the Session ID and API key from your gateway."
4. Tap "Test connection"; "Sends from" fills — "Tap “Test connection” to see which number sends."
5. Offer message edited — "Write the default offer message; {name} fills in itself."
6. Tap "Save WhatsApp settings", then "Send test" — "Save, then send yourself a test message."
