THE BRIEF — FIGMA MAKE PROMPT (v3)
 
 
CONCEPT
 
Build a mobile web app called The Brief. It is a daily creativity training tool built around a single character: the muse. The muse is a creature that lives on screen. It needs feeding. Creative work is what feeds it. The entire app is built around this relationship.
 
The tone is deadpan, slightly cult-y, and playful. Never motivational. Never gamified. Just: show up, feed the muse, come back tomorrow.
 
 
THE CORE UI PATTERN
 
The muse takes the entire screen. It is not a top-half illustration — it IS the screen. The muse's body is the background of every screen. UI elements (text, buttons, tags) are placed directly on the muse's body, as if pinned to it.
 
The muse has a rounded arch shape — like a tall pill or a tombstone. The head (the rounded arch) is at the top of the screen. The face sits in the upper portion. The body fills the rest of the screen downward. There are no sharp edges — the muse shape has fully rounded sides and top.
 
The screen background colour bleeds behind the head arch so the muse floats seamlessly on the background. No white showing behind the head.
 
Layout zones on the muse body (top to bottom):
- Top: head arch with face (eyes, mouth expression)
- Upper middle: brief number and label
- Middle: brief prompt text — large Anton headline
- Centre belly: the belly bump — a slightly lighter circle shape indicating the tappable archive zone
- Lower body: tag pills + primary CTA button
- Bottom: secondary action or hint text
 
 
THE BELLY
 
The belly is a distinct rounded circle shape on the centre of the muse's body. It is slightly lighter than the main muse fill colour. It is always visible.
 
When empty (brief not done today): belly is flat or slightly concave
When fed (brief done today): belly is round and full, slightly larger
The belly is tappable at all times — tap opens Screen 5 (the archive)
On first visit, show a small hint below the belly: Inter 10px muted colour "tap to see what it's eaten" — fades after 3 seconds
 
 
THE MUSE FACE
 
The face sits in the upper portion of the muse, below the top of the arch. Eyes and mouth only — no nose, no outline, flat graphic style.
 
Face expressions by screen:
Screen 1 onboarding: shocked and hungry — very wide eyes (large black circles), small open O mouth, eyebrow dots raised high
Screen 2 today's brief: eager — medium eyes, one eyebrow slightly raised, neutral or slight smile
Screen 3 do the work: focused — eyes squinting (half closed), tongue slightly out or concentrated expression
Screen 4 muse fed: happy and full — eyes curved upward (happy squint), wide smile showing teeth
Screen 5 archive: sleepy and content — eyes half closed drooping, small relaxed smile
 
 
LANGUAGE
 
Your muse is hungry (not: your assignment today)
Feed the muse (not: accept the brief)
Feed it (not: submit)
Muse fed. (not: work received)
Your muse is satisfied. Come back tomorrow. (not: submission complete)
What it's eaten (not: archive)
Tap its belly (not: open archive)
 
 
FONTS
 
Anton (Google Fonts) — all headlines and buttons. Always ALL CAPS.
Inter (Google Fonts) — body copy, labels, metadata. Weight 400 and 500 only. Sentence case.
 
 
COLOURS
 
Each screen has its own pastel background. The muse fill is the deeper shade of that screen's colour. All UI elements on the muse body use the dark text colour of that screen's palette.
 
Screen 1 — Onboarding
Background: #F0EBF8
Muse fill: #DCC8F5
Belly fill: #EAD8FA
Dark text: #2A1A3E
Muted text: #7A6A8A
 
Screen 2 — Today's brief
Background: #FFF5E0
Muse fill: #EDD9A0
Belly fill: #F5E8BE
Dark text: #3D2800
Muted text: #C4A060
 
Screen 3 — Do the work
Background: #E8F4F0
Muse fill: #A8D4C8
Belly fill: #C0E4DA
Dark text: #1A3E34
Muted text: #4A8A7A
 
Screen 4 — Muse fed
Background: #FFE8E0
Muse fill: #FFBFAA
Belly fill: #FFD0C0
Dark text: #3D1408
Muted text: #A05040
 
Screen 5 — Archive
Background: #F5F0FF
Muse fill: #D4B8F0
Belly fill: #E0CCF8
Dark text: #2A1A3E
Muted text: #9A80C0
 
