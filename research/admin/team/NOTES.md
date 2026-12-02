# Team — research notes (Saffron Table UAT, day mode, 1366 px, EN)

Route `/staff` (sidebar item "TEAM", people icon). Screenshots in this folder are 800 px wide
(the 1366×860 viewport scaled ×0.585 into the pane); dimensions below are real 1366-px CSS pixels.

**Purpose** — The Team page is where the owner adds the people who work in the restaurant,
decides which apps each person can open (POS, Kitchen, Waiter, Special Room), which branch they
belong to, and how they are paid. A second tab sets what branch managers are allowed to see and change.

Shared shell: sidebar 240 px (#fdfbf8), main content from x=280, h1 "Team" at y=40
(Cormorant Garamond 32px/300, #0a0805). Tab pills under the title at y=85, 34 px tall, 2 px radius,
11px Instrument Sans 500 UPPERCASE: active = crimson text rgb(181,38,38) on rgba(139,26,26,.08) with
rgba(139,26,26,.25) border; inactive = #4a4540 text, rgba(10,8,5,.24) border.
Tabs: **TEAM MEMBERS** · **ROLES & PERMISSIONS**.
Primary button top-right: **ADD TEAM MEMBER** (x=1150 y=71, 177×48, black #0a0805 bg, cream #f7f4ef text,
11px uppercase, 2 px radius). Only on the Team members tab.

---
## Tab 1 — Team members  (01-team-members-en-desktop.jpg)
**Purpose:** see everyone on the team at a glance, their role, branch, apps and whether they can sign in.

Table card x=280 y=143, 1046 wide, bg #fdfbf8, 1px rgba(10,8,5,.12) border, 4 px radius.
Header row 38 px, 11px uppercase muted #837a71: NAME · ROLE · BRANCH · MOBILE · APPS · LAST SEEN · STATUS · (actions)
Column x: Name 283 · Role 431 · Branch 605 · Mobile 747 · Apps 867 · Last seen 985 · Status 1085 · actions ~1196–1313.
Rows 56–69 px tall, name 13px regular; other cells 11px uppercase muted.

| Name | Role | Branch | Mobile | Apps | Last seen | Status | Actions |
|---|---|---|---|---|---|---|---|
| Aisha Al Harthi (greyed row) | [BRANCH MANA… ▾] dropdown (dimmed) | MUSCAT WATERFRONT | — | ALL APPS | 2 SEPT, 11:13 PM | DISABLED (crimson tag) | EDIT · ENABLE (green) |
| ALMUNDHAR AL SADRANI | RESTAURANT OWNER (green tag) | ALL BRANCHES | +968 7000 0000 (bold) + "✓ VERIFIED" green | ALL APPS | 2 DEC, 05:06 PM | ACTIVE | EDIT |
| Maha Al Farsi | [EMPLOYEE ▾] | MUSCAT WATERFRONT | — | SPECIAL ROOM (outlined chip) | 2 AUG, 08:49 AM | ACTIVE | EDIT · DISABLE (crimson) |
| Monther Alsadrani | RESTAURANT OWNER | ALL BRANCHES | — | ALL APPS | 9 NOV, 01:41 AM | ACTIVE | — |
| Omar Al Balushi | [EMPLOYEE ▾] | MUSCAT WATERFRONT | — | POS · WAITER (two chips stacked) | 8 AUG, 09:17 PM | ACTIVE | EDIT · DISABLE |
| Salim Al Rawahi | [EMPLOYEE ▾] | MUSCAT WATERFRONT | — | KITCHEN | 2 AUG, 08:49 AM | ACTIVE | EDIT · DISABLE |
(Owner's real mobile replaced with a fake number above.)

- Role dropdown button: 150×34, white bg, 1px rgba(10,8,5,.24) border, 2 px radius, 11px uppercase + chevron.
  Opening it (05-role-menu-en-desktop.jpg) shows a small menu: EMPLOYEE ✓ (crimson, highlighted),
  RESTAURANT OWNER (greyed, not selectable), BRANCH MANAGER. **Choosing an option saves at once** — not touched.
- Status tags: 10px 600 uppercase, 2 px radius, 22 px tall: ACTIVE green rgb(45,106,79) on 14% tint;
  DISABLED crimson rgb(139,26,26) on 8% tint.
- Row buttons: EDIT (muted, 47×30), DISABLE (crimson text), ENABLE (green text). Disable/Enable not clicked.
- Owner rows have no Disable; the signed-in owner's own row shows "—".

### Add team member drawer (02 top, 03 bottom)
Right-side drawer `role=dialog`, x=966, 400 px wide, full height, white, page behind dims to grey.
Scrolls (content height 1584). Title "Add team member" (Cormorant 24px/300) at y=24.
Labels 11px uppercase 500 #0a0805; help text 11px uppercase muted #837a71; inputs = bare 49 px
underline fields 15px; selects = 45 px white with underline + chevron.
1. **NAME** — text input (empty).
2. **EMAIL** — email input.
3. **ROLE** — select: "Branch manager" / "Employee" (default Employee). Switching to Branch manager shows the same fields.
4. **MOBILE** · optional, for WhatsApp sign-in codes — "+" then country code box "968" (96 px, bold) + number box placeholder "9300 0120".
   Help: "OPTIONAL. WITH NO NUMBER, SIGN-IN CODES FOR THIS PERSON GO BY EMAIL ONLY."
5. **PASSWORD (MIN 8 CHARS)** — text input (192 px) + eye icon button ("Hide password") + "Generate" + "Copy" (Copy greyed until filled).
   Help: "SHOWN ON PURPOSE SO YOU SEE EXACTLY WHAT WILL BE SAVED — DON'T ACCEPT THE BROWSER'S SUGGESTION."
6. **PASSCODE (OPTIONAL)** — placeholder "6 or 8 digits" (letter-spaced). Help: "PIN UNLOCK WORKS ONLY ON DEVICES WHERE THIS
   MEMBER HAS SIGNED IN WITH THE FULL PASSWORD BEFORE — A NEW DEVICE ALWAYS ASKS FOR THE PASSWORD."
7. **BRANCH \*** (red asterisk) — select "Muscat Waterfront". Help (sentence case): "They will only see this branch’s tables, orders and reports."
8. **APP ACCESS** — help "WHICH APPS THIS MEMBER CAN OPEN AFTER SIGNING IN." Four full-width 44 px toggle rows, all ticked by default
   (crimson 1px border, 8% crimson fill, 4 px radius, 18 px crimson check square): ✓ POS · ✓ Kitchen · ✓ Waiter · ✓ Special Room.
9. **WAITER SCOPE** (only when Waiter is ticked) — help "WHICH ORDERS THIS WAITER HANDLES IN THE WAITER APP." Select:
   "Tables & curbside (both)" / "Tables only" / "Curbside only".
10. **COMMISSION %** — number, placeholder "0". Help "PERCENTAGE OF THEIR PERSONAL PAID SALES FOR THE WAITER COMMISSION REPORT. LEAVE BLANK FOR NONE."
11. **HOURLY RATE** | **MONTHLY SALARY** — two half-width number inputs, placeholder "0.000".
    Help (sentence case): "Use one: hourly rate feeds labor cost from shifts; a monthly salary creates a Payroll expense on the 28th each month. Clear it to stop."
12. Footer buttons (48 px): **CANCEL** (outlined, 171 px) | **ADD** (filled; muted #837a71 until valid, black when ready).

### Edit member drawer (04-edit-member-drawer-en-desktop.jpg) — e.g. "Edit Maha Al Farsi"
Same drawer, title "Edit <name>". Differences: no EMAIL and no ROLE fields (role is changed from the table dropdown);
NAME prefilled; "NEW PASSWORD (LEAVE BLANK TO KEEP)"; "NEW PASSCODE (LEAVE BLANK TO KEEP)" followed by a green outlined
button "● PASSCODE SIGN-IN ACTIVE" (tapping it likely turns passcode sign-in off — not touched); App access shows only
Special Room ticked (POS / Kitchen / Waiter unticked, plain hairline rows); Waiter scope hidden (Waiter not ticked);
Hourly rate prefilled 2.2. Footer: **CANCEL** | **SAVE**.

## Tab 2 — Roles & permissions  (06 top, 07 bottom)
**Purpose:** choose what branch managers may open in the back office; changes apply instantly with no sign-out.
**Every switch on this tab saves instantly — nothing was clicked.**

- Intro card x=280 y=143, 960×123, #fdfbf8, hairline border, **3 px crimson left border**. Tag "BRANCH MANAGER" (amber
  rgb(181,112,26) on 14% tint). Right: legend dots "● 11 full  ● 0 view only  ● 0 hidden" (green / amber / crimson 8 px dots).
  Text 13px #4a4540: "Choose what your branch managers can open in the back office. Changes apply straight away — the next
  page they open follows the new rule, with no sign-out."
- **QUICK SETUPS** (11px uppercase muted) — three cards 313×103, gap 11: titles Cormorant 20px.
  - "Full manager" + "CURRENT" (selected: crimson text, 8% crimson fill, crimson border) — "Everything a branch manager can do — the default."
  - "Operations, no money" — "Runs the branch but sees no sales, reports, shift takings or refunds."
  - "Inventory only" — "Full inventory — ingredients, recipes, purchases, production — and nothing else to change."
- Permission groups: card 960 wide, rows 76 px; each row = crimson 20 px line icon, title 15px, optional pill tag
  "Shows takings" (crimson outline, 999px radius), 11px muted description, and a pill segmented control on the right
  (bg #f7f4ef, hairline border, 999 px radius; each option has a coloured dot: Hidden = crimson, View only = amber,
  Full access / Shown = green; selected segment green 18% fill + green border).
  - **SALES & MONEY**: Dashboard sales figures [Shows takings] "Today's revenue and order count for their branch." (Hidden | **Shown**) ·
    Reports [Shows takings] "Every branch report — sales, items, stock, staff — with exports." (Hidden | **Shown**) ·
    Shifts & day close [Shows takings] "Shift history, Z-reports and closing the branch's day." (Hidden | View only | **Full access**) ·
    Refunds "Request, approve and reject refunds." (Hidden | View only | **Full access**) ·
    Credit accounts "Create accounts, record payments, change limits." (View only | **Full access**)
  - **OPERATIONS**: Inventory "Everything in Inventory: receive goods, count stock, produce, transfer, edit recipes." (Hidden | View only | **Full access**) ·
    Menu "Add and edit dishes, prices, photos and options." (View only | **Full access**) ·
    Tables, QR & curbside "Add tables, edit the floor plan, manage QR and curbside codes." (View only | **Full access**) ·
    Reservations "Take, confirm, seat and cancel bookings." (Hidden | View only | **Full access**)
  - **PEOPLE & GUESTS**: Team "Add and edit staff at their own branch." (Hidden | **Full access**) ·
    Guest feedback "Reads guest ratings and comments." (Hidden | **Shown**)
- Bottom two cards side by side: **🔒 ALWAYS OWNER-ONLY** "These never open for a branch manager." + outlined icon chips:
  Analytics · Expenses · Team performance · Accounting · Offers · Loyalty · Kitchen zones · Settings.
  **● NEVER AFFECTED** (green) "Taking orders, the floor, collecting payment and their own shift in the POS, waiter and kitchen
  apps always keep working — service never stops because of a setting here."

## Phone (08-team-members-en-phone.jpg, 390×844)
Sidebar replaced by top bar (☰ left, "ORDERA" wordmark centred). Title, the two tab pills, then a full-width-ish black
ADD TEAM MEMBER button on its own line. Table shrinks to 3 columns NAME (name + branch under it) · ROLE (plain tag, no dropdown:
EMPLOYEE crimson tag, BRANCH MANAGER amber, RESTAURANT OWNER green) · STATUS. Mobile, Apps, Last seen and row buttons are hidden.

---
## Proposed walkthrough topics

### admin.team.add-member — Add a team member
Subtitle: Give a new cashier, waiter or cook their own sign-in. Route `/staff`.
1. Team page with the staff table. — "Team lists everyone who works here and what they can open."
2. Finger taps black button top-right; drawer slides in from the right. — "Tap “Add team member”."
3. Name and Email fill in. — "Type their name and email — they sign in with this email."
4. Role select set to Employee; mobile 968 + number typed. — "Pick a role, and add a mobile if they want WhatsApp codes."
5. Tap "Generate"; password appears; tap "Copy". — "Tap “Generate” for a password, then “Copy” to hand it over."
6. Passcode "123456" typed. — "Optionally set a 6 or 8 digit passcode for quick PIN unlock."
7. Branch select, App access: untick POS and Kitchen, Waiter stays ticked, Waiter scope "Tables only". — "Choose their branch and tick only the apps they need."
8. Hourly rate 1.500 typed; finger taps ADD. — "Add an hourly rate or monthly salary, then tap “Add”."

### admin.team.edit-member — Change a member's apps, pay or password
Subtitle: Update someone without re-adding them. Route `/staff`.
1. Table with Omar Al Balushi row highlighted. — "Each row shows a team member's role, apps and status."
2. Tap EDIT on the row; "Edit Omar Al Balushi" drawer opens. — "Tap “Edit” on their row."
3. Tap Generate under "New password (leave blank to keep)". — "Leave password blank to keep it, or tap “Generate” for a new one."
4. Tick Kitchen in App access. — "Tick or untick the apps they may open."
5. Monthly salary filled. — "A monthly salary adds a Payroll expense on the 28th."
6. Tap SAVE; drawer closes, chips update. — "Tap “Save” to apply the changes."

### admin.team.role-and-disable — Change a role or disable someone
Subtitle: Promote to branch manager, or stop a leaver signing in. Route `/staff`.
1. Table view. — "Roles and status are changed straight from the team table."
2. Tap the EMPLOYEE dropdown on a row; menu shows EMPLOYEE ✓ / BRANCH MANAGER. — "Tap the role box on their row."
3. Tap BRANCH MANAGER; box updates. — "Pick “Branch manager” — it saves straight away."
4. Tap DISABLE on Salim's row; status turns DISABLED, row greys. — "Tap “Disable” when someone leaves — they can't sign in."
5. Tap ENABLE on a disabled row. — "Tap “Enable” to let them back in."

### admin.team.manager-permissions — Set what branch managers can see
Subtitle: Hide takings or limit a manager to inventory. Route `/staff` → Roles & permissions.
1. Tap ROLES & PERMISSIONS tab. — "Roles & permissions controls what branch managers can open."
2. Highlight quick setup cards. — "Pick a quick setup: “Full manager”, “Operations, no money” or “Inventory only”."
3. Tap "Operations, no money"; CURRENT moves to it. — "Tap a card to apply it — changes save straight away."
4. In Sales & money, tap "Hidden" on Reports. — "Or fine-tune each line: Hidden, View only or Full access."
5. Legend at top updates (e.g. 10 full · 1 hidden). — "The counter at the top shows how many areas are open."
6. Highlight the Always owner-only card. — "Analytics, Expenses, Accounting and Settings always stay owner-only."
