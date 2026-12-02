# Guest QR menu — research notes (Saffron Table UAT, table T-1)

Studied live at 390 x 844 (light) on `/menu/{table-token}` (token NOT recorded here; the help package
uses the fake route `/menu/demo`). Screens that send something to the restaurant were NOT used
(place order, pay, call waiter, request bill, feedback, loyalty join). Their look and wording were read
from the guest app's own JavaScript bundle (read-only fetch of `/menu/assets/index-*.js`) and from
`research/i18n/qr-en-ar.json`. The cart is kept only in the guest's browser
(`localStorage ordera_cart_{token}`); adding to cart sent no request. The test dish was removed again
(cart = `[]`).

**Language switch not used:** the guest menu stores its language in `localStorage ordera_lang`, the SAME
key the admin uses on this origin, so flipping it would have switched the admin for other researchers.
Arabic comes from `qr-en-ar.json` and from the menu API (`name_ar` of dishes/sections).

## Purpose
The page a guest sees after scanning the QR code on their table. They browse the menu, open a dish,
pick its options, build an order, send it to the kitchen, follow it, pay (online or with a waiter),
call a waiter or ask for the bill, join the loyalty club and rate the visit. No sign-in.

## Routes (from the bundle)
`/menu/:token` → index (welcome / table of contents) · `toc` · `browse` · `track/:orderId` ·
`receipt/:orderId` · `feedback/:orderId`. Curbside uses `/menu/pickup/:token/...` (not covered).
Loyalty card page `/menu/card/:token`.

## Design tokens seen (guest app)
bg `#f7f4ef` (247,244,239) · elevated `#fff` · surface cards `#fdfbf8` with 1px `rgba(10,8,5,.1)`,
radius 4 · ink `#0a0805` · ink-secondary `#4a4540` · **ink-muted `#9a9088`** (lighter than admin) ·
accent `#8b1a1a` · accent-soft `#b52626` · success `#2d6a4f` · loyalty gold `#c8a24a`.
Fonts: display Cormorant Garamond (300/400), UI Instrument Sans, prose "Instrument Serif" italic
(chef note, empty states, review note), Arabic Readex Pro.
Text sizes: xs 11 · sm 13 · base 15 · md 17 · lg 20 · xl 24 · 2xl 32 · 3xl 44.
Spacing: xs 4 · sm 8 · md 16 · lg 24 · xl 40 · 2xl 64. `.label/.caption` = 11px 500 uppercase
+0.05em (caption muted). Buttons: `.btn-primary` ink bg, ivory text, 11px uppercase +0.12em, min-h 44,
radius 2; `.btn-ghost` 1px `rgba(10,8,5,.22)` border, ink text. Inputs: underline only (1px strong),
focus underline accent. Sheets: white, radius 6 6 0 0, grab handle 36x4 at top, overlay
`rgba(10,8,5,.55)` + 4px blur. Toasts: react-hot-toast top-center 16px from top, white, 1px border,
13px text.

## 1. Welcome / table of contents (`/toc`) — 01-welcome-toc-en-phone.jpg
- Top: "TABLE T-1" caption (x24 y24, muted) · language button "العربية" (63x44, 1px border, radius 2;
  shows the OTHER language: in Arabic it reads "English").
- Logo 96x96 (x24 y132) · h1 "Saffron Table UAT" Cormorant 44px/300 · red 24px rule + "RESTAURANT"
  caption (sector).
- Section list (Cormorant 28px/400, hairline under each, count on the right "9 ITEMS" caption):
  Signature Mains 9 · Small Plates 3 · Desserts 3 · Beverages 3 · Special Room Services 1 item.
- Button "VIEW FULL MENU" (ghost, 178x48, centred). Tapping a section opens browse at that section.

## 2. Browse (`/browse`) — 02, 03, 13, 14
- Header (scrolls away, not sticky): logo 44x44 radius 10 · h1 "Saffron Table UAT" 24px · "TABLE T-1"
  caption · language button "العربية" · cart button 44x44 (cart icon; red badge 18px with count,
  crimson bg, after adding).
- Search: underline input "Search the menu" with magnifier (y71, h51); typing filters instantly:
  "1 FOUND" caption, result cards show the section name ("BEVERAGES") above the dish; "✕" clears.
  Empty: "No matches" / "Nothing on the menu matches “{q}”."
- Section chips (horizontal scroll, y132 h90): 44x44 photo + 11px uppercase name; active = crimson
  text ("SIGNATURE MAINS"). Tap → page scrolls to that section.
- **Featured** carousel: big cards 358x315 (photo 200 tall), "FEATURED" crimson caption, dish name
  Cormorant 24px, price 15px/600 with rial glyph under it.
