# Reservations — `/reservations`

## Purpose
Reservations is the restaurant's table-booking diary. The host or manager uses it to see which guests
are booked on each day, to write down a new booking taken by phone or walk-in, and to move each booking
along (confirm it, seat the guest when they arrive, or mark a no-show / cancellation).

Sidebar item: "RESERVATIONS" (calendar icon), between "TEAM PERFORMANCE" and "REFUNDS". Active item =
red text rgb(181,38,38) with a 2px red bar on the left edge.

## Screenshots
| file | state |
|---|---|
| 01-calendar-en-desktop.jpg | December 2026, today (Wed 2 Dec) selected, empty day |
| 02-day-selected-en-desktop.jpg | November 2026, Sat 7 Nov selected — 4 COMPLETED bookings |
| 03-day-actions-en-desktop.jpg | Sun 8 Nov — CONFIRMED card (Seat / No-show / Cancel) + PENDING card (Confirm / Cancel) |
| 04-new-reservation-drawer-en-desktop.jpg | "New reservation" drawer (empty form, Reserve disabled) |
| 05-new-reservation-drawer-en-phone.jpg | same drawer at 390 px (sheet from the left edge, ~360 px wide) |
| 06-calendar-day-en-phone.jpg | phone layout: calendar full width, day list below |

## Main screen (one screen, no tabs) — layout at 1366×860
Page background rgb(247,244,239) (warm off-white); sidebar 240 px wide on the left. Content is a
two-panel layout: calendar on the left (x 280–906), selected-day list on the right (x 946–1326).
- `h1` "Reservations" — x280 y51, Cormorant 32px weight 300, near-black rgb(10,8,5).
- Button "NEW RESERVATION" — x735 y40 171×48, solid near-black bg, off-white text, 11px Instrument
  Sans 500 UPPERCASE, radius 2px. Top-right of the calendar column.
- Month bar (y112): "←" button 41×36 (outline 1px rgba(10,8,5,.24), radius 2px) at x280, month title
  `h2` "December 2026" centred (Cormorant 20px 300), "→" button at x866.
- Weekday header row y164: "MON TUE WED THU FRI SAT SUN" (11px, uppercase, grey rgb(131,122,113)).
  Week starts Monday.
- Day cells: buttons 86×64, gap 4 px, bg rgb(253,251,248), border 1px rgba(10,8,5,.12), radius 2px.
  Day number top-left 13px weight 600 rgb(74,69,64). Days with bookings show a red count line below
  the number, e.g. "4 ⬩" (11px, red rgb(181,38,38)). Empty leading cells before the 1st are blank.
- Selected day: pinkish fill rgba(139,26,26,.08), border rgba(139,26,26,.25), number turns red.
  Today is pre-selected on load.
- Right panel `h2` "Wednesday 2 December" (Cormorant 20px) at x946 y40. Empty state text
  "No reservations this day." (Cormorant 15px, grey, italic-looking).

### Reservation card (right panel) — class `ops-card`
380×89 (93 with action buttons), bg rgb(253,251,248), border 1px rgba(10,8,5,.12), radius 4px,
3px coloured LEFT border (status colour), 8px gap between cards.
- Row 1: guest name (Cormorant 17px) + caption "4 GUESTS · T-6" (11px uppercase grey) on the left;
  time "07:15 PM" (13px weight 600) on the right.
- Row 2: status badge (10px uppercase weight 600, tinted pill, radius 2px) on the left; text-only
  action buttons (11px uppercase red) on the right.
- Statuses & colours:
  - PENDING — red text rgb(139,26,26) on rgba(139,26,26,.08), red left border. Actions: "CONFIRM",
    "CANCEL".
  - CONFIRMED — amber rgb(181,112,26) on rgba(181,112,26,.14), amber left border. Actions: "SEAT",
    "NO-SHOW", "CANCEL".
  - COMPLETED — green rgb(45,106,79) on rgba(45,106,79,.14), green left border. No actions.
  - CANCELLED / NO SHOW — red badge, whole card faded to 50% opacity. No actions.
- Cards are not clickable (no detail view).

