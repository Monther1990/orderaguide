# How to study an ORDERA admin area (rules for every researcher)

Goal: a complete, in-depth record of one or more ORDERA admin areas, so that animated
"How to use" walkthroughs can be re-created pixel-faithfully WITHOUT seeing the app again,
and so each area and each tab gets a plain description of what it is for.

## Browser rules (strict)
- Use the built-in browser (`mcp__Claude_Browser__*`). The owner is already signed in to
  https://ordera-omcode.com (demo tenant "Saffron Table UAT"). If you ever see a sign-in page,
  STOP and report it; never type credentials.
- Open YOUR OWN tab: `tabs_create`, then `navigate` with that `tabId`, and pass `tabId` on every
  browser call. Never touch other tabs — other researchers are working in them.
- On your tab: `resize_window` width 1366, height 860, colorScheme light.
- NEVER click the language switch ("ع"/"EN"), the Night/Day mode toggle, "Sign out" or "Collapse sidebar":
  those are shared across all tabs and would break the other researchers. The app is in English, day mode.
- LOOK, DON'T CHANGE. Never press Save / Record / Create / Add (as a final submit) / Approve / Pay /
  Delete / Send / Print / Export / Close day / Void / Confirm / toggles that save immediately.
  You MAY open forms, drawers, dropdowns, tabs, date filters and detail views to see them, type
  nothing, then Close / Cancel / Esc. If unsure whether a control saves instantly (checkbox, switch,
  inline field), do NOT touch it — describe it from what you can see.

## What to capture, for every screen, tab, sub-tab, drawer, dialog and dropdown
1. Screenshot (full `computer screenshot`, scale 1). The result gives a file path under
   `.../tool-results/...jpg`; copy it with Bash to
   `C:\Users\Monther\Desktop\Order\research\admin\<area>\NN-<state>-en-desktop.jpg`
   (NN = 01, 02, … in the order you visited).
2. Text: `get_page_text` — copy every label, heading, help text, placeholder, button, tag, column,
   empty-state message EXACTLY (case as displayed; note if CSS makes it uppercase).
3. Layout: run this in `javascript_tool` once per page (define it first), then dump the relevant root
   (e.g. `__dump(document.querySelector('main'),90)` or the dialog element):
   ```js
   window.__dump=(root=document.body,max=400)=>{const out=[];for(const el of root.querySelectorAll('*')){if(out.length>=max)break;const r=el.getBoundingClientRect();if(r.width<2||r.height<2||r.bottom<0||r.top>innerHeight)continue;const cs=getComputedStyle(el);if(cs.visibility==='hidden'||cs.display==='none'||cs.opacity==='0')continue;const own=[...el.childNodes].filter(n=>n.nodeType===3).map(n=>n.textContent.trim()).join(' ').trim();const ctl=/^(BUTTON|INPUT|SELECT|TEXTAREA|IMG|SVG)$/i.test(el.tagName);const box=(cs.borderTopWidth!=='0px'&&cs.borderTopStyle!=='none')||cs.backgroundColor!=='rgba(0, 0, 0, 0)';if(!own&&!ctl&&!box)continue;out.push([el.tagName.toLowerCase(),own.slice(0,40)||(el.placeholder?'ph:'+el.placeholder:'')||(el.getAttribute('aria-label')||''),Math.round(r.x),Math.round(r.y),Math.round(r.width),Math.round(r.height),cs.fontSize,cs.fontFamily.split(',')[0].replace(/"/g,'').slice(0,4),cs.fontWeight,cs.textTransform==='uppercase'?'U':'',cs.color.replace(/rgba?\(|\)| /g,''),cs.backgroundColor==='rgba(0, 0, 0, 0)'?'':cs.backgroundColor.replace(/rgba?\(|\)| /g,''),cs.borderTopWidth!=='0px'&&cs.borderTopStyle!=='none'?cs.borderTopColor.replace(/rgba?\(|\)| /g,''):'',cs.borderRadius==='0px'?'':cs.borderRadius].join('|'))}return out.join('\n')};
   ```
   Summarise it in the notes as positions/sizes (x, y, w, h at 1366 px), font sizes, colours, borders,
   radii — enough to rebuild the screen. Don't paste huge raw dumps; condense.
4. Phone: for the MAIN screen of every area (and any screen that looks very different on phones),
   `resize_window` 390 x 844 on your tab, screenshot → `NN-<state>-en-phone.jpg`, note how the layout
   changes (sidebar becomes ☰ menu, tables become cards, etc.), then back to 1366 x 860.

## Notes file: `research/admin/<area>/NOTES.md` (one per area, written as you go)
For each area:
- **Purpose** — 2–3 plain sentences: what this section is for, who uses it, when. Write for a
  restaurant cashier/manager, no technical words.
- For **each tab / sub-tab**: its own **Purpose** (1–2 sentences), exact wording, layout, every
  field (label, type, placeholder, help text, options in dropdowns), every button, sample data rows
  (Saffron demo data is fine; never real phone numbers/emails — replace with obviously fake ones).
- **Proposed walkthrough topics**: for every tab, at least one topic (more if it has several jobs).
  Each topic: id `admin.<area>.<topic>`, title, one-line subtitle, the route, and **4–8 steps**;
  each step = what the animation shows (where the finger taps, what fills in, what opens) +
  ONE plain English sentence ≤ 90 characters that quotes button names exactly as on screen
  (e.g. Tap “+ New goods receipt”.). The first step of every topic says what the screen is for.

Be exhaustive: open every tab, sub-tab, filter, "more" menu, row action and empty state you can see.
Nothing in your areas may be left out. Report back in ≤ 15 lines: what you covered, file paths,
anything you could not open (and why).
