# Setup guide — `/onboarding`

**Purpose** — The Setup guide walks a new owner through getting the restaurant ready in six short steps:
restaurant details, branches, tables and QR codes, a first menu, money settings, and the team. It ends with
a checklist that says what is done and what is left. You can come back to it any time from the sliders icon
at the bottom of the sidebar.

Screens in this folder:
- 01-step1-welcome-en-desktop.jpg — Step 1 of 6 · Welcome
- 02-step1-welcome-en-phone.jpg — same on phone
(The real business email and phone in both screenshots were blanked out with a plain box.)

Steps 2–7 could not be opened: the only way forward from step 1 is **Continue**, which saves the restaurant
details, and the study tool did not allow jumping steps through the browser's stored progress. Steps 2–7
below are taken word for word from the app's own text and code, not from screenshots.

Coordinates: CSS px at 1366 × 860.

## Frame
- No page title bar. A thin progress bar across the top of the main area (x240 → 1366, h3, track
  rgba(10,8,5,0.12), fill brand red animating to (step−1)/6 of the width; 100 % on the finish screen).
- Centred column x523 w560.
- Step caption (11px uppercase grey): "STEP 1 OF 6 · WELCOME". Step names: Welcome, Branches, Tables, Menu,
  Settings, Team.
- Heading Cormorant 32px light; blurb 15px #4A4540.
- Steps slide sideways (24 px + fade) when moving forward/back.
- Progress is remembered in this browser, so the guide reopens on the last step.
- Footer per step: solid primary button (full width or shared), a ghost **Skip for now** on optional steps,
  and a small text **Back** link from step 2 on.

## Step 1 of 6 · Welcome (seen)
- Heading "Welcome, ALMUNDHAR" (first name of the signed-in owner).
- Blurb: "Let's set up your restaurant. First, confirm the name guests will see and add your logo."
- Logo tile 56×56 (radius 4, current Saffron Table crest) + ghost **Upload logo** button (143×48)
  ("Uploading…" then toast "Logo uploaded.").
- Fields (11px uppercase labels, underline inputs h49):
  - RESTAURANT NAME — "Saffron Table UAT"
  - NAME (ARABIC) — "مائدة الزعفران التجريبية" (RTL)
  - BUSINESS EMAIL (placeholder "hello@yourplace.com") | CONTACT NUMBER (placeholder "+968 9xxx xxxx") —
    demo values filled (use "name@example.com" / "+968 0000 0000" in animations)
  - LOCATION — placeholder "Street / area / city — e.g. Al Mouj, Muscat"; demo "Al Mouj, Muscat, Oman"
  - C.R NUMBER (placeholder "1234567") | VAT NUMBER (placeholder "OM1100xxxxxx") — empty
  - Help (11px grey): "Both print on every bill. The C.R identifies your business; the VAT number is what makes a
    tax invoice a valid one — leave it empty if you are not VAT-registered and it simply will not be printed."
- **Continue** — solid black, full width (x523 y769 w560 h48); disabled while the name is empty; saves.

## Step 2 of 6 · Branches (from app text)
- Heading "Branches". Blurb: "Have more than one location? Add them here. Running a single restaurant? Skip
  this step."
- BRANCH NAME input, placeholder "e.g. Mutrah Corniche" + **Add** button (toast "Branch added.").
- Footer: **Continue** · **Skip for now** · **Back**.

## Step 3 of 6 · Tables (from app text)
- Heading "Tables & QR codes". Blurb: "We'll generate a table for each seat in your floor — each gets its own QR
  code for guests to scan."
- HOW MANY TABLES? (number) · NAME PREFIX · SEATS EACH (number) · "Preview: T-1, T-2 …".
- Footer: **Create tables** · **Skip for now** · **Back**.

## Step 4 of 6 · Menu (from app text)
- Heading "Your first menu". Blurb: "Create one category and at least three dishes to get going — you can build
  out the full menu later."
- CATEGORY (placeholder "e.g. Mains") · CATEGORY (ARABIC) · DISHES: rows "Dish 1", "Dish 2", "Dish 3" each with a
  name and a price (placeholder "0.000") · "+ Another dish".
- Footer: **Save & continue** (toast "Added 3 dishes.") · **Skip for now** · **Back**.

## Step 5 of 6 · Settings (from app text)
- Heading "Money matters". Blurb: "Confirm your currency and how tax, service charge and tips appear on the bill."
- CURRENCY · TAX % · SERVICE % (numbers) and a tips checkbox.
- "When guests order from the QR menu" — two choice cards:
  - **Send to the kitchen straight away** — "Guests pay at the end — at the counter or on their phone. Best for
    dine-in restaurants."
  - **Take payment first** — "The order waits until the guest has paid online, then goes to the kitchen
    automatically. Guests who'd rather pay a waiter can call one over."
- MANAGER PASSCODE "4–6 digits", placeholder "e.g. 4417". Help: "Your cashiers need this to cancel an order the
  kitchen has already started. Without it, only you and your branch managers can. Keep it to yourself — every
  use is recorded against the person who entered it." Error: "Use 4 to 6 digits, or leave it empty to set one later."
