# Team performance — research notes (Saffron Table UAT, day mode, 1366 px, EN)

Route `/performance` (sidebar "TEAM PERFORMANCE", ribbon/award icon). Owner-only. Screenshots 800 px wide (1366×860 ×0.585);
sizes below are real CSS px. Single screen, no tabs, no drawers; rows are not clickable (cursor auto).

**Purpose** — Team performance ranks staff by the sales they rang up, with their order count, average bill, guest
service rating and how quickly they get ready dishes to guests. The owner uses it to reward top performers, set
commission and spot who needs help.

## Layout (01 = 30 days, 02 = 7 days)
- h1 "Team performance" x=280 y=40 (Cormorant 32/300). Sub "RANKED BY REVENUE · LAST 30 DAYS" (11px uppercase muted; changes to
  "LAST 7 DAYS").
- Period toggle top-right: **7 DAYS** (70×36) · **30 DAYS** (78×36, default active: crimson text, 8% crimson fill, 25% crimson border);
  inactive = outlined #4a4540; 2 px radius, 11px uppercase.
- Table card x=280 y=122, 1046 wide (#fdfbf8, hairline, 4 px radius). Header 38 px, 11px uppercase muted:
  (rank) · TEAM MEMBER · ORDERS · REVENUE · AVG ORDER · SERVICE · DELIVERED · AVG DELIVERY. Rows 73 px.
  - Rank number 11px 600 (rank 1 crimson, others muted) at x=295.
  - Team member: name 13px; role 11px uppercase muted (EMPLOYEE / RESTAURANT OWNER); under it a 3 px crimson bar (2 px radius) whose
    length is proportional to revenue (max 225 px for #1).
  - Orders / Revenue / Delivered 15px 600 black; Avg order and Avg delivery 11px 600 muted; Service = five 15px stars (crimson filled,
    grey empty) + rating 11px muted, or "—".
- 30-day data:
  | # | Team member | Orders | Revenue | Avg order | Service | Delivered | Avg delivery |
  |---|---|---|---|---|---|---|---|
  | 1 | Maha Al Farsi · EMPLOYEE | 102 | 1682.087 | 16.491 | ★★★★★ 4.80 | 408 | 9.6 MIN |
  | 2 | Salim Al Rawahi · EMPLOYEE | 100 | 1593.425 | 15.934 | ★★★★★ 4.50 | 370 | 9.4 MIN |
  | 3 | Omar Al Balushi · EMPLOYEE | 50 | 987.492 | 19.750 | ★★★★☆ 4.00 | 218 | 9.7 MIN |
  | 4 | Monther Alsadrani · RESTAURANT OWNER | 3 | 29.610 | 14.805 | — | 0 | — |
  | 5 | ALMUNDHAR AL SADRANI · RESTAURANT OWNER | 1 | 0.000 | 0.000 | — | 0 | — |
- 7-day data: only "1 Monther Alsadrani · 3 · 29.610 · 14.805 · — · 0 · —".
- Footnote under the card (11px uppercase muted, ~560 px wide): "ORDERS, REVENUE AND SERVICE RATING ARE CREDITED TO WHOEVER ENTERED THE ORDER.
  “DELIVERED” AND “AVG DELIVERY” TRACK WHO MARKED EACH DISH SERVED AND HOW LONG IT SAT READY BEFORE REACHING THE GUEST — LOWER IS BETTER."

## Phone (03, 390×844)
☰ top bar; title, sub, then the 7 DAYS / 30 DAYS buttons on their own row; table keeps all columns and scrolls sideways
(Team member, Orders, Revenue visible; Avg order onward off to the right); names wrap to two lines; footnote below.

---
## Proposed walkthrough topics

### admin.performance.ranking — See who sells the most
Subtitle: Staff ranked by the sales they rang up. Route `/performance`.
1. Team performance table. — "Team performance ranks your staff by the sales they entered."
2. Rank 1 row with the longest red bar highlighted. — "The red bar shows each person's share of sales at a glance."
3. Highlight Orders, Revenue, Avg order. — "Compare orders, revenue and the average bill per person."
4. Tap "7 days"; table updates. — "Tap “7 days” or “30 days” to change the period."
5. Footnote highlighted. — "Sales count for whoever entered the order."

### admin.performance.service-quality — Check service rating and delivery speed
Subtitle: Ratings from guests and how fast dishes reach the table. Route `/performance`.
1. Highlight Service stars column. — "“Service” shows the guests' average rating for each person."
2. Maha's 4.80 pulses vs Omar's 4.00. — "More filled stars mean happier guests."
3. Highlight Delivered column. — "“Delivered” counts the dishes they marked as served."
4. Highlight Avg delivery 9.4 MIN. — "“Avg delivery” is how long ready food waited — lower is better."
5. Finger moves to sidebar TEAM. — "Use this to reward top staff or set commission in Team."
