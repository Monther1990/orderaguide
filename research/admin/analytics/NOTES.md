# Analytics — research notes (Saffron Table UAT, day mode, 1366 px, EN)

Route `/analytics` (sidebar "ANALYTICS", line-chart icon). Screenshots 800 px wide (1366×860 ×0.585); sizes below are
real CSS px. Owner-only page (always hidden from branch managers). No PDF was exported.

**Purpose** — Analytics shows how the restaurant is doing over a chosen period: money taken, number of orders,
average bill, guests served, the busiest hours and the best-selling dishes. The owner uses it to spot trends and
plan staff and stock.

Single screen, no tabs.

## Header (y≈40)
- h1 "Analytics" x=280 y=52 (Cormorant 32/300).
- Right-aligned filter bar: FROM date field x=694 (140×49 underline, value "03/11/2026", calendar icon) · "TO" (11px uppercase muted) ·
  TO date field x=867 ("02/12/2026") · preset buttons **7D** (41×36) · **30D** (50×36) · **90D** (50×36) — outlined, 2 px radius,
  11px uppercase #4a4540; no "active" highlight is shown on presets · **EXPORT PDF** (132×48 outlined, black text) — not pressed.
- Default range = last 30 days (03/11/2026 → 02/12/2026). 7D → 26/11/2026–02/12/2026; 90D → 04/09/2026–02/12/2026.
  Date fields open the same calendar popup as elsewhere (month title, Mon-first grid, TODAY link).

## KPI tiles (row 1 y=113, row 2 y=222; each 194×94, gap 15, #fdfbf8, hairline border, 4 px radius)
Label 11px uppercase muted (#837a71) at top, value 24px 600 black. Money labels carry a tiny Omani-rial glyph in brackets "( ﷼ )".
30-day values (7D / 90D in brackets):
- REVENUE (﷼) 5418.457 (29.610 / 6870.639)
- ORDERS 328 (3 / 415)
- AVG ORDER VALUE 16.621 (14.805 / 16.636)
- COVERS 327 (0 / 416)
- SPEND PER HEAD 7.726 (0.000 / 7.839)
- DISCOUNT GIVEN (﷼) 25.490 (0.000 / 27.550)
- LOYALTY POINTS ISSUED 3007 (0 / 3885) — tile 111 px tall because the label wraps to two lines.

## Charts (2×2 grid of cards, each 508×303, #fdfbf8, hairline, 4 px radius; title 11px uppercase muted at top-left)
1. **REVENUE — 2026-11-03 → 2026-12-02** (x=280 y=357): smooth line chart, crimson rgb(192,57,43) 1.5 px stroke, no fill,
   horizontal grid lines rgb(90,85,80) thin, y ticks 0/350/700/1050/1400, x ticks MM-DD (11-03 … 11-08, 12-02) in 10px.
   Line rises from ~850 to ~1310 on 11-05, ~1150 through 11-07, then drops to 0 on 11-08 and stays low to 12-02.
   With a 7-day range only one hollow crimson dot is drawn (12-02 ≈ 29.6).
2. **ORDERS BY HOUR** (x=803 y=357): vertical bars, solid crimson rgb(192,57,43), x = hours 8…23, y ticks 0/15/30/45/60.
   30D shape: 8h ≈3, 12h ≈12, 13h ≈39, 14h ≈29, 15h ≈14, 16h ≈6, 17h ≈23, 18h ≈26, 19h ≈31, 20h ≈52 (peak), 21h ≈49, 22h ≈39, 23h ≈4.
3. **TOP DISHES** (x=280 y≈668): ranked list, rank number muted, dish name 13px, horizontal crimson bar (length relative to #1,
   pale track), count right "×403". 30D: 1 Saffron Karak ×403 · 2 Spanish Latte ×185 · 3 Strawberry Mint Cooler ×148 ·
   4 Saffron Chicken Machboos ×136 · 5 Roasted Garlic Hummus ×94 · 6 Slow-Cooked Lamb Shuwa ×90 ·
   7 Chargrilled Mishkak Platter ×73 · 8 Shish Taouk Plate ×70. (Long names ellipsised.)
4. **PEAK HOURS — DAY × HOUR** (x=803 y≈668): heatmap, columns hours 8–23 (9px labels), rows SUN MON TUE WED THU FRI SAT
   (9px uppercase muted). Cells 24×16, 2 px radius, gap 2; empty = white, filled = crimson rgb(192,57,43) at varying opacity.
   Each cell has a hover title like "Sun 8:00 — 0 orders". Busiest: Thu–Sat 13:00–22:00.
No chart tooltips on hover (only the heatmap's native title).

## Phone (04-analytics-en-phone.jpg, 390×844)
Top bar ☰ + ORDERA. Date fields side by side, then 7D / 30D / 90D / EXPORT PDF in one row. KPI tiles stack one per row
full width; charts stack below one per row.

Screenshots: 01 (30D top), 02 (30D scrolled: charts + top dishes + heatmap), 03 (7D), 04 (phone).

---
## Proposed walkthrough topics

### admin.analytics.overview — Read your sales at a glance
Subtitle: Revenue, orders, average bill and guests for any period. Route `/analytics`.
1. Analytics page loads with tiles. — "Analytics shows how the restaurant is doing over a period."
2. Highlight Revenue and Orders tiles. — "“Revenue” is money taken; “Orders” is how many bills were paid."
3. Highlight Avg order value and Spend per head. — "Check the average bill and how much each guest spends."
4. Highlight Discount given and Loyalty points issued. — "See how much was given away in discounts and loyalty points."
5. Finger moves along the revenue line. — "The revenue line shows which days were strongest."

### admin.analytics.change-period — Change the date range
Subtitle: Switch between last week, month or quarter, or pick dates. Route `/analytics`.
1. Finger on 7D / 30D / 90D. — "Use the quick buttons to switch the period."
2. Tap "7D"; dates change to 26/11 → 02/12, numbers update. — "Tap “7D” to see just the last seven days."
3. Tap the first date box; calendar opens, tap a day. — "Or tap a date box and pick your own start day."
4. Pick the end date. — "Pick the end date — every tile and chart updates."
5. Finger on "Export PDF". — "Tap “Export PDF” to save or share this view."

### admin.analytics.busy-times — Find your busiest hours and best dishes
Subtitle: Plan staff and stock from real demand. Route `/analytics`.
1. Scroll to Orders by hour. — "“Orders by hour” shows when guests order most."
2. Tallest bars at 20 and 21 pulse. — "Taller bars mean busier hours — plan more staff then."
3. Heatmap darkest cells pulse. — "The peak-hours grid shows the busiest day and hour together."
4. Hover a cell; tooltip "Fri 20:00 — 9 orders". — "Darker squares mean more orders at that time."
5. Top dishes list, Saffron Karak bar highlighted. — "“Top dishes” ranks what sells most — keep these in stock."