- Footer: **Save & continue** (toast "Settings saved.") · **Skip for now** · **Back**.

## Step 6 of 6 · Team (from app text)
- Heading "Your team". Blurb: "Invite a branch manager or servers. They'll sign in with the email and password
  you set. You can do this later, too."
- NAME · ROLE (Branch manager / Server / staff) · EMAIL · TEMP PASSWORD (MIN 8) · WHICH OUTLET? (All outlets /
  one branch) with hint "They'll see every outlet's tables, orders and reports. Pick one to keep them to a single
  outlet." or "They'll only ever see this outlet — its tables, its orders, its figures."
- **Add team member** (toast "Team member added."); added people listed with a ✓.
- Footer: **Finish setup** · **Skip & finish** · **Back**.

## Finish screen (from app text)
- Heading "You're ready to open" (all done) or "Almost there".
- Body: "Your restaurant is set up. Print your table QR codes, place them on the floor, and start taking orders."
  or "Here's where your restaurant stands. Anything left can be finished any time — nothing here blocks you from
  opening."
- Checklist with ✓ or a gap per line: "3 dish(es) on the menu" / "No dishes yet — your QR menu will look empty
  to guests"; "8 table(s) with QR codes" / "No tables yet — guests have nothing to scan"; "Manager passcode set" /
  "No manager passcode — only you and your branch managers can cancel a sent order"; "2 team member(s) invited" /
  "No team yet — you can add staff any time from Team".
- Buttons: **Download your table QRs** (goes to Tables & QR) · **Go to the dashboard**.

## Phone (390 × 844)
Same single column, full width with 16 px side margins; heading wraps ("Welcome, / ALMUNDHAR"); email and phone
stay side by side; the progress bar sits under the top bar.

## Proposed walkthrough topics

### admin.onboarding.welcome — Start the setup guide
Subtitle: Confirm your restaurant's name, logo and details. Route `/onboarding`.
1. Tap the sliders icon at the bottom of the sidebar; guide opens at "STEP 1 OF 6". — The Setup guide gets your restaurant ready in six short steps.
2. Tap "Upload logo", pick the logo; tile updates. — Tap “Upload logo” to add your logo.
3. Check "RESTAURANT NAME" and "NAME (ARABIC)". — Check the name guests will see, in English and Arabic.
4. Fill "BUSINESS EMAIL", "CONTACT NUMBER", "LOCATION". — Add your email, phone number and location.
5. Type C.R and VAT numbers; highlight the help line. — Both numbers print on every bill; leave VAT empty if not registered.
6. Tap "Continue"; progress bar grows. — Tap “Continue” to save and go to the next step.

### admin.onboarding.branches-tables — Add branches and tables
Subtitle: Steps 2 and 3 of the setup guide. Route `/onboarding`.
1. "Branches" step. — Add each location here, or skip if you have just one.
2. Type "Mutrah Corniche", tap "Add". — Type the branch name and tap “Add”.
3. Tap "Skip for now" or "Continue". — Tap “Continue” when your branches are in.
4. "Tables & QR codes": 10 tables, prefix "T-", 4 seats. — Enter how many tables, the name prefix and seats each.
5. Preview shows "T-1, T-2 …"; tap "Create tables". — Tap “Create tables”; each one gets its own QR code.

### admin.onboarding.menu — Build your first menu
Subtitle: One category and three dishes to start. Route `/onboarding`.
1. "Your first menu" step. — Start with one category and at least three dishes.
2. Type "Mains" in "CATEGORY" and the Arabic name. — Name your first category.
3. Fill "Dish 1", "Dish 2", "Dish 3" with prices. — Add each dish name and its price.
4. Tap "+ Another dish". — Tap “+ Another dish” to add more.
5. Tap "Save & continue"; toast "Added 3 dishes.". — Tap “Save & continue”; you can add more later in Menu.

### admin.onboarding.settings — Set tax, service and QR payment
Subtitle: How money works on your bills. Route `/onboarding`.
1. "Money matters" step. — Set your currency, tax and service charge.
2. Type 5 in "TAX %" and 0 in "SERVICE %". — Enter the tax and service percentages for your bills.
3. Tap "Take payment first" card. — Choose if QR orders go to the kitchen now or after payment.
4. Type a 4-digit "MANAGER PASSCODE". — Set a manager passcode so cashiers can cancel started orders.
5. Tap "Save & continue". — Tap “Save & continue”.

### admin.onboarding.team-finish — Invite your team and finish
Subtitle: Add staff, then check what's left. Route `/onboarding`.
1. "Your team" step. — Invite managers and servers now, or later from Team.
2. Fill NAME, pick "Server / staff", EMAIL, TEMP PASSWORD. — Enter their name, role, email and a temporary password.
3. Choose "All outlets" in "WHICH OUTLET?". — Pick which outlet they can see.
4. Tap "Add team member"; ✓ row appears. — Tap “Add team member”.
5. Tap "Finish setup"; checklist appears. — Tap “Finish setup” to see what is done.
6. Tap "Download your table QRs". — Tap “Download your table QRs” to print them for your tables.