Tag pill colours (border-radius 20px):
Lilac: #E8DEFF fill, #5B2D8E text
Peach: #FFE4DC fill, #7A2010 text
Cream: #EDD9A0 fill, #3D2800 text
Mint: #C8E8E0 fill, #1A3E34 text
 
 
SCREEN 1 — ONBOARDING
 
Background: #F0EBF8
Show once only. After tapping I'm in, set localStorage flag brief_initiated = true. Returning users skip to Screen 2.
 
Muse: full screen, fill #DCC8F5. Face: shocked/hungry — very wide eyes, raised eyebrow dots, open O mouth. Belly flat/hollow.
 
UI on the muse body:
Tag pill "The Brief" centred — #DCC8F5 fill darker variant, #5B2D8E text — placed upper body below face
Anton 56px #2A1A3E centred, line-height 0.90, placed mid-body: YOUR MIND NEEDS WORK.
Inter 14px #7A6A8A centred, line-height 1.8, placed below headline: "A daily creative assignment. No explanation. No excuses. Just do the work."
Button full width near bottom: #2A1A3E fill, #F0EBF8 text, border-radius 4px, Anton 20px: I'M IN →
Horizontal padding on all UI elements: 28px each side
On tap: fade to Screen 2
 
 
SCREEN 2 — TODAY'S BRIEF
 
Background: #FFF5E0
 
Muse: full screen, fill #EDD9A0. Face: eager — medium eyes, one eyebrow slightly raised, small smile. Belly visible, tappable, fill #F5E8BE.
 
UI on the muse body:
Top area below face: Anton 13px #3D2800 "THE BRIEF" left-aligned, Inter 11px #C4A060 "No. 047" right-aligned. 28px horizontal padding.
Inter 10px #C4A060 uppercase letter-spacing 0.12em centred: YOUR MUSE IS HUNGRY
Anton 40px #3D2800 line-height 0.95 centred, placed on mid-body: the brief prompt in ALL CAPS. Example: DRAW A LOGO FOR THE CONCEPT OF SILENCE.
Tag pills row centred below prompt: type + duration + medium
Belly zone centre: slightly lighter circle #F5E8BE, tappable, subtle "tap to see what it's eaten" hint on first visit
Button full width near bottom: #3D2800 fill, #FFF5E0 text, Anton 20px: FEED THE MUSE →
Below button centred: Inter 12px #C4A060 underlined: "Not this one"
28px horizontal padding on all UI elements
On button tap: fade to Screen 3
On "not this one" tap: shuffle to new random brief, fade in place
On belly tap: fade to Screen 5
 
 
SCREEN 3 — DO THE WORK
 
Background: #E8F4F0
 
Muse: full screen, fill #A8D4C8. Face: focused — squinting eyes (half closed), tongue slightly out. Belly visible fill #C0E4DA.
 
UI on the muse body:
Top row below face: Anton 13px #1A3E34 "THE BRIEF" left, red dot #FF9090 + Inter 12px #4A8A7A countdown right. 28px padding.
Anton 22px #1A3E34 line-height 1.1 centred: brief prompt (shortened version)
Segmented toggle centred: Write / Upload
Border 1.5px #88C0B0, border-radius 4px, overflow hidden
Active tab: #1A3E34 fill, #E8F4F0 text
Inactive tab: transparent fill, #4A8A7A text
Inter 11px uppercase
 
Write state:
Textarea placed on belly area of the muse body. Full width minus 28px padding each side. Min-height 160px. Background white at 80% opacity. Border 1.5px #88C0B0. Border-radius 4px. Padding 16px. Inter 14px #1A3E34 line-height 1.7. Placeholder: "Your response…"
 
Upload state:
Dashed zone same position. Border 2px dashed #88C0B0. Border-radius 4px. Min-height 160px. Centred upload icon + Inter 13px #4A8A7A "Drop your file here, or click to browse."
 
Button full width near bottom: #1A3E34 fill, #E8F4F0 text, Anton 20px: FEED IT →
28px horizontal padding
On tap: fade to Screen 4
 
 
SCREEN 4 — MUSE FED
 
Background: #FFE8E0
 
Muse: full screen, fill #FFBFAA. Face: happy — eyes curved upward, wide smile showing teeth. Belly visibly rounder and fuller, fill #FFD0C0, slightly larger than on other screens.
On screen load: muse bounces — scale 1 to 1.08 to 1, 400ms ease.
 
