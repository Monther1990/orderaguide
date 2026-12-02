# Refunds — `/refunds`

## Purpose
Refunds is where money is given back to a guest for an order that was already paid — the whole bill
or part of it (for example a dish that came out cold). A cashier or manager requests the refund with a
reason; a manager or owner then approves or rejects it. An approved refund produces an official
**credit note** (numbered CN-…) that can be printed and that reduces the original tax invoice.

Sidebar item "REFUNDS" (below "RESERVATIONS"). Permission hints in Team access (from app text):
"Can see refunds; cannot request or approve one." (view) / "Request, approve and reject refunds." (full).

## Screenshots
| file | state |
|---|---|
| 01-all-list-en-desktop.jpg | "ALL" filter — 3 processed refunds |
| 02-pending-empty-en-desktop.jpg | "PENDING" filter — empty state |
| 03-new-refund-drawer-full-en-desktop.jpg | "New refund" drawer, Full selected |
| 04-new-refund-order-picker-en-desktop.jpg | "Paid order" search dropdown open (no paid orders listed) |
| 05-new-refund-drawer-partial-en-desktop.jpg | drawer with "Partial" → extra "AMOUNT (﷼)" field |
| 06-all-list-en-phone.jpg | phone layout |

## Main screen (single screen, no tabs) — 1366×860
- `h1` "Refunds" x280 y51 (Cormorant 32px, weight 300).
- Header right (y40, 48px tall), status filter buttons, 11px uppercase, radius 2px:
  "ALL" (x834, 52w) · "PENDING" (x894, 83w) · "PROCESSED" (x985, 102w) · "REJECTED" (x1094, 90w).
  Active filter: red text rgb(181,38,38), pink fill rgba(139,26,26,.08), border rgba(139,26,26,.25).
  Inactive: grey text rgb(74,69,64), transparent, border rgba(10,8,5,.24).
  Then "NEW REFUND" primary button (x1191, 135×48, black bg, off-white text).
- Table card x280 y112, max-width 920, bg rgb(253,251,248), 1px border rgba(10,8,5,.12), radius 4px.
  Columns (11px uppercase grey headers): "ORDER" · "AMOUNT" · "TYPE" · "REASON" · "STATUS" · (actions).
  - ORDER: "#261202-DE5261" (13px weight 600) + caption below "OF 1.890 · 2 DEC" (order total · date).
  - AMOUNT: "1.890" (3 decimals, OMR).
  - TYPE: "FULL" / "PARTIAL" (caption grey).
  - REASON: free text, auto direction (Arabic shows right-aligned).
  - STATUS: badge "PROCESSED" (green rgb(45,106,79) on rgba(45,106,79,.14)); credit-note number
    under it, e.g. "CN-NA-000002" (grey caption).
  - Actions column: "PRINT CREDIT NOTE" outline button (red text, 1px border, 139×29) when a credit
    note exists.
  - For a PENDING row (not present in demo; from app code): text buttons "APPROVE" (green) and
    "REJECT" (red). Status badge colours: pending = red, approved = amber, processed = green,
    rejected = red.
- Rows not clickable (no detail view).
- Empty states (Cormorant 20px italic grey, centred): "No refunds with status pending." /
  "No refunds with status rejected." / with no filter and no data: "No refunds requested yet."

### Sample rows (demo)
| Order | of / date | Amount | Type | Reason | Status | CN |
|---|---|---|---|---|---|---|
| #261202-DE5261 | of 1.890 · 2 Dec | 1.890 | FULL | طلب خاطئ — تجربة (wrong order — test) | PROCESSED | CN-NA-000002 |
| #261202-995B67 | of 19.530 · 2 Dec | 2.000 | PARTIAL | الطبق وصل بارد — تجربة (dish arrived cold — test) | PROCESSED | CN-NA-000001 |
| #261105-FD21DE | of 7.980 · 5 Nov | 4.725 | PARTIAL | Machboos reached the table cold — refunded with an apology | PROCESSED | — |