- Section heading Cormorant 32px/300 + 32px crimson rule.
- Dish grid 2 columns, cards 170-172 wide x ~256: photo 127 tall (or a big Cormorant initial letter
  "C" on white when no photo), name Cormorant 20px, one-line description 11px, price 13px/600 + rial,
  prep time "16 MIN" caption on the right. No "+" button: tapping a card opens the dish sheet.
- Floating buttons (bottom-right): **Request the bill** 52x52 white circle with receipt icon (x314
  y698) above **Call waiter** 60x60 black circle with bell (x310 y760). They move up by 72 when the
  order bar is shown.
- Order bar (after adding): full-width black bar 358x46 at bottom (y782): "YOUR ORDER · 1 ITEM" left,
  "4.800 ﷼" right (flashes crimson for a moment when an item is added).

Dishes (EN / AR from the menu API), price, prep time:
Signature Mains (الأطباق الرئيسية): Saffron Chicken Machboos مكبوس الدجاج بالزعفران 4.500 16 min ·
Slow-Cooked Lamb Shuwa شوّا لحم مطهو ببطء 6.900 13 · Chargrilled Mishkak Platter صحن مشكاك مشوي 4.800
15 (no photo) · Hammour in Spinach Cream هامور بكريمة السبانخ 7.900 19 · Grilled Tiger Prawns 6.800 ·
Shish Taouk Plate 4.200 · Smoked Beef Ribs 7.500 · Lamb Madfoon 7.200 · Spicy Chicken Masala 4.600.
Small Plates (المقبلات): Roasted Garlic Hummus حمص بالثوم المحمص 1.800 7 · Saffron Garden Bowl 2.600 ·
Lamb Sambousek 2.200. Desserts (الحلويات): Saffron Milk Cake كيكة الحليب بالزعفران 2.400 5 ·
Warm Chocolate Brownie 2.300 · Strawberry Panna Cotta 2.200. Beverages (المشروبات): Saffron Karak
كرك بالزعفران 0.700 4 · Spanish Latte 1.600 · Strawberry Mint Cooler 1.700. Special Room Services
(خدمات الغرفة الخاصة): Water Refill 0.300.
Featured: Machboos, Lamb Shuwa, Hammour.

## 3. Dish sheet — 04, 05, 06, 07
Bottom sheet from y68 (white, handle, round "×" 32px at top-right). Photo full width 293 tall.
- Name Cormorant 32px/300 (left) · price 17px/600 + rial (right).
- Description 15px ink-secondary · "680 KCAL" caption · allergen chip "⚠ Nuts" (amber text on
  amber tint, radius 8) · "PROTEIN 42.0G · CARBS 72.0G · FAT 22.0G" caption.
- 24px crimson rule, then chef note in Instrument Serif italic 17px ("Marinated overnight and finished
  with saffron stock.").
- Option group: legend "RICE CHOICE" + "REQUIRED" (muted; turns crimson when the guest tries to add
  without choosing) + crimson rule; radio rows 49px with hairlines: "Saffron Rice" · "Brown Rice
  +0.300". Chosen = filled crimson dot + bold name. Multi-choice groups say "Choose up to {n}".
- "QUANTITY" row: "−" 44x44 · "1" · "+" 44x44 (outline, radius 2).
- Sticky footer: black button "ADD TO ORDER · 4.500 ﷼" (342x46); total follows the option
  (4.800 with Brown Rice). Without the required choice the button flashes crimson and nothing is added.
- No per-dish note field on the sheet ("Notes for the kitchen" is on the order).

## 4. Your order (cart sheet) — 09, 10, 15
Sheet from y68, scrolls. h2 "Your order" Cormorant 32px/300.
- Line: dish name Cormorant 17px · option caption "BROWN RICE" · "−" "1" "+" (32px boxes) · line total.
  "−" at 1 removes the line.
- Upsell: "Complete it with Saffron Karak" (prose italic) + small card (44px photo, name, 0.700).
- "DISCOUNT CODE" underline input + "APPLY" ghost button 80x44.
- "NOTES FOR THE KITCHEN" textarea, placeholder "Allergies, preferences…".
- "ADD A TIP": text buttons "10%" "15%" "No tip" (selected = crimson with crimson underline).
- Loyalty (program name "SAFFRON REWARDS" label): gold caption "EARN 2 POINTS PER ﷼ ON THIS ORDER —
  ADD YOUR EMAIL TO JOIN." + underline inputs "Email address", "Mobile number".
- Totals: "Subtotal 4.800" · "Tax (5%) 0.240" · rule · "TOTAL 5.040" (17px).
- "PLACE ORDER · 5.040 ﷼" black full width; caption under it (always for tables):
  "ONLINE PAYMENT ARRIVES SOON — PAY AT THE COUNTER FOR NOW."
- Empty: "Your order" + prose italic "Nothing here yet — the menu awaits." + ghost "BROWSE THE MENU".

## 5. Review your order (from bundle; NOT opened — the browser safety check refused)
"PLACE ORDER" only opens this second sheet; the order is sent by "Confirm order".
Sheet (radius 6 top): h3 "Review your order" (24px) · caption "One last look before it goes to the
kitchen." · lines "1× Saffron Chicken Machboos" + options caption + line total · "Total 5.040" (display
20/24) · note with red start border, italic: "Once you confirm, this order is sent and can no longer
be cancelled from your phone. Please check it over — a member of staff can help if something isn’t
right." · primary "CONFIRM ORDER · 5.040 ﷼" (while sending "Sending…") · ghost "NOT YET — BACK TO MY
CART". If loyalty email/mobile were typed, the guest is enrolled right after the order is placed.