### Sample data (Saffron demo, November 2026)
- 1 Nov: Ahmed Al Barwani, 3 guests, T-4, 08:00 PM, COMPLETED
- 2 Nov: Sheikha Al Hinai 4·T-5 07:00 PM COMPLETED; Hind Al Rawas 4·T-2 08:30 PM NO SHOW
- 3 Nov: Lamya Al Rasbi 5·T-7 CANCELLED; Noura Al Said 3·T-7 COMPLETED; Dana Al Hashmi 3·T-6 COMPLETED
- 7 Nov: Saleh Al Mandhari 4·T-6 07:15 PM; Rawan Al Jahwari 3·T-4 07:45 PM; Hamad Al Busaidi 5·T-1
  09:30 PM; Layla Al Zadjali 4·T-2 10:00 PM — all COMPLETED
- 8 Nov: Ahmed Al Hinai 4·T-7 08:00 PM CONFIRMED; Mariam Al Zadjali 2·T-2 09:15 PM PENDING
- 9 Nov: Hamad Al Siyabi 6·T-1 07:30 PM CONFIRMED; Huda Al Mamari 3·T-3 08:45 PM CONFIRMED
- 10 Nov: Nasser Al Riyami 4·T-3 08:00 PM PENDING; 12 Nov: Muna Al Hashmi 8·T-8 CONFIRMED;
  13 Nov: Faisal Al Nabhani 2·T-4 09:00 PM CONFIRMED
- December 2026 has no bookings.

## "New reservation" drawer
Opens from "NEW RESERVATION". Fixed panel on the RIGHT, x966 y0 400×860, white bg, 1px left border
rgba(10,8,5,.12); the rest of the screen is dimmed with rgba(10,8,5,.55). Slides in from the right.
Fields (labels 11px uppercase weight 500; inputs are underline-only, 49px tall, 15px text):
| label (as shown) | type | default / placeholder | notes |
|---|---|---|---|
| GUEST NAME | text | empty | full width (351px) |
| PHONE | text | empty | full width |
| DATE | text with calendar icon | the selected calendar day, e.g. "08/11/2026" (placeholder DD/MM/YYYY) | half width (168px) |
| TIME | time | "07:00 PM" | half width, clock icon |
| PARTY SIZE | number-like text | "2" | half width |
| TABLE (OPTIONAL) | select | "Unassigned" | options: Unassigned, T-1 … T-8 |
| NOTES | textarea | empty | full width, 73px tall |
Buttons (y551, 48px tall): "CANCEL" (outline, left half) and "RESERVE" (filled; greyed
rgb(131,122,113) and disabled while the form is empty — presumably turns black once the required fields are filled; not
tested because typing was not allowed).
No help text in the drawer.
- Phone (390px): the drawer becomes a near-full-height sheet ~355 px wide from the left with a
  dimmed strip on the right; fields keep the same 2-column pairs.

## Phone layout (390×844)
Top bar with "☰" menu and "ORDERA" wordmark; sidebar hidden. Title + "NEW RESERVATION" button on one
row; calendar fills the width (cells ~47×62); the selected-day list moves BELOW the calendar.

## Proposed walkthrough topics

### admin.reservations.add — Take a new reservation
Subtitle: Write down a table booking in under a minute. Route: `/reservations`
1. Calendar view with today highlighted — "Reservations shows every table booking, day by day."
2. Finger taps a day cell (e.g. 8) — "Tap the day the guest wants to come."
3. Finger taps the black button top-right; drawer slides in — "Tap “New reservation”."
4. Guest name and phone type in — "Type the guest's name and phone number."
5. Date already filled, time changes to 08:00 PM, party size 4 — "Check the date, then set the time and party size."
6. "Table (optional)" dropdown opens, T-7 picked — "Pick a table now, or leave it “Unassigned”."
7. Notes field gets "Birthday" — "Add any notes, like a birthday or a high chair."
8. "Reserve" turns black and is tapped; new card appears as PENDING — "Tap “Reserve” to save the booking."

### admin.reservations.manage — Confirm, seat or cancel a booking
Subtitle: Move each booking along on the day. Route: `/reservations`
1. Calendar with red counts under days — "Red numbers under a day show how many bookings it has."
2. Finger taps a day; list fills on the right — "Tap a day to see its bookings on the right."
3. Pending card highlighted, finger on "Confirm" — "Tap “Confirm” once you've agreed the booking with the guest."
4. Card badge turns amber CONFIRMED with Seat / No-show / Cancel — "Confirmed bookings get “Seat”, “No-show” and “Cancel”."
5. Finger taps "Seat" when guest arrives — "When the guest arrives, tap “Seat”."
6. Another card: finger on "No-show"; card fades — "If they never come, tap “No-show”; the card fades out."
7. Month arrows tapped — "Use ← and → to move between months."