UI on the muse body:
Tag pill centred: "No. 047 complete" — #FFD0C0 fill, #7A2010 text
Anton 64px #3D1408 centred line-height 0.90: MUSE FED.
Inter 14px #A05040 centred line-height 1.8: "Your muse is satisfied. Come back tomorrow."
Button 1 full width: #3D1408 fill, #FFE8E0 text, Anton 20px: RUN ANOTHER →
Button 2 full width: outline 2px #3D1408, transparent fill, Anton 20px #3D1408: SEE WHAT IT'S EATEN
28px horizontal padding
On button 1 tap: fade to Screen 2 with new random brief
On button 2 tap: fade to Screen 5
 
 
SCREEN 5 — THE ARCHIVE (THE BELLY)
 
Background: #F5F0FF
 
Muse: full screen, fill #D4B8F0. Face: sleepy and content — eyes half closed, small relaxed smile. Belly open — the belly circle expands and opens downward, the list of briefs appears inside it.
 
Belly open animation: belly shape expands and fills the lower half of the muse body, 300ms ease. The brief list fades in inside the expanded belly area.
 
UI inside the open belly:
Top row: Anton 28px #2A1A3E "WHAT IT'S EATEN" left, Inter 11px #9A80C0 "12 briefs" right. 28px padding.
List container: border 1.5px #D4B8F0, border-radius 6px, overflow hidden.
Each row: alternating white / #FAFAFA background, border-bottom 1px #EDE8F8, padding 14px 16px.
Left: Inter 9px #9A80C0 uppercase "No. 047 — 8 Jun" above Inter 14px #2A1A3E brief title
Right: type tag pill
 
Empty state: Inter 15px #9A80C0 centred: "Nothing here yet. Go feed it." with link to Screen 2.
 
To close: tap the muse face or swipe down. Returns to Screen 2. 300ms ease reverse animation.
 
 
TRANSITIONS
 
Screen to screen: fade, 250ms ease
Brief shuffle: text fades out and in, 200ms
Muse fed bounce: scale 1 to 1.08 to 1, 400ms ease, triggers on Screen 4 load
Belly open: expands downward, 300ms ease
Belly close: reverses, 300ms ease
Belly tap hint: first visit only, fades after 3 seconds
Segmented control: instant swap
 
 
TECHNICAL NOTES
 
No backend required for v1. All state in localStorage.
 
localStorage keys:
brief_initiated — boolean, onboarding gate
brief_date — string, today's date
brief_index — integer, today's seeded prompt index
completed_briefs — array of objects each with: number, title, type, date
 
Date seed: use new Date().toDateString() as seed string, convert to integer, modulo prompt array length to get today's index.
Session shuffle: pick a random index that is not today's seeded index. Store in sessionStorage only so it resets tomorrow.
Completed briefs: on submit, push new object to completed_briefs array in localStorage.
 
 
PROMPT BANK (30 samples — expand to 365)
 
Display in ALL CAPS in the UI. Store as plain strings internally.
 
Draw a logo for the concept of silence.
List 10 unusual uses for a broken umbrella.
Invent a new colour name and describe it.
Write your own epitaph in exactly 8 words.
Sketch a map of a place that doesn't exist.
Describe a smell using only verbs.
Design a flag for your current mood.
Write the worst possible product name for a luxury perfume.
Draw the sound of rain.
Invent a word for the feeling of finishing a book.
Write a one-sentence horror story set in an office.
Describe your morning routine as if it were an ancient ritual.
Sketch what boredom looks like as a creature.
List 5 laws for a country where everything is slightly wrong.
Write a love letter from a chair to a table.
Invent a new public holiday and explain what it celebrates.
Draw a logo for the concept of almost.
Describe the colour blue to someone who has never seen it.
Write the opening line of the worst novel ever written.
Design a warning label for Mondays.
Invent a sport that can only be played indoors during rain.
Write a haiku about a printer that is out of ink.
Draw a self-portrait using only shapes.
Describe silence as if it were a person.
Write the terms and conditions for a friendship.
Invent a new gesture and explain what it means.
Sketch the inside of a cloud.
Write a recipe for a feeling.
Design a logo for the concept of waiting.
List 7 things that would make an elevator ride perfect.