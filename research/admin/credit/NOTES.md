# Credit accounts — research notes (Saffron Table UAT, day mode, 1366 px, EN)

Route `/credit` (sidebar "CREDIT ACCOUNTS", card icon). Screenshots 800 px wide (1366×860 ×0.585); sizes below are real CSS px.
Nothing was created, saved or received. Demo contact data in screenshot 04 is the demo's own (".example" e-mail); in notes it is replaced.

**Purpose** — Credit accounts are "house accounts" for regular companies or guests who eat now and pay later (for example a
company's team lunches billed monthly). The POS can charge a bill to the account; here the manager sets each account's limit,
sees what it owes, reads its history and records payments when they come in.

Single screen, no tabs.

## List (01)
- h1 "Credit accounts" x=280 y=40 (Cormorant 32/300). Sub (11px uppercase muted): "HOUSE ACCOUNTS THE POS CAN CHARGE BILLS TO · 166.145 ﷼ OUTSTANDING"
  (total owed across accounts, with the rial glyph).
- Black button **NEW ACCOUNT** x=1013 y=45 (147×48).
- Table card x=280 y=138, 880 wide (#fdfbf8, hairline, 4 px radius). Header 38 px, 11px uppercase **black** (not muted):
  ACCOUNT · CONTACT · LIMIT · BALANCE OWED · STATUS · (action). Rows 73 px; whole row is clickable (pointer) and opens the ledger.
  | Account (13px) | Contact (11px uppercase muted) | Limit | Balance owed | Status | |
  |---|---|---|---|---|---|
  | Al Mouj Marina Management | SARA THOMPSON | 300.000 | 11.550 | ACTIVE | EDIT |
  | Dr. Hassan Al Lawati | DR. HASSAN AL LAWATI | 150.000 | 56.735 | ACTIVE | EDIT |
  | Ministry of Heritage & Tourism — Protocol | KHALID AL RAWAHI | 800.000 | 31.185 | ACTIVE | EDIT |
  | Oman LNG — Muscat Office | HUDA AL BALUSHI | 500.000 | 66.675 | ACTIVE | EDIT |
  Numbers 13px 600; ACTIVE = green tag (10px 600 uppercase, 14% green tint). EDIT = outlined button 80×48.

## Account ledger drawer (02) — tap a row (e.g. Oman LNG — Muscat Office)
Right drawer x=906, 460 px wide, white, full height, page dims; "CLOSE" at the bottom of the scroll.
- Title "Oman LNG — Muscat Office" (Cormorant 24/300); sub "HUDA AL BALUSHI · TEAM LUNCHES, INVOICED MONTHLY" (contact · notes).
- Summary box (364×102, #fdfbf8, hairline, 4 px radius): BALANCE OWED **66.675 ﷼** (24px 600) / CREDIT LIMIT 500.000 (15px 600).
- **RECORD A PAYMENT**: input "Amount" (252×49 underline) + **RECEIVE** button (104×49, muted until an amount is typed, then black);
  input "Note (optional)" full width. Not used.
- **LEDGER** list (newest first), each row: type + order no. (13px; Payment/Adjustment in green), 11px uppercase muted
  "date, time · staff · note", right: signed amount 13px 600 and "OWES <running balance>" 11px muted:
  Charge · #261107-4E11E0 — 7 NOV, 08:35 PM · MAHA AL FARSI — +17.535 — OWES 66.675
  Charge · #261107-C88277 — 7 NOV, 02:11 PM · OMAR AL BALUSHI — +10.815 — OWES 49.140
  Charge · #261107-4FB917 — 7 NOV, 02:11 PM · OMAR AL BALUSHI — +22.890 — OWES 38.325
  Payment — 6 NOV, 01:10 PM · MONTHER ALSADRANI · CHEQUE #004512 — OCTOBER STATEMENT — −86.400 — OWES 15.435
  Charge · #261105-75593C — 5 NOV, 10:18 PM · SALIM AL RAWAHI — +6.720 — OWES 101.835
  Charge · #261104-E179BE — 4 NOV, 08:41 PM · MAHA AL FARSI — +8.715 — OWES 95.115
  Adjustment — 31 OCT, 12:05 AM · MONTHER ALSADRANI · BALANCE BROUGHT FORWARD FROM OCTOBER — −86.400 — OWES 86.400
  (as displayed: the opening adjustment shows "−86.400" but leaves "OWES 86.400").

## New credit account drawer (03)
Right drawer x=945, 420 px wide. Title "New credit account". Underline inputs, labels 11px uppercase:
ACCOUNT NAME (placeholder "e.g. Al Noor Trading LLC") · CONTACT PERSON · PHONE · EMAIL · CREDIT LIMIT (﷼) (number, placeholder "No limit";
help "THE POS REFUSES CHARGES PAST THIS. LEAVE BLANK FOR NO LIMIT.") · NOTES. Buttons: **CANCEL** (outlined) | **CREATE ACCOUNT**
(muted until a name is typed).

## Edit account drawer (04) — e.g. Al Mouj Marina Management
Title "Edit account"; same fields prefilled (Al Mouj Marina Management · Sara Thompson · phone +968 9000 0000 (fake) ·
email accounts@example.com (fake) · limit 300 · notes empty) plus a checkbox row **Active** with help
"DISABLED ACCOUNTS CAN'T TAKE NEW CHARGES; THE BALANCE STAYS COLLECTABLE." (ticked). Buttons **CANCEL** | **SAVE** (black).

## Phone (05, 390×844)
☰ top bar; title and sub wrap left, black NEW ACCOUNT button to the right of the title (2 lines). The table keeps all columns and
scrolls sideways (scrollbar visible; Balance owed / Status / Edit off-screen to the right).

---
## Proposed walkthrough topics

### admin.credit.new-account — Open a credit account
Subtitle: Let a company or regular guest pay later. Route `/credit`.
1. Credit accounts list. — "Credit accounts let trusted customers eat now and pay later."
2. Tap “New account”; drawer opens. — "Tap “New account”."
3. Account name, contact person, phone, email filled. — "Type the company name and who to contact."
4. Credit limit 300 typed. — "Set a credit limit — the POS refuses charges above it."
5. Notes "Team lunches, invoiced monthly". — "Add a note, like how and when they settle."
6. Tap “Create account”; row appears with ACTIVE. — "Tap “Create account” — it's ready to use at the POS."

### admin.credit.receive-payment — Record a payment on an account
Subtitle: Bring the balance down when the customer pays. Route `/credit`.
1. Highlight Balance owed column. — "“Balance owed” shows what each account still owes."
2. Tap the Oman LNG row; ledger drawer opens. — "Tap an account to open its history."
3. Highlight Balance owed 66.675 and Credit limit. — "See the balance and the credit limit at the top."
4. Type 66.675 in Amount, note "Cheque #004600". — "Type the amount received and a note like the cheque number."
5. Tap “Receive”; a green Payment line appears, OWES 0.000. — "Tap “Receive” — the payment is added to the ledger."
6. Tap “Close”. — "Tap “Close” to go back to the list."

### admin.credit.read-ledger — Read an account's history
Subtitle: See every charge and payment with who did it. Route `/credit`.
1. Open an account. — "Each account keeps a full ledger."
2. Highlight a Charge line with order number. — "Charges show the order number, time and the staff member."
3. Highlight the Payment line (green). — "Payments show who recorded them and the note."
4. Highlight “OWES” column. — "“Owes” is the running balance after each line."

### admin.credit.edit-account — Change a limit or stop an account
Subtitle: Raise the limit or block new charges. Route `/credit`.
1. Tap “Edit” on Al Mouj Marina Management. — "Tap “Edit” on the account."
2. Change Credit limit to 500. — "Change the credit limit, or clear it for no limit."
3. Untick “Active”. — "Untick “Active” to stop new charges — the balance stays collectable."
4. Tap “Save”. — "Tap “Save” to apply."