## "New refund" drawer
Right-side drawer x966 y0 400×860, white, dim overlay rgba(10,8,5,.55); click outside closes it.
- `h2` "New refund" (Cormorant 24px).
- "PAID ORDER" label → searchable dropdown button (351×34, white, 1px border, radius 2px) showing
  placeholder "SEARCH ORDER # OR KOT…" with a ⌄ chevron. Opening it shows a search box
  "Type to search…" and the list of paid orders; each option reads
  "#<order number> · <KOT> · <invoice serial> · <total> · <table>". In the demo the list was empty:
  "No match — try fewer letters."
- Radio pair (red accent): "Full" (default; once an order is chosen it reads "Full (7.980)") and
  "Partial".
- When "Partial" is picked an extra field appears: "AMOUNT (﷼)" — the Omani-rial sign icon in the
  label — numeric text input (must be > 0 and ≤ the order total).
- "REASON" textarea (3 rows, required).
- Buttons: "CANCEL" (outline) · "REQUEST REFUND" (black; grey + disabled until an order and a reason
  are given). After saving: toast message, drawer closes, row appears as PENDING.

## Reject dialog (from app code; no pending row in demo to open it)
Right drawer 380 px: title "Reject refund on #<order>?", text "The reason is recorded with the
request.", "REASON" textarea, buttons "BACK" and "REJECT" (disabled until a reason is typed).
Toast after: "Refund rejected."

## Approve → credit note (from app code)
"APPROVE" on a pending row approves at once (no dialog) and shows a toast
"… Credit note CN-XX-000003 issued." The row becomes PROCESSED with its CN number and a
"PRINT CREDIT NOTE" button. Printing opens the browser print dialog with a bilingual slip:
"CREDIT NOTE · إشعار دائن", Credit note no., Date, Original invoice, Invoice date, Invoice total,
Refund (Full/Partial), Reason, Amount before VAT, VAT, TOTAL REFUNDED, "Approved by", Verify code,
"This credit note reduces invoice …". Failure toast: "Could not print the credit note."
(Not clicked — printing is forbidden.)

## Phone (390×844)
Title, then the 4 filter buttons in one row, "NEW REFUND" becomes a full-width black bar, the table
stays a table that scrolls sideways (status column cut off, horizontal scrollbar under it).

## Proposed walkthrough topics

### admin.refunds.request — Request a refund for a paid order
Subtitle: Give money back for a whole order or one dish. Route: `/refunds`
1. Refunds list with filters — "Refunds lists every money-back request and its credit note."
2. Finger taps black button; drawer slides in — "Tap “New refund”."
3. "Paid order" dropdown opens, types "2612", picks an order — "Find the paid order by its number or KOT."
4. Finger taps "Partial"; Amount field appears; 2.000 fills — "Choose “Full”, or “Partial” and type the amount."
5. Reason fills "Dish arrived cold" — "Write the reason — it stays on the record."
6. Finger taps "Request refund"; new PENDING row appears — "Tap “Request refund”. It now waits for approval."

### admin.refunds.approve — Approve or reject a refund
Subtitle: Check pending requests and issue the credit note. Route: `/refunds`
1. Finger taps "Pending" filter — "Tap “Pending” to see refunds waiting for you."
2. Row highlighted with Approve / Reject — "Each waiting refund shows “Approve” and “Reject”."
3. Finger taps "Approve"; toast "Credit note CN-… issued." — "Tap “Approve” — the credit note is issued at once."
4. Row turns PROCESSED with CN number — "The row turns “Processed” and shows its credit-note number."
5. Alternative: finger taps "Reject"; side panel asks for a reason — "To refuse, tap “Reject” and type why."
6. Finger taps "Reject" in panel — "Tap “Reject” to confirm. The guest is not refunded."

### admin.refunds.creditnote — Print a credit note
Subtitle: Hand the guest an official copy. Route: `/refunds`
1. List filtered to "Processed" — "Processed refunds have a credit-note number under the status."
2. Finger taps "Print credit note" — "Tap “Print credit note” on the row."
3. Print preview of the bilingual slip — "The printer dialog opens with the credit note, Arabic and English."
4. Slip zooms on "TOTAL REFUNDED" — "It shows the VAT and total refunded, and the original invoice."
