# Dashboard — `/`

**Purpose** — The Dashboard is the first screen the owner or manager sees after signing in. It shows, at a
glance, how much the restaurant sold, how many orders came in, the average bill and how many orders were
cancelled, for today, the last 7 days or the last 30 days. It also shows when the restaurant is busiest
and which team member sold the most.

Screens (all in this folder):
- 01-today-en-desktop.jpg — default state, "Today" selected
- 02-7days-en-desktop.jpg — "7 days" selected
- 03-30days-en-desktop.jpg — "30 days" selected (most data in the demo)
- 04-30days-chart-tooltips-en-desktop.jpg — hover tooltips on both charts
- 05-30days-en-phone.jpg — phone layout (390 px)
- 06-menu-drawer-en-phone.jpg — phone: ☰ menu drawer open

Note: the screenshots are 800 px wide renders of a 1366 px viewport (scale ≈ 0.585). All coordinates
below are CSS px at 1366 × 860.

## Global admin shell (applies to every admin page)
- **Sidebar** `aside` x0 y0 w240 h860, bg #FDFBF8 (253,251,248), right hairline.
  - Logo image 48×48 at (24,25), radius 4 (Saffron Table crest).
  - Restaurant name "Saffron Table UAT" — Cormorant (serif) 20px weight 300, #0A0805, at (84,16), wraps to 2 lines.
  - "ADMIN" under it — Instrument Sans 11px 500, CSS uppercase, #837A71.
  - Nav items: 20 px line icon at x27 + label at x59, 11px 500 uppercase (CSS), colour #4A4540;
    rows every 42 px starting y≈110. Active item: label + icon red #B52626 and a 2 px red bar on the
    left edge. Nav list scrolls (thin grey scrollbar at the sidebar's right edge).
  - Nav order (label → route): Dashboard `/`, Orders `/orders`, Menu `/dishes`, Tables & QR `/tables`,
    Curbside QR `/curbside`, Inventory `/inventory`, Team `/staff`, Shifts `/shifts`, Analytics
    `/analytics`, Expenses `/expenses`, Reporting System `/reports`, Accounting `/accounting`,
    Credit accounts `/credit`, Team performance `/performance`, Reservations `/reservations`,
    Refunds `/refunds`, Feedback `/feedback`, Offers `/offers`, Loyalty `/loyalty`, Kitchen zones
    `/zones`, Settings `/settings`, Open app `/launch`.
  - Footer block (y 746–860, top hairline): avatar circle 34×34 "AS" (red text on 8 % red tint, 25 % red
    border, round) + "ALMUNDHAR AL SADRANI" (13px, truncated "ALMUNDHAR AL…") + "RESTAURANT OWNER"
    (10px uppercase grey) + sign-out icon button (34×34).
    Bottom row of 34×34 icon buttons: moon (Switch to Night mode), "ع" (language, Readex Pro 19px),
    sliders icon = **Setup guide** link (`/onboarding`), and "‹" Collapse sidebar at the right.
- **Main** starts at x 280 (40 px padding after the sidebar), page bg #F5F2EE-ish warm off-white.
- Page title: Cormorant 32px weight 300, #0A0805 at (280,40).
- Brand red: #B52626 (text/active), tint bg rgba(139,26,26,0.08) + border rgba(139,26,26,0.25).
- Cards: bg #FDFBF8, 1 px border rgba(10,8,5,0.12), radius 4 px.
- Small caps labels: 11px 500 uppercase #837A71.
- Phone (≤ ~768): sidebar becomes an off-canvas drawer (x −240). A 52 px top bar shows a ☰ "Open menu"
  button at left (36×36) and the wordmark "ORDERA" (Cormorant 20px) centred. Tapping ☰ slides the full
  sidebar in from the left over a grey dim overlay.

## Header & period filter
- Title "Dashboard".
- Three segmented buttons top-right, each h36, 1 px border rgba(10,8,5,0.24), radius 2 px, 11px
  uppercase: **Today** (x1094 w70), **7 days** (x1171 w70), **30 days** (x1248 w78).
  Selected one = red text #B52626 on red tint bg with red-tint border. Default = Today.
  Switching does not change the URL; numbers and charts refresh instantly.

## KPI cards (row of 4)
y117, h125, each w250 (x 280 / 545 / 811 / 1076), gap ≈ 15 px. Label (11px uppercase grey) at top-left
padding 27 px, value Instrument Sans 32px weight 600 black underneath.
| Label | Today | 7 days | 30 days |
|---|---|---|---|
| REVENUE (﷼ OMR symbol icon) | 29.610 | 29.610 | 5418.457 |
| ORDERS | 3 | 3 | 328 |
| AVG ORDER VALUE | 14.805 | 14.805 | 16.621 |
| CANCELLED | 0 | 0 | 1 |
The revenue label shows a small Omani rial currency glyph in brackets ("REVENUE (OMR-icon)").
Money has 3 decimals (OMR).

## Charts (row of 2 cards, y281 h303, w516 each, x 280 and 811)
1. **REVENUE — LAST DAY** / **REVENUE — LAST 7 DAYS** / **REVENUE — LAST 30 DAYS** (title follows the filter).
   Smooth red line chart (#C0392B), light horizontal grid lines, y-axis 0…max (e.g. 0, 350, 700, 1050,
   1400), x-axis dates "MM-DD" (e.g. 11-03 … 11-08, 12-02). With only one day of data it shows a single
   hollow red dot. Hover → vertical cursor line + white tooltip (1 px border rgba(10,8,5,0.24), radius 4,
   12px): first line date "11-05", second line in red "revenue : 1310.57".
2. **ORDERS BY HOUR · TODAY** / **· 7 DAYS** / **· 30 DAYS**. Red bar chart, x-axis hours 8 … 23,
   y-axis 0…max (0,15,30,45,60 for 30 days). Hover tooltip: "23" then red "orders : 4".
   Demo 30-day shape: small at 8, nothing 9–11, rises from 12, peak at 20–21 (~52/49), 22 ≈ 39, 23 ≈ 4.

## Top performer card (y625 h131, full width x280–1326)
- 3 px red left border (accent), card bg.
- Label "TOP PERFORMER · LAST 7 DAYS · TODAY" (the last part follows the filter: "· 7 DAYS", "· 30 DAYS").
- Name 24px regular: Today/7 days → "Monther Alsadrani", role "RESTAURANT OWNER";
  30 days → "Salim Al Rawahi", role "EMPLOYEE".
- Right side stats (20px 600 + 11px uppercase caption): "29.610 REVENUE", "3 ORDERS";
  30 days adds a third: "4.50★ SERVICE" (1593.425 REVENUE, 100 ORDERS).
- Under the card: "SEE THE FULL BREAKDOWN IN TEAM PERFORMANCE AND ANALYTICS." (11px uppercase grey) with
  "Team performance" and "Analytics" as red links (go to `/performance` and `/analytics`).

## Phone layout (390 × 844)
Top bar (☰ + ORDERA). Title "Dashboard" at (16,68). Filter buttons wrap under the title at y113
(Today / 7 days / 30 days, left-aligned). KPI cards stack one per row, full width 358 px, h125. Charts
stack full width (w358, h303). Top performer card full width below.

## Proposed walkthrough topics

### admin.dashboard.overview — Read your day at a glance
Subtitle: See sales, orders, average bill and cancellations in one look. Route `/`.
1. Dashboard opens with "Today" highlighted. — The Dashboard shows how your restaurant is doing right now.
2. Finger points at the REVENUE card, value pulses. — "Revenue" is the total you have sold in the chosen period.
3. Highlight ORDERS and AVG ORDER VALUE cards. — "Orders" counts bills; "Avg order value" is the average bill.
4. Highlight CANCELLED card. — "Cancelled" shows how many orders were cancelled.
5. Highlight Top performer card. — "Top performer" shows who on your team sold the most.
6. Tap the red "Team performance" link (cursor only). — Tap “Team performance” or “Analytics” for the full breakdown.

### admin.dashboard.period — Switch between today, 7 days and 30 days
Subtitle: Compare short and long periods with one tap. Route `/`.
1. Dashboard with "Today" selected. — Use the buttons at the top right to change the period.
2. Tap "7 days"; button turns red, numbers update. — Tap “7 days” to see the last week.
3. Tap "30 days"; KPIs jump to 5418.457 / 328 / 16.621 / 1. — Tap “30 days” to see the whole month.
4. Revenue line chart redraws with dates 11-03…12-02. — The revenue chart now shows each day of the month.
5. Top performer changes to Salim Al Rawahi with 4.50★ service. — The top performer also follows the period you pick.
6. Tap "Today" again. — Tap “Today” to go back to today’s figures.

### admin.dashboard.charts — Find your busiest hours
Subtitle: Read the revenue line and orders-by-hour bars. Route `/`.
1. "30 days" selected, both charts visible. — The two charts show when money and orders come in.
2. Finger hovers the line peak; tooltip "11-05 · revenue : 1310.57". — Hover a point to see that day’s revenue.
3. Finger hovers the tallest bar (20); tooltip shows orders. — Each bar is one hour of the day; taller means busier.
4. Highlight bars 19–22. — Plan more staff for your busiest hours, here 19:00 to 22:00.
5. Pan to empty hours 9–11. — Quiet hours are a good time for prep and deliveries.

### admin.dashboard.phone — Use the Dashboard on your phone
Subtitle: Same numbers, stacked for a small screen. Route `/`.
1. Phone frame, Dashboard stacked cards. — On a phone the Dashboard stacks the cards one under another.
2. Tap "30 days" under the title. — The period buttons sit right under the title.
3. Scroll down through the cards and charts. — Scroll down to see the charts and top performer.
4. Tap ☰ at the top left; menu slides in. — Tap ☰ to open the menu and jump to other sections.
