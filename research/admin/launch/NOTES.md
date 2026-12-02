# Open app — `/launch`

**Purpose** — "Open an app" is the doorway from the admin to the restaurant's working screens: the till
(POS), the kitchen screen, the waiter app and the special room station. The owner or manager uses it to
open one of those apps in a new browser tab without signing out of the admin. It is also the first screen
staff see when they sign in and need to choose where they are working.

Screens in this folder:
- 01-open-an-app-en-desktop.jpg — desktop
- 02-open-an-app-en-phone.jpg — phone

Coordinates: CSS px at 1366 × 860.

## Layout (inside the admin)
- Title "Open an app" (Cormorant 32px light) at (280,40).
- Caption under it (11px uppercase, #837A71): "OPENS IN A NEW TAB — YOU STAY SIGNED IN HERE."
- Grid of app cards (auto-fit, min 220 px; cards 229 × 129, gap ≈ 16; first row y122, second y268).
  Card = link, white bg, 1 px border rgba(10,8,5,0.12), radius 4, padding 25; hover lifts slightly.
  Each card: app name in Cormorant 24px + description 11px uppercase grey under it.
  | Card | Description | Opens |
  |---|---|---|
  | POS | FLOOR MAP, ORDERS & PAYMENTS | /pos/ (new tab) |
  | Kitchen Display | LIVE ORDER TICKETS FOR THE LINE | /kds/ (new tab) |
  | Waiter | TABLES, CALLS & READY-ORDER DELIVERY | /waiter/ (new tab) |
  | Special Room | CHARCOAL, HOOKAH & PREP STATION | /special-room/ (new tab) |
- Only the apps enabled for this restaurant are shown. If none: italic "No operational apps are enabled for
  this restaurant."
- (Not opened during the study: the cards open other apps in new tabs, which are other researchers' areas.)

## Stand-alone variant (staff sign-in, from the app's code)
When a staff member lands here outside the admin shell: centred page, restaurant name in red 11px
letter-spaced capitals ("SAFFRON TABLE UAT"), big heading "Welcome, <name>", line "Choose where you're working
today.", the same cards (opening in the same tab), and a small "Sign out" text button below.

## Phone (390 × 844)
Top bar ☰ + ORDERA; title and caption; the four cards stack full width (≈ 355 × 105).

## Proposed walkthrough topics

### admin.launch.open-app — Open the POS, kitchen or waiter app
Subtitle: Jump from the admin into a working screen in one tap. Route `/launch`.
1. "Open an app" page with four cards. — “Open an app” opens your restaurant’s working screens.
2. Highlight caption "OPENS IN A NEW TAB…". — Each app opens in a new tab, so you stay signed in here.
3. Tap "POS"; a new tab slides in showing the till. — Tap “POS” for the till: floor map, orders and payments.
4. Back on the admin, tap "Kitchen Display". — Tap “Kitchen Display” for the live tickets your cooks follow.
5. Tap "Waiter". — Tap “Waiter” for tables, guest calls and ready-order delivery.
6. Tap "Special Room". — Tap “Special Room” for the charcoal, hookah and prep station.

### admin.launch.sidebar — Find "Open app" in the menu
Subtitle: Where to find the app launcher. Route `/launch`.
1. Sidebar scrolled to the bottom. — “Open app” sits at the bottom of the admin menu.
2. Tap "OPEN APP". — Tap “Open app” to see every working screen you can open.
3. Cards appear. — Pick the app you need for this device.
