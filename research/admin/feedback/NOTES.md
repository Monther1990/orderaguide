# Feedback — `/feedback`

## Purpose
Feedback shows what guests thought of their visit. After paying, guests can rate the food, the service
and the visit overall (1–5 stars) and leave a comment; every rating lands here with its order number,
table and date. Managers read it to spot problems quickly (a cold dish, slow service) and to see the
trend over the last 30 days. It is read-only — nothing to add or edit.

Sidebar item "FEEDBACK".

## Screenshots
| file | state |
|---|---|
| 01-all-en-desktop.jpg | default view, filter "ALL" |
| 02-filter-1star-empty-en-desktop.jpg | filter "1★" → empty state |
| 03-trend-bar-hover-en-desktop.jpg | hovering/focusing a bar shows the day's numbers top-right of the chart |
| 04-all-en-phone.jpg | phone layout |

## Layout (1366×860) — one screen, no tabs
- `h1` "Feedback" x280 y40 (Cormorant 32px weight 300).
- **4 stat cards** in a row, y101, each 244×151, gap ~15px, bg rgb(253,251,248), 1px border
  rgba(10,8,5,.12), radius 4px:
  - "OVERALL" — "4.5" (32px weight 600) + gold stars "★★★★★" (13px, rgb(201,162,39)).
  - "THE FOOD" — "4.5" + stars.  "THE SERVICE" — "4.5" + stars.  "RESPONSES" — "24" (no stars).
  Labels are 11px uppercase grey rgb(131,122,113).
- **Trend card** x280 y291 1020×143: caption "LAST 30 DAYS" left; right caption
  "BAR HEIGHT = AVG RATING · DARKER = MORE RESPONSES". Bars (one per day that has ratings; demo has
  6) fill the width, 72px max height, accent red rgb(139,26,26), radius 2px 2px 0 0, gap 4px.
  Bar height = average rating /5; opacity 0.35–1 by number of responses.
  Hover/focus on a bar: that bar goes fully opaque with a 1px outline, and the right caption becomes
  e.g. "FRI 6 NOV · ★★★★★ 4.6 AVG · 5 RESPONSES".
  Demo bars: Mon 2 Nov 5.0 (2 responses) · Tue 3 Nov 5.0 (4) · Wed 4 Nov 4.3 (3) · Thu 5 Nov 4.0 (4) ·
  Fri 6 Nov 4.6 (5) · Sat 7 Nov 4.7 (3).
- **Filter row** y475: caption "FILTER" then small buttons (32px tall, radius 2px, 11px):
  "ALL" · "5★" · "4★" · "3★" · "2★" · "1★". Active = red text on pink tint with red border.
- **Feedback list** (no card, rows separated by 1px lines):
  - Row line 1: star row (gold filled, grey empty) on the left; caption on the right
    "#261107-C88277 · T-8 · 7 NOV" (order number · table if any · date).
  - Line 2 caption: "FOOD 5★ · SERVICE 5★".
  - Optional comment: 17px regular text in curly quotes, e.g. “Ordered from the QR at the table —
    so easy, and the food came fast.” Arabic comments are right-to-left.
  - Footer caption centred: "24 SHOWN · THAT’S EVERYTHING". If more exist, a full-width outline
    button "LOAD MORE" appears (more also loads automatically on scroll).
- Empty states (Cormorant italic grey, centred): "No impressions at this rating." (filter) /
  "No impressions shared yet." (no feedback at all). Error: "Couldn’t load feedback. Retry".
- Rows are not clickable.

### Sample comments (demo)
- #261105-FD21DE · T-3 · 5 Nov — Food 2★ · Service 3★ — “My machboos arrived cold. They refunded it,
  which I appreciated.” (the only 2★)
- #261106-23D5CD · 6 Nov — Food 3★ · Service 4★ — “Prawns were a bit overcooked tonight, but the
  staff were kind about it.” (the only 3★)
- #261105-9D5269 · T-1 · 5 Nov — 5★/5★ — “The machboos is the best I have had in Muscat. Lovely
  service from Omar.”
- #261102-EB39CC · T-5 · 2 Nov — “Curbside pickup was spot on — paid on my phone and the food came
  straight to the car.”
- Arabic: “أفضل مدفون جربته، شكراً للشيف” (best madfoon I tried, thanks to the chef).

## Phone (390×844)
Title, then the 4 stat cards stacked full width (one per row), then the trend card (caption wraps
to 2 lines), filter buttons, then the list.

## Proposed walkthrough topics

### admin.feedback.read — Read what guests say
Subtitle: Ratings and comments from every paid order. Route: `/feedback`
1. Whole page fades in — "Feedback collects the star ratings guests leave after paying."
2. Highlight the 4 cards — "The top cards show the average for overall, food and service."
3. Finger hovers a bar; caption changes — "Point at a bar to see that day's average and responses."
4. Scroll the list; one comment highlighted — "Each row shows the order, table, date and the guest's words."
5. Highlight the order number caption — "Use the order number to find the order in Orders."

### admin.feedback.filter — Find unhappy guests fast
Subtitle: Filter by star rating. Route: `/feedback`
1. Filter row highlighted — "Use the filter to show only one star rating."
2. Finger taps "2★"; list shrinks to one row — "Tap “2★” to see the low ratings."
3. Comment highlighted (“My machboos arrived cold…”) — "Read the comment to see what went wrong."
4. Finger taps "1★"; empty message — "“No impressions at this rating.” means none yet — good news."
5. Finger taps "All" — "Tap “All” to see every rating again."