## 6. Order status (`track/:orderId`, from bundle)
caption "ORDER STATUS · TABLE T-1" · h1 "Order {number}" 32px · (rush) quote "We’re experiencing high
demand — preparation may take longer" · vertical stepper: 11px dots (crimson when reached, outlined
when not; current one pulses), 1px line between (crimson once passed), labels Cormorant 20px:
"Placed" · "Confirmed" · "Preparing" · "Ready"; under the current one "READY IN ~15 MIN".
When paid: green dot "Paid" + "5.040 ﷼ · time". Lines "1× Saffron Chicken Machboos 4.800", Subtotal,
Tax, Total. Loyalty blocks (join "Earn rewards on this order", or "Already a member? Use your points").
Buttons (unpaid): primary "PAY ONLINE · 5.040 ﷼" (only if the restaurant allows online pay) + ghost
"PAY WITH A WAITER" (when online pay is off it becomes the primary "PAY WITH A WAITER · 5.040 ﷼") ·
ghost "ORDER MORE". After "Pay with a waiter": toast "A member of staff is on the way to take your
payment." and a ✓ card "A waiter is on the way" / "Pay them at the table — no need to pay online."
Paid: primary "VIEW RECEIPT" + ghost "SHARE YOUR IMPRESSIONS"; 2 min after served/paid the page opens
feedback by itself. Floating bill + bell buttons stay on this page.
Pay online: button shows "Opening secure payment…", a secure card window opens (Amwal, not seen),
then toast "Payment confirmed" (or the loyalty "REWARD EARNED +n points · added to your account ·
New balance · n points" card). If the gateway is not set up the toast says "Pay at the counter".
**Saffron:** the cart caption says online payment arrives soon, so the online window was not seen.

## 7. Call waiter — 11
Bell → sheet (white, radius 6, handle): 44px tinted circle with bell + "Call waiter" (Cormorant 24px)
+ caption "A TEAM MEMBER IS ON THE WAY" · (optional "ASK FOR" quick request chips — none set up for
Saffron) · textarea placeholder (italic) "Extra napkins, water, a high chair… (optional)" · primary
"RING FOR SERVICE" (342x52) · ghost "CLOSE". After ringing: toast "Staff notified", the bell turns into a
✓ and a thin ring counts down 60 s; title "Available again in {n}s".

## 8. Request the bill — 12
Receipt button → sheet: tinted circle with receipt icon + "Request the bill" + caption "WOULD YOU LIKE
US TO BRING YOUR BILL?" · primary "YES, REQUEST THE BILL" · ghost "CLOSE". After: toast "Staff
notified", ✓ + 60 s ring.

## 9. Feedback (`feedback/:orderId`, from bundle)
h1 "How was everything?" (32px) · 5 stars (40px) · label "THE FOOD" 5 stars (26px) · "THE SERVICE" 5
stars · textarea "A few words, if you wish…" · primary "SEND" (needs the overall stars) · ghost "SKIP".
Then: "Thank you." · "Your impressions help us refine every detail." · (Google review button if set)
· ghost "BACK TO MENU".

## Restaurant switches that change this screen (admin Settings → Guest ordering)
Guests can order from the QR (off = view only) · Let guests pay online (off = no "Pay online", "Pay with
a waiter" becomes main) · Require online payment before kitchen · Show preparation time ("16 MIN") ·
Only take orders during opening hours ("We’re closed right now — Ordering opens again at {time}").

## Walkthrough topics built (help/topics/qr/…)
- qr.guest-ordering.browse · qr.guest-ordering.dish · qr.guest-ordering.place-order ·
  qr.guest-ordering.order-status
- qr.guest-paying.pay-online · qr.guest-paying.pay-waiter · qr.guest-paying.rewards
- qr.guest-service.call-waiter · qr.guest-service.request-bill · qr.guest-service.feedback ·
  qr.guest-service.language
(Step sentences: see each area's index.js.)
