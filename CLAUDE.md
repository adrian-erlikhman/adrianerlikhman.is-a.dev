# Project memory — adrianerlikhman.is-a.dev (repo adrian-erlikhman/adrianerlikhman.is-a.dev, formerly adrian-erlikhman.github.io)

## Token budget (24 Nov 2026, his "create a token optimizing skill that uses different models based on the intensity of the task ... make this a preset for everything")
- **Always on, every task:** follow `.claude/skills/token-saver/SKILL.md`. In short: do small things inline; send searches,
  long-output commands and page fetches to **`scout`** (haiku, low effort, loads without this file, so brief it fully);
  specified edits and rebuilds to **`builder`** (sonnet, medium); one independent review or a twice-failed bug to
  **`reviewer`** (opus, high). Any other subagent or workflow `agent()` gets an explicit `model` (default `sonnet`); never
  dispatch a subagent on fable. Escalate one step at a time, effort before model, and stop after a second failure.
- Design choices, wording and anything he has ruled on stay in the main session: a cheap model must not rewrite site copy.
- Read large files in parts (`index.html`, `assets/site.js`, this file), filter long command output, keep replies short.
- `.claude/settings.json` sets `CLAUDE_CODE_SUBAGENT_MODEL=sonnet` (the default for subagents with no pinned model). The
  agents are `.claude/agents/{scout,builder,reviewer}.md`. `.gitignore` tracks only those, the skill and settings.json.
- When compacting, keep: his rulings and picks from this session, files changed, cache-buster values, what is still open.

## Real-touch landing, live (31 Dec 2026, his "okay, you can push this live")
- **Calmer, and this one wins over the notes below (1 Jan 2027, 22:59 PT, his "fuck there is too mcuh going on", then "i like 2, but add the little cliks on the stuff, make em really small"; artifact
  WPXzx41wLiAWSRGTWbfyPo):** at rest the landing is black words, small logos and the page drawings. Nothing moves on load (no mask lifting off, no MIT bars falling, no box pop); MIT's bars still fall on hover. Company lines
  show only on hover, research topics have none, no word is colored, text is 38px at most. The four drawn cursors stay, tiny (.3em), and never go away. Research line: "llm self-recognition, recursive self-improvement, llms in
  finance and more" ("more" opens research; multilingual attribution and ai leaderboards are cut here only). All the click surprises stay. Don't add anything back at rest.
- **The homepage is now a one-screen landing** he picked as version 1 of 20 and refined in artifact XjeNNFzLAa25JSBgrTqH5U. It
  replaces the ink design; the "Ink redesign" notes below are history for layout (wording rules still hold). Last commit with
  the ink page: adfca73. Audience: hackathons and Silicon Valley programs.
- `index.html` (old head + JSON-LD, one inline style, one script) renders hash pages: home, `#projects`, `#research`, `#work`, `#wins`.
  Old section links map in `OLD`. Assets in `assets/home/`: `drawn.js` (pre-baked drawings; **generated** from `art.js` and
  `scenes.js` by `bake.js`, so never edit it by hand), `l/` (logos, covers, fonts Averia Serif Libre, `miyagi.mp4`), `t/` (13 touches,
  `<k>.js` ink and `<k>r.js` footage, loaded when picked). Tracing scripts and source: Library `site-20-versions/`.
- **Logo, link card, Google text (1 Jan 2027):** he picked logo A, a fencing mask on a yellow blob (`tools/brand/logos.js`), and card 3: his photo, name and
  five drawings, MIT, YC, fencing mask, then a laptop with a neural net and the miyagi bonsai (his swaps, 1 Jan: no Star of David on the card, no robot). `node tools/brand/build.js` then `python3
  tools/brand/ico.py` writes every icon, `favicon.svg` and `og.png` (`?v=19`; icons `?v=2027-01-01-mask`). The meta, og and twitter descriptions are one
  sentence set: incoming at MIT, building miyagi and its backers, research, Team USA. Older notes on the page-mark icons, og.png and descriptions are history.
- **Landing is big centered lines (1 Jan 2027 evening, his "13 is what I want", artifact B1Tqs28JkCYBeoM3ZYVj4q):** no label column.
  `.sl p` lines: "Incoming at MIT...", "Building miyagi...", "Previously at...", "Researching..." (topics as plain text, no icons), text 43px at most.
  Logos always show, drawn page buttons stay, a word's small underline shows only on hover or click. One paper plane (`fly()`, `mfly` in `art.js`) crosses
  once on load, loops and lands by the MIT line; "Incoming" flies it again. He finds it "a little overstimulating, but okay": don't add more at
  rest, and nothing that loops. He likes the contact mailbox. The landing-row notes below are history for layout.
- **What the four words do (1 Jan 2027 night, his "previously and researching should be something else ... change the position of the bonsai tree"):**
  "Previously" spins the job logos backwards one by one (`.spn`); "Researching" runs a magnifying glass over the topics and the letters swell under it
  (`#ln`, `lens` art); neither touches the fencers any more. "Building" grows the bonsai, now in a pot, at the left of its own line (left of the photo
  when there is no side room); click again for blossoms, again and it blows away. Each plays once per click.
- **Word colors, effects and the fencer switch (1 Jan 2027 night; replaces the effects in the note above):** he disliked the greyed word colors and the
  Previously and Researching effects. Words are now blue `#2a5fd0`, green `#1f7d48`, berry `#b2386f`, violet `#6a45c4` (Wins keeps the old group colors), each with
  its own small drawing on hover (looped flight, vine, footprints going back, a squiggle under a lens). **Building** (`grove`): clicks grow 1, 3, 5, 8 bonsai in
  the page's empty spots (5 at most on phones), the next click buries the page in them, an épée cuts them all down and one blossoms. **Previously** (`era`): the page goes back to 1998,
  1984, 1925, then home. **Researching** (`attend`): words become tokens with lines between them; the picks are a drawing, not a real model. `#ms` under the
  fencers switches ink, dots, letters, real video and stays on between touches. Page names and the fencing line are the sentences' size on desktop (his ask), 18px on phones.
- **Calmer (1 Jan 2027, 20:37 PT, his "a little bit hard to look at with all the colors"):** only Building (green) and Previously (berry) are colored. Incoming is black
  but still flies the plane; Researching is plain bold text with no effect (he called both of its effects lame: don't add another). Previously goes 1998, 1984, home (1925 is cut).
  He likes Building and Previously as they are.
- **CAC win, Tetris, one line each (1 Jan 2027, 21:07 PT, his "I won CAC ... the airplane is kinda lame ... I like the multilingual one and the price line, the rest needs work ... full
  lines and not the double lines"):** First ID won the 2026 Congressional App Challenge (his word; district CA-37 and the team of four come from the submission). It is on wins, projects (scene `firstid`, art `lcac`, `idc`),
  JSON-LD, llms.txt, résumé and CV. The plane is gone: the MIT logo's seven bars fall into place like Tetris once on load and on hover (`drop()`), and a click raises the Green Building, whose 9 by 17 windows are playable
  Tetris (`gb`, after the 2012 hack; Esc, the cross or a click beside it closes). Topic hovers now: self-recognition's two o's become eyes, leaderboards' letters are bars with a crown that changes hands, recursive
  self-improvement zooms into its own o and finds itself there; multilingual and finance are unchanged. From 1001px up every sentence is one line (`--ls`, the research line at .67 of it, since it is twice as long).
  Don't name an element's state class `in`: `.in` is the contact popup's class. The plane and mirror notes below are history.
- **Wrapped lines back, new recursive hover (1 Jan 2027, 21:32 PT, his "i like everything but the rsi ... i dont like the longer lines actually. i really like the mit shit"):** the one-line
  sentences are gone: every sentence wraps at one big size, research included (43px at most). Recursive self-improvement: the dot of its first i bounces along the words, each bounce higher and bigger, then
  drops back onto its i. Leave the MIT Tetris exactly as it is. The CAC win stays off LinkedIn until he says so. This replaces the `--ls` and zoom parts of the note above.
- **Tetris high score (1 Jan 2027, 21:36 PT, his "add a high score ... set mine as like 21"):** enter and space both drop the piece. The note beside the building says "High score on the site: 42" (no name, his 21:52 ask);
  it is shared by every visitor and starts at **42** (his 21:56 ask). It lives in his Supabase project `personal-site` (ref `llylswrxgutmoecfzmds`): table `tetris_high`, one row, one number, nothing about players.
  The page reads it when the game opens and sends a better score with `submit_tetris` (only ever goes up, 200 at most); the public key is in the page on purpose, never put the secret one there. If Supabase can't be
  reached the note says 42. `.github/workflows/tetris-score.yml` reads it every three days so the free project isn't paused. To reset it: `update tetris_high set score = 42`.
- **Fencers behind their line (1 Jan 2027, 21:50 PT, his pick 1 of artifact RacRawu62p56gmuvBLQE3t; "it does add a little much ... but i really like it"):** the landing ends at "I also [mask] fence épée for
  Team USA". A click on the mask or "I also fence épée" (`.fe`, body class `fo`) brings in the fencers, the arrows and the style switch and plays a touch; another click puts them away. Team USA still links to
  fencingtracker. Older notes about the fencers always showing at the bottom are history.
- **The bonsai is the button (1 Jan 2027, 21:58 PT, his "you should click on the bonsai tree to grow the bonsai tree and the building shit should not have anything"):** "Building" is a plain word; the small
  bonsai before miyagi (`.bsb`) grows the trees, same steps; the word miyagi links to miyagi.study. When the forest is cut, a white page (`#gs`) is left with one bonsai and "go to miyagi.study and learn something"
  (his words); a click or Esc closes it. "Previously" is the only colored word, now violet `#6a45c4` (his "make it another color for sure"; the violet is our pick). Notes above about green and berry are history.
- **Company links don't pop (1 Jan 2027, 22:01 PT, his "every time you hover over the shit it pops out ... underline it so it isn't just a lame underline"):** names and logos on the landing stay still on hover. Each
  name sits on a grey pen stroke (`.ul`, three shapes, swelling and thinning), and the cursor draws over it in that company's own color. Research topics have no underline.
- **Underline 7, tiny cursors, clock (1 Jan 2027, 22:16 PT, his picks from artifact MQUQLgeyiwGXgoow2p41Lm):** every company and now every research topic has a plain thin grey line, drawn by script to its real width (`.uln`). Under the
  cursor a company's line becomes its own (vine, arrow, Zs, ruler, loops, mountains into waves, chain, épée) in its color; the topics keep their letter animations over a line that stays still. The four things that do something (MIT, bonsai,
  Previously, the mask) carry a drawn cursor (`.cu`) overlapping the bottom right corner, about half the text height, and it **never goes away**, not even after a click (22:49 PT, his pick 1, medium, of artifact MPtp6J1XKcsKR2iTBXV8MR, "just don't make it go away"). Previously is green `#1f7d48` and its footsteps are now a small clock whose hands run backwards. The clock stands alone, with no lines or ticks beside it (22:38 PT, his "just do a clock"). The pen-stroke note above is history.
- **Plane under MIT, topic hovers (1 Jan 2027, 20:44 PT, his "don't bold the incoming or the researching, and have the little airplane go under MIT"):**
  "Incoming" and "Researching" are regular weight. The plane flies in once, loops in the left margin and parks under the MIT logo (`.mb`; hover or click flies it again).
  Each research topic plays one small thing on hover, once, in its own letters (`.tl`): self-recognition looks in a mirror, multilingual cycles through study languages,
  leaderboards swaps its two words, recursive self-improvement straightens itself in passes, finance rides a green price line. Topics stay regular weight; on phones a tap just opens research.
- **Landing rows (1 Jan 2027, his "hard to split between sections"):** a wobbly grey hand-drawn line between rows, only the colored first word bold, names
  regular weight; on phones the word sits centered over its line. The hover drawings must stay clear of the lines and the text.
- **Landing rows, no lines; wins is shelf + list (1 Jan 2027, his "lets do 2 ... clear how to space it" and "rework the wins section, it is too hard to scroll
  through"):** the grey lines between rows are gone; each colored word keeps its small drawing under it at all times, and the gap between rows is about
  twice the gap between lines inside one. Full-length animated lines and tinted rows were tried and called "way too much". Wins is only the list (`H`):
  one line per win, the event's own logo first, redrawn in ink (`l*` keys in `art.js`, his "make all of the logos artsy and cutesy"); the
  USA Fencing wins keep drawings (mask, medal, podium, Region 4 map, cup, pages), no shields (his "i dont even need the top shit ... do the logos of like the trojac hack"), the group name in its
  color on the left. No shelf, no project drawings there. The "Landing rows" note above is history for the lines.
- **No Fencing row on the landing (1 Jan 2027, his "less stuff to read when you land and space it out a little more"):** four rows, and "I also fence épée for
  Team USA" sits between the two arrows over the fencers (`.th .fl`), no new words elsewhere by the fencers.
- **Centered, fencers at the bottom (1 Jan 2027, his "i want in on the btotom and i want evyetrhign to bve centered"):** the
  side-by-side landing (fencers right) is gone. Photo, name, word rows and doors share one midline and the fencers run along the bottom
  between the arrows, sized from the window height so it all fits one screen on a laptop. Don't put the fencers beside the text again.
- **Bigger, and one touch cut (1 Jan 2027, his "isnt it a lttle small? maybe eveyrhtign should be bigger", "cut this clip"):** the home text,
  photo, drawings and fencers scale with the window (20-26px text), a short window scrolls a little to the fencers on purpose, and the inner
  pages are zoomed 1.14 on desktop. Touch `r` is gone (13 left). Don't shrink the text again to make it fit one screen.
- **Wins, fencing group:** superseded for the list above; was: every USA Fencing award carries the shield (his "all or none", 1 Jan 2027); MIT carries the MIT mark.
- **Firstness is off** the site, résumé, CV and llms.txt (1 Jan 2027, his "cut firstness from da site and resume"). Don't re-add it.
- **AIML-LI's 200K:** he wants the number on the résumé. His own notes call it the target of the LAUSD elective, so it reads "designed to
  reach 200,000 students at 250+ schools", never "reached" or "taught". It is an Experience entry on the one-pager, which is now more technical.
- **Rules from his notes:** white; artsy, cute, tuff, never basic; drawn in ink with soft colour; no blue pen font; no underlines under
  the first words (the small drawing shows on hover or tap); no captions by the fencers and no tree near them; no bordered cards, no "·";
  "computer science" spelled out; research topics lowercase; "1517 Fund"; never "tutor", Lemma or "with Michael Tarekegn" here; project
  clicks go to the live site; No. 17 is his **Cadet** peak. Research order (1 Jan 2027, his "put these two lower"): who, split, judge, nums, glass, lead; landing links use the paper's key.
- **Glasshouse:** its PDF is an anonymous review copy, so no cover, PDF or link until the paper is out. Attacks were scripted; no model was run.
- No opponents' names anywhere: jackets are painted out in the footage frames.
- **Résumé is one page** (`build.py` checks 1), the CV four, academic order. GPA 5.5 weighted. PDF links carry `?v=2027-01-01-tech`.

## Ink redesign, live (14 Dec 2026; his "push this to main so i can see what it looks like")
- **The homepage is now the "ink" design** iterated in the private artifact claude.ai/artifact/CP6DMErLUWZMLnXJjQcgkw
  (v1-v10, 10-14 Dec). He is a startup founder now: co-founder & CEO of miyagi (miyagi.study) with Michael Tarekegn
  (CTO), backed by YC Fellows (1 Dec 2026), Z Fellows and a 1517 Fund grant. `index.html` is self-contained: the old head
  (meta, og, JSON-LD) + one inline `<style>` + inline scripts. Its assets live in `assets/ink/` (flat; paper and résumé
  pages as `assets/ink/pages/<key>-<n>.webp`, rendered with pypdfium2 from the PDFs). `assets/notebook.css` and
  `site.js` are no longer loaded; the notebook homepage is in git history (last commit with it: 45360a5). PR #338 (a dark
  redesign he rejected) is superseded. Notes below about the notebook homepage's layout are history.
- **Rules from his notes:** Latin Modern everywhere; the pen font (Shantell Sans, `#2457c5`) only for annotations; no
  italics; no orange/red accents; logos in colour by default; the left column is only the section links; tagline "ML
  researcher, builder (YC Fellow), and Team USA fencer." (no CEO line, no LA at the top); the épée hero sits above his
  name (stippled canvas, FIE proportions, pistol grip shaped after his reference photos: straight arm, a spur hooking
  back on top, a flat handle with a flared foot below; drag turns it end over end about its middle). Never Lemma, no talks
  section, no Ledger/Safe Routes/eDNAtlas in Projects, no numbers in Projects. Contact is a postcard; only "write me a
  postcard!" is in the pen. Real Z Fellows, 1517 and AACL logos are still wanted (this cloud network blocks their sites).
- **CV led by miyagi (25 Dec 2026, his "update it on my site to be hella tuff", for Hack-Nation):** the CV now opens Education,
  Ventures (miyagi, new section), Honors & Awards, then Research Interests, Publications and the rest; still 4 pages. miyagi says
  "$100K+ raised" and drops "AI tutor" (he hates that phrase) in both PDFs. Reader `?v=2026-12-25-papers`.
  Later that day: three AAAI-27 workshop papers and two hackathon placings added; the NCSS panel is off (he cancelled for the YC interview).
- **Résumé/CV 14 Dec:** miyagi leads Ventures (résumé) and Experience (CV); the Lunar New Year paper (S35206, BigData's
  Economic and Business Forecasting workshop) is listed with status only, since its author list isn't known; CV Honors lead
  with YC Fellows and 1517. The reader's PDF links and page images carry `?v=2026-12-14`.
- **His fixes after go-live (14 Dec):** every external link opens in a new tab (`target="_blank" rel="noopener"`); company
  logos sit on the page with no white plate; About photos keep their own orientation (portrait, landscape, portrait);
  the real 1517 logo is `assets/ink/1517.webp` (from his upload), Z Fellows is text until he sends the real file (the drawn
  stand-in was "bad"); the Projects window shows a screenshot per tab that opens the live site in a new tab (live iframes were
  tried and every site refused to be framed) with Live site / Watch the film (YouTube) / Devpost links per project; no dunderscore line; Fencing has no
  boxes or cards (open type, plain results list, plain bout thumbnails); no footer. The Lunar New Year paper is sole author.
- **Projects previews (14 Dec, his "instead of a screenshot ... a really strong interactive preview"):** each tab of the
  Projects window plays its own preview, auto-advancing by `data-dur` until touched: miyagi the six-step landing walkthrough
  (`img/cases/miyagi-walk/`), Hivemind its film clip (`assets/ink/hivemind-clip.mp4`, YouTube link for sound), Monte the
  tap-to-pay demo (`assets/ink/monte-tap.{css,js}`, ported from the old site.js MONTE TAP, recoloured to pen blue/grey),
  SafeJew the incident map with a slow zoom and a live-map link, AIML-LI the Unit 1 scholarship lab (pooled data from
  git ae30c60). The address bar still opens each live site.
- **Projects is a cover flow since 16 Dec** (his "none of these ... i dont like the videos, i want you to take screenshots";
  of five takes in artifact AJBm8uFE3gSnTNuo6N7ks3 he picked E, "refine the actual content and let user visit easily").
  Five real screenshots in browser windows (`#cf`, `.cd`): miyagi `02-steps.webp`, Hivemind `hivemind-shot.webp` (the film
  still cropped), Monte, SafeJew, AIML-LI. The middle card links to the live site (hover shows "Visit <host>", a pen note
  "click to visit!"); a side card comes to the middle; arrows, logo buttons (`.cfd`), swipe and arrow keys move it. Under it
  (`#cfi`): name, role, award, what it is, his part, a black "Visit <host>" button and film/Devpost links. The old window
  with tabbed live previews (walkthrough, clip, Monte tap demo, AIML-LI lab) is gone from the page; monte-tap.{css,js} and
  the clips stay in assets/ink unused (git has it: the commit before this change).
- **miyagi: stealth on LinkedIn only (21 Dec 2026).** He first asked to take miyagi stealth everywhere (PR 353), then the same evening: "my site can have all the myiagi stuff, but my linked in cant". PR 353 was reverted: the site, résumé, CV and llms.txt carry miyagi again. LinkedIn stays stealth ("Stealth Startup", backers named).
- **miyagi demo with bon (21 Dec 2026, his "use a couple of the miyagi features (like diagram and talking to bon), make sure bon isnt in a weird place ... push"):** `#built .my` is now one column: the round-12 mock demo (artifact 8uPrzkyoJUgu33ZUWSwUAT; `.nar` narrator + `.mz` 1000x600 stage scaled to width, ids `mz*`) over the miyagi info. bon is miyagi's mascot (cream seed, from adrian-erlikhman/miyagi). Flow: type the loop, Check, loss stuck at 0.49, not yet; the user asks bon "why is my loss stuck?" (ask box `.ak`), bon answers; Diagram (`.dgm`) draws the 1-4-4-1 net with W2 = 0 and layer 2 as four copies; bon circles W2; the user types random.randn; the diagram turns into four different neurons; loss falls to 0.0009; done screen. The notch is `.mznc` (not `.nt`: that is the pen-note class). The old round-7 demo CSS is deleted.
- **Fencing is one paragraph (22 Dec, his "i dont like the fencing shit orientation ... a short paragraph"):** fenced since nine, 20+ hours a week, a big part of his life, "mental chess that keeps changing", then Team USA (6th Cadet Pan-Ams), No. 49 U.S. juniors, most likely MIT next fall. The clip, rankings grid, results, medal photo, bouts and coaching line are gone from the page (git has them).
- **Intro refined (26 Dec, his pick B of artifact HtYKFscjBhAkGw9UNmmaTF, "cut this section ... more about me and less colons"):** a `.now` line under the tagline ("Building miyagi, backed by Y Combinator, Z Fellows and 1517", with logos); three plain paragraphs (MIT + fencing since nine; miyagi without the word "tutor"; research, hackathons, internships, then backpack/surf/piano/"semi-professional napper"); the three logo rows (Backed by / Worked at / Research & talks) are gone. He is going section by section; Work is next.
- **Work is an open grid (26 Dec, his pick C of artifact HtYKFscjBhAkGw9UNmmaTF):** `#work .wcg`, two columns (one on phones), each `a.wc` a logo, the bold name, "role · date" and one line; no borders. miyagi is not in Work (it is in the `.now` line and leads Projects). Firstness and Kiddom ended in 2026 (his word): dates "2026" and past tense on site, résumé, CV and llms.txt; reader `?v=2026-12-26-work`. The `.now` line now links Y Combinator, Z Fellows and 1517 (ycombinator.com, zfellows.com, 1517fund.com). Next section: Projects.
- **Projects refined (26 Dec, his notes on the current layout):** the miyagi demo is now miyagi.study's own newest "see it work" film (new bon: the clay pot with the bonsai on its head), a copy of adrian-erlikhman/miyagi's index.html at `assets/ink/miyagi-demo/` (with its fonts, walls and logos, noindex) that hides everything but `#film` and fills the frame; shown in an iframe (`#built .myd`, 16:10, 4:5 when the frame is 760px or narrower, like the original). To update it, recopy that file and its embed `<style id="emb">`. The old round-12 `.mz` demo markup is gone (its script skips itself). Under it: name + role, two lines (no "tutor", no backers row: the intro has them), Try miyagi. SafeJew and Safe Routes have fuller lines; AIML-LI and Helping us unchanged. Hackathon rows now stack on phones (they overflowed). Ledger's hover preview was a missing file, now `assets/ink/ledger-dashboard.webp`.
- **AIML-LI Chromebook is a kid training a neural network (28 Dec, his pick B of artifact UHguXGpjhnkuDVbej8nwAi):** the screen is "Your first neural network": a Keras-style cell (Dense 5 tanh, Dense 1 sigmoid, fit epochs=120), a cursor clicks Run, a training log streams loss/acc, and a canvas shows the boundary forming around blue points. It trains a real 2-5-1 tanh net in JS (seed 3, 80 circle points, lr .1, 100% by epoch ~100). Pen note "loss going down = it's learning. no magic, just math." The scholarship screen is gone.
- **31 Dec (applying to more schools):** the résumé one-pager lists only the Glasshouse AAAI paper (IntelliSym2027, extended abstract, with M. Tarekegn and P. Juang); the "Three more papers accepted at AAAI 2027 workshops" line is gone. The CV keeps all three ("CV looks fine"). Reader `?v=2027-01-01-gpa`. The miyagi demo iframe has `pointer-events:none` so the page scrolls over it (it is a film; its pause button is unreachable).
- **Fencing filled back in (22 Dec, his "hella bland ... of the content we have, choose the best things to add"):** under the paragraph (now ending "Next fall I'll most likely be fencing for MIT."): the six-second touch clip with its caption, the four numbers (6th Pan-Ams, No. 49 Junior, No. 78 Senior, A26), and the three bouts, now linked to `/video/bout-*.mp4` (they were dead `#` links). Results list, medal photo and coaching line stay off.
- **AIML-LI is a Chromebook (22 Dec, his pick A of round 13, artifact FqYGwhRT5hQDaJRcu7tbR4, "that shit is tuff"):** `.cbk#cbk`, a 400x250 stage scaled to the card: a Chromebook running the scholarship notebook; a cursor clicks Run on `scholarships = "1 in 2"` (96.3% / 95.8%, 12 winner dots), then retypes "1 in 20" (98.1% / 66.9%) with a pen note "accuracy went UP. it missed a third of the winners." (pooled numbers, git ae30c60 aiml-minilab.json). "Helping us" with all nine partners stays. The summit seat map below is gone.
- **miyagi trimmed (22 Dec, his "i dont want it to be tabs, one video and not that much writing"):** the narrator line and its step dashes over the demo are hidden (`.nar[hidden]`), so it plays as one piece; under it: name + "Co-founder & CEO", one line, backers and Try on one row.
- **AIML-LI is the summit room (21 Dec, #354):** For LA's AIML-LI card (`.smt`) fills an auditorium seat by seat to 500+ with keynote logos on stage, and under the card "Helping us" shows all nine committed partners at once (`assets/ink/sp/`). He asked that everyone helping is visible.
- **Finance paper swapped (20 Dec, his "you added the wrong paper ... i want the llms for finance paper"):** the Lunar New Year paper is off the site, résumé and CV; in its place is "Reading Between the Numbers: Counterfactual Probes of How LLMs Read Earnings Releases" (S42206, 3rd IEEE Workshop on LLMs for Finance at BigData 2026, sole author), reader key `rbn`, PDF `papers/reading-between-the-numbers-llmfin2026.pdf`. **That PDF is the 2 Oct submitted version** (from his 16 Nov email to Philo): the camera-ready (S42206_camera_ready_v2 / PDF eXpress 2026457825) sits behind his PDF eXpress login; swap it in, re-render `rbn-*` pages and bump the reader `?v=` (now `2026-12-20-cv`) once he sends it.
- **Résumé format pass (20 Dec, his "we need the consistent format ... make the formatting normal"):** every entry in the one-pager is now a bold name with the date on the right and an italic title | detail line under it; papers are a bold title, then the italic status | credit line with the month on its right ("with M. Tarekegn and P. Juang" so it fits); Education has MIT (Fall 2027) and LACES (Class of 2027) with plain bullets, no "|" chains; Leadership is three entries (fencing, JSU 2024 -- Present, STEMsters 2022 -- Present); Skills is four labelled lines (Programming, Machine learning, Methods, Languages). **GPA is 5.5 weighted (since 31 Dec; was 5.4), 4.0 unweighted** (résumé, CV, llms.txt). Reader `?v=2026-12-20-cv`.
- **Projects and Contact redone (20 Dec, mock rounds 2-7 in artifact 8uPrzkyoJUgu33ZUWSwUAT; his "push all this for now"):** the cover flow and the postcard are gone. Projects (`#built`) has three groups. **miyagi** is an HTML-animated demo built for the site (`.md`: an editor where the training loop gets typed, the loss sticks at 0.49, miyagi says "Not yet" and gives a hint, the user fixes W2 and the loss falls from 0.82 to 0.0009), with the info and the Try button beside it. He rejected the screen recording and the chaptered video. **For LA** (`.la2`) has SafeJew (a map crop with pulsing pins), AIML-LI (a custom scholarship-lab card cycling the real pooled numbers from git ae30c60 `assets/aiml-minilab.json`; he still calls it lame, so it is next to redo) and Safe Routes (a crop with a walker dot, new logo `saferoutes-mark.svg`). **Hackathon wins** (`.ix`, which he called "GREAT") is a list with hairlines between rows: event logo, result, project, one line, a hover preview (`#pv`), and a click to the live site. Ledger and eDNAtlas are back on the site in it; SafeJew's "Safe Routes" ban is lifted (his "i dont mind saferoutes"). No bordered cards ("bubble boxes" read as AI-made). **Contact** is "Say hi at <email>." (click to copy), "Talk soon," then the pen signature "Adrian", then LinkedIn, GitHub, Résumé and CV. He called "Looking forward to talking with you" lame. Mono font `fonts/lmmono10-regular.woff2` is used for the demo's code only.
- **White page, no reflections (17 Dec, his "beige is AI slop color"; the reflections "look too weird"):** `--bg` is `#fff`, the warm greys (body, mute, faint, rule, postcard paper and lines, shadows) are neutral greys, theme-color is white, and the cover-flow cards have no mirrored reflection (`.rf` gone; `.cf` 390px, 250px on phones). Don't bring back cream or beige.
- **MIT (16 Dec 2026, his "I GOT IN TO MIT. WE NEED TO UPDATE THE SITEEEEEEE"):** admitted Early Action, Class of 2031
  (his own wording in Gmail: starts this fall, intends CS, economics and data science); MIT's fencing coach welcomed him to
  the team. About's first line names MIT with the logo inline (`assets/ink/mit.svg`, `.mit`), Fencing says "Next fall I'll
  be fencing for MIT", and the meta/og/twitter descriptions, JSON-LD and llms.txt carry it. The tagline is unchanged.
  **Hedged on 16 Dec** (his ask, since other colleges still read the site): About says "next fall I'm most likely
  headed to [MIT logo] as part of the Class of 2031, where I'll (probably) study ...", Fencing "Next fall I'll most likely be
  fencing for MIT", meta "admitted to MIT for the fall". Résumé and CV lead Education with "Massachusetts Institute of
  Technology (MIT), Admitted, Class of 2031 (Early Action)" and say "recruited to fence for MIT" (was "in active
  recruitment"); to keep the CV at 4 pages, CS 121 is "Python for Data Science and ML" and "Git" left the Code line.
  Reader page images and PDF links carry `?v=2026-12-16-mit`.
- Built here with TeX Live (`apt-get install texlive-xetex lmodern`): run xelatex twice with SOURCE_DATE_EPOCH, then
  `build.check()`. Never redirect its stdout to `<job>.out`: that is hyperref's bookmarks file and gets typeset.

## SanD Hacks Grand Prize and WLLFM (15 Nov 2026, his "WE WON SAND HACKS GRAND PRIZE ... i also got into wllfm. add this to webstie resume, linked")
- **miyagi** (lowercase, as its brand writes it): **Grand Prize, SanD Hacks 2026** (UC San Diego, 14-15 Nov), with Michael
  Tarekegn; his word, announced in person, no Devpost winner badge seen yet. Turns any coding tutorial into an auto-graded lab
  that pauses at every step until your code works. Live `miyagi.study` (his repo adrian-erlikhman/miyagi), Devpost
  `devpost.com/software/miyagi-x5cw4g`, demo `youtu.be/TXrGOwRW3OM`, code `github.com/michae6345-crypto/miyagi`, **not linked since 27 Nov**: Michael is making that repo private before
  beta and asked for no app or website links into it, so the Code links came off the museum figure, its placard and
  llms.txt. Don't re-add them. miyagi.study's releases stay on the public adrian-erlikhman/miyagi.
  Split per that repo's README Team section: Adrian the Electron overlay (`app/`) and the brand (and miyagi.study); Michael the
  engine and the VS Code companion. At judging Adrian did the pitch's intro and outro, Michael the demo. Tracks entered: Bright
  Data, Gemini, Tiger Data, GoDaddy; **never** the SpaceX track (no Grok in it).
  On the site: a museum work third, after SafeJew (`#case-miyagi`, Claude's placement: the biggest hackathon prize; move it if
  he asks), in a **red-lacquer frame with rosettes and laurel** (`img/frames/f-miyagi.svg`, `make_frames2.py` "lacquer"; the
  other eight files came out byte-identical). Wall picture `img/cases/miyagi-home.webp` (its og card, the bonsai, padded to
  16:10). **The closer look plays a walkthrough, not a picture** (15 Nov, his "i want an actual walkthrough when you
  open the painting, not just a screenshot"): the six frames of the miyagi.study landing page's own story (`img/cases/miyagi-walk/
  1-ask … 6-learns.webp`, 1200x800, a real neural-net lesson), each with "Step n of 6", its title and one line (his landing copy
  in sentence case), in a small dark player in the frame: story bars that fill as it plays (about 6 s a step, looping), pause,
  the live link (miyagi.study) on top; a bar or the picture jumps; arrow keys step it when focus is inside; paused under
  reduced motion. Markup is a `<template class="walk">` in `#case-miyagi`; site.js MUSEUM `walk()`; CSS `.wt-*`, and
  `.mx-w.wk` sizes the frame to the screen and pins it while the placard scrolls (desktop). Any other work can get one the
  same way. `miyagi-box.webp` is no longer used.
  The sign says "nine works". An Honors row after Citadel, JSON-LD `award`, llms.txt; one-pager: first line of Competitions;
  CV: Honors line, and a Selected Projects entry after SafeJew (one bullet, link on the role line, to keep the CV at 4 pages).
- **WLLFM: accepted 13 Nov** (S22216, "Who Wrote This? LLM Judges Encode Authorship Without a Detectable Sense of Self",
  Adrian Erlikhman, Michael Tarekegn, Philo Juang, in that order; Fourth Workshop on Large Language and Foundation Models at
  IEEE BigData 2026, Phoenix, 14-17 Dec; archival, IEEE Xplore). It is the follow-up to Whose Line, built from CompLLM's
  open-weight panel; private repo `adrian-erlikhman/complm`, branch `wllfm` (4b0f2f3 = the submitted version). Research card
  `#rs-t6`, third (after Curated to Win; accepted papers first). Numbers from `paper_wllfm/numbers.tex`: 960 texts, probe AUCs
  0.90-0.98, 0.77-0.89 on 32-word texts, Claude 53.1% as an outside reader. **No PDF or code link yet**: the camera-ready is due
  26 Nov and the code is promised "with the paper". The cover (`img/papers/r06-wllfm.webp`) is page 1 of the branch's
  Tectonic `main.pdf`, whose abstract predates the final wording (invisible at 104px); re-render it from the camera-ready, host
  the PDF, and make the cover and title links (the card's `[EDIT]` comment). Presentation format (oral, poster, online) is not
  assigned, so, as with ARRSI before, **no Presentations line on the CV yet**; add it once he confirms.
- Dated lines fixed the same day: the About now says "In November I presented that research ..." (the ARRSI talk ran 10 Nov
  as his recorded video, played by the organizer); the Nov. 10 Coming-up line is gone; BigData reads "Dec. 14-17" with both
  papers; the CV's ARRSI talk lost "(scheduled)". "Four of my papers are about evaluating language models".
- **Résumé clean-up (15 Nov, later; his "too messy and not clean ... cut out the links ... no weird bolding in the
  description"):** the one-pager's body has **no links** (only the header's email, site, LinkedIn and GitHub) and **no
  bold inside a bullet**. Every entry is a bold name, an italic "title | detail" line and verb-first bullets; papers put
  status | credit on the italic line (every multi-author paper names its co-authors) and run in the site's order
  (LangLLM, Curated to Win, WLLFM, portfolio, Whose Line, Legatum); Competitions are "Result, Event: Project, what it
  is." in order of result. Ledger is "compliance tracking for corner stores" there (the fixed role wording is no longer
  quoted on the one-pager; the CV keeps it). The CV still has its links and bold citations: ask before changing it to match.
- Résumé cache-buster is now `?v=2026-11-15-clean` (7 links). Both PDFs built with XeLaTeX (checked first: HEAD's cv.tex
  reproduced the live cv.pdf text exactly), `build.check()` passed (2 and 4 pages).

## AIML-LI's domain (expired 9 Nov, renewed 20 Nov 2026)
- aiml-initiative.org lapsed on 9 Nov and was parked; from 18 to 20 Nov the AIML-LI site ran at aimlinitiative.github.io and
  this site linked there (#331). It was renewed on 20 Nov on the `aimlinitiative` Namecheap account, and every link is back on
  aiml-initiative.org (the museum figure `#case-aimlli`, llms.txt, site.js BIG VIEW `D`). It renews each 9 Nov.

## ARRSI talk materials (5 Nov 2026, his "submit it and also updat my site")
- Curated to Win's slides (12 pages) and A0 poster went into the AACL-IJCNLP presentation form on 5 Nov (Underline code
  **W7_7**, submission 6aece44ce842ed4ed804e0bf, confirmation email the same day; he told Claude to sign the release for him).
  The same PDFs are on the site as `papers/curated-to-win-arrsi2026-slides.pdf` and `-poster.pdf`, linked `?v=2026-11-05` from
  R.02's links ("Paper · Slides · Poster · Code and data", with `data-title` for the paper reader), llms.txt and the sitemap.
  Sources are the Slides and Design artifacts from that session. They are plain white Arial on purpose (he called the first,
  navy and IBM Plex, "horribly chatted"), so the site's Latin Modern rules don't apply to them.
- The status line now says "(virtual)". **The talk video is not done:** he records it, and the form uses the latest submission
  only, so a video resubmission must carry the poster and slides too. Add a "Talk" link only once a video exists. The old rule
  below ("don't add a talk or poster line until the format is settled") is settled for slides and poster; the Anthology
  rule still stands.

## Status pass (1 Nov 2026, Adrian's "Yes, fix them" after a college-app audit)
- **Portfolio paper: Published** (OJSS, 29 Oct 2026, Oct 2026 Vol. 12 No. 7, pp. 510-529; journal page
  `oxfordjss.org/oct-2026-vol-12-issue-7/does-portfolio-optimization-beat-splitting-evenly`; DOI 10.65161/recqxelaA8evrueNC
  was still registering on 1 Nov, so it is not linked yet). The site's PDF is the journal's published copy (20 pp, Title/Author
  metadata added), `?v=2026-10-29` in the answer, `D`, ⌘K and `PAPERS`; R.04's answer has an "In the journal" tile
  (`.pa-gh` holding the OJSS O). Long résumé: "Published, Oxford Journal of Student Scholarship, Oct 2026", title without the
  old "Markowitz vs. the 1/N Portfolio" subtitle (the published title has none), credit "Co-first author, with Ryan Erlikhman".
  **The one-pager carries it since 1 Nov** (his yes), after Legatum, one bullet (74% of 250 simulations, Sharpe 0.70 vs 0.51).
- **Legatum: In revision** (JHSS's second decision, 20 Oct, was again revise and resubmit). Site, llms.txt, JSON-LD (dropped
  from `award`) and both résumés. Its logo is off the "Interned, published and selected at" strip. Say "Accepted with
  revisions" or "published" again only once JHSS says so.
- Both résumés: LangLLM's real title, "dunderscore", Whose Line credited "Co-first author, with M. Tarekegn, P. Juang" (long)
  and "with Michael Tarekegn and Philo Juang" (short); no "advised by" there any more (AIML-LI's advisor line stays). Long's
  Talks lists ARRSI as Virtual (registered virtual, 21 Oct; pre-recorded talk). Long's Legatum title uses `\papertwo`
  (two underlined lines: `\underline` is an hbox and can't wrap, so the old `\newline` ran the title off page 2).
- Fencing results fixed against fencingtracker: Top 16 Y14 is the March 2024 NAC (9th of 218), not Summer Nationals 2023;
  November NAC Cadet is Top 64 (33rd of 269). The "4× Junior Regional Champion" line was left alone (fencingtracker shows
  two Junior wins; ask him).
- Honors: NCSS/podcast row reads "Invited speaker & guest". KB: résumé "(two pages, or four)", ARRSI "present it
  virtually", a piano answer from the long résumé's Honors (MTAC, Level 9 candidate, five state-honors exams).

Personal portfolio site (single-page `index.html`), served via GitHub Pages at
the custom domain **adrianerlikhman.is-a.dev** (see `CNAME`). The site links a
**résumé**, `resume.pdf` (two pages, `resume/resume-short.tex`), and since 3 Nov 2026 an academic **CV**, `cv.pdf`
(four pages, `resume/cv.tex`), both built from LaTeX in `resume/`.

## USA Fencing — current standings (keep in sync between site + résumés)
- **U.S. Junior (U20): No. 49** — current national ranking
- **U.S. Senior: No. 78** — current national ranking
- U.S. Cadet (U17): peak No. 17
- Épée · **A26 rating** · Region 4 No. 1 · Team USA
- Public record: https://fencingtracker.com/p/100253463/Adrian-Erlikhman
- Update in three places when these change:
  - Site (since 30 Oct): `index.html`, the rankings table (`.cg-rk`) in the Team USA épée conversation, and the
    ranking and results answers in site.js `KB`; `llms.txt` too.
  - Both résumés: the fencing lines under LEADERSHIP & ATHLETICS in
    `resume/resume-short.tex` and `resume/cv.tex`, then rebuild.

## Résumé
- **A résumé and a CV since 3 Nov 2026** (Adrian: "instead of two resumees. lets do a resume and a CV"). The short
  résumé is unchanged. The long one became **`resume/cv.tex` → `cv.pdf`**, an academic CV in the same Jake's layout:
  Education (LACES; L.A. Southwest College dual enrollment as its own entry) · Research Interests · Publications, as
  numbered full citations ([1]-[5]: conference and workshop papers, journal articles, preprints; his name bold, author
  order as on each paper, the status bold, "Co-first author"/"Sole author", underlined PDF/Code words) with one or two
  bullets each · Presentations (dated lines) · Honors & Awards (one dated line each) · Experience (the internships, then
  the maths research) · Selected Projects · Leadership & Service (JSU, STEMsters, coaching at LAIFC) · Athletics ·
  Skills (with a Music line for MTAC). Its section heads are unkerned (`\headnokern`): kerned small-caps "Aw" read as
  "A wards" and failed the build. `build.py cv` (or `long`) builds it and **copies it to `resume-long.pdf`** too, so old
  links to the long résumé still open; the sitemap, JSON-LD and llms.txt list `cv.pdf`. Notes below about the long
  résumé's sections describe what the CV grew out of; its content rules (Kiddom, Firstness, credits) still hold.
- **CV refined (3 Nov, later; his "refine the CV"), from a fresh reviewer's read:** dated entries keep the date top right
  on their first line (`\dated` is two minipages); the footer says "Updated November 2026" (change it when you edit);
  project headers carry their result; the in-revision Legatum paper moved to "Manuscripts in revision and preprints" with
  Whose Line; citations carry place and year; talks after today say "(scheduled)" (drop it after 10 Nov, 2 Dec, 17 Dec);
  current roles in the present tense; LangLLM gained its Code link (github.com/adrian-erlikhman/LangLLM, public). Facts
  tightened: Whose Line's tests are "significantly" and the 86.3% is "of the chat-app essays"; Legatum's band is ranks
  68-100 and no compute-saving claim; Safe Routes' 80% names its one modeled trip; SafeJew is funded by the Teen
  Innovation Grant and distributed through the Community Security Initiative (the one-pager said the Initiative funded
  it and claimed "a citable source on every pin"; both fixed there too); "open-source" is off AIML-LI in both (the
  notebooks repo is private); YC admitted him as AIML-LI's co-founder; JSU is President since 11th grade, Secretary in
  10th (his College Apps notes), so 2024-Present; AP Scholar years 2025 and 2026 (his Common App); coaching is beginner
  classes and his younger brother. MTAC moved to Honors. **Still open, for Adrian:** who shares co-first authorship on
  LangLLM and Whose Line (an asterisk key would be standard); his part in Safe Routes and eDNAtlas; dates for coaching,
  the Expo and dual enrollment; and **"4× Junior regional champion"**: his final Common App says **3×**, fencingtracker
  shows two, the site and both résumés say 4×.
- **Alliance: deep tech and Caltech (3 Nov, his ask).** "add a line for the alliance talked about deeptech companies i
  worked with, including companies coming out of caltech". From his Common App entry: a coalition of USC, UCLA, Caltech
  and 20+ organizations; he diligenced 35 startups. CV: a role line naming the coalition and a bullet ("Worked with
  Southern California's deep-tech startups, including companies spun out of Caltech: diligenced 35 startups, led outreach
  to 80+ founders and mapped the region's deep-tech ecosystem"); one-pager: "Worked with SoCal deep-tech startups,
  including Caltech spinouts"; site and llms.txt match. (The old "Caltech is out permanently" rule was about something
  else; this is his own ask.)
- **Since 20-21 Oct 2026 both résumés are the classic black-and-white Jake's Resume
  layout at 11pt** (Adrian: "the normal black and white latex format like the most
  famous one", "make the font the size of the actual resume"; no navy, no colour).
  Short is **2 pages**, long **4** (his pick over cutting content); `build.py`
  checks those counts and reads small-caps heads case-insensitively. The section
  is **Ventures** (was Ventures & Civic Technology). Paper titles are underlined
  links (PDF if the site hosts one, else the repo); no [pdf]/[code] tags. Long's
  Talks lists IEEE BigData HSS and ARRSI (his ask, 21 Oct); eDNAtlas is last in
  Competitions. The LAUSD Student Innovation Challenge is gone everywhere (site
  wall, résumés): don't re-add. The URTC abstract and poster are deleted. Notes
  below about navy, 8.8pt, 1/3 pages and [tags] are history.
- **Two versions, typeset in LaTeX** (since 17 Sept 2026):
  `resume/resume-short.tex` → `resume.pdf` (one page, the default link) and
  `resume/resume-long.tex` → `resume-long.pdf` (three pages). Both use the
  same house design; see Design. The .tex files are
  the source of truth. Each is self-contained pure ASCII that Adrian can paste
  into Overleaf with the compiler set to XeLaTeX. Keep the two in step with each
  other and with the site.
- **Build:** `python resume/build.py` (or `... short` / `... long`). It needs
  Tectonic on PATH or in `TECTONIC`. On 17 Sept it was downloaded, with Adrian's
  OK, into a session scratchpad rather than installed, so it may be gone: the
  file is `tectonic-*-x86_64-pc-windows-msvc.zip` from the tectonic-typesetting
  GitHub releases, and downloading it again needs his OK. The build refuses a
  PDF with the wrong page count (1 and 3) or whose text layer, as pypdf reads
  it, doesn't name every section once, in order (mono caps in both since
  24 Sept). It is deterministic: each PDF is stamped with the
  `%%  Updated: YYYY-MM-DD` line in its .tex header, so bump that line on edit.
  **Without Tectonic** (12 Oct, cloud session): TeX Live's `xelatex` builds the
  same layout. Run it twice (the long one's footer needs `LastPage`) with
  `SOURCE_DATE_EPOCH` set from the Updated line, then run `build.check()` on the
  result. On 12 Oct the unchanged sources gave text identical, line for line,
  to the Tectonic PDFs, and the 12 Oct PDFs were built that way.
- **Check every change:** render with `pypdfium2` and read `pdftotext -raw`.
  The one-pager has no slack: a two-line Kiddom bullet pushed it to two pages
  on 24 Sept and had to be cut back, so a new line there still means removing
  one. (On 12 Oct the one-pager took Curated to Win, title, status line and a
  two-line bullet, without cutting anything, so it has some room again; check the
  render rather than trusting this.) Since the switch to Computer Modern (26 Sept) the one-pager is 8.8/10.6
  on 0.45in side margins and fills the page to the last line; the long one is
  9.1/11.1 on 0.5in sides, with page 2 ending before Ledger's first bullet and
  page 3 nearly full. Computer Modern's bold is extended and runs wider than
  Plex did, so at the old sizes both spilled a page. In
  `\paper`, the author line opens with `\noindent`: without it `\color` drops a
  whatsit into the vertical list, and that makes the glue after `\nopagebreak`
  a legal break between a title and its authors. `\tail`
  right-aligns dates and statuses; `\raggedright` is on, so `\tail` must keep its
  `\rightskip=0pt` or the dates drift off the margin. Section breaks carry no
  penalty and a head can't split from its first bullet: that keeps pages full.
- **Design: both résumés use Adrian's own LaTeX design** in **Computer
  Modern** (Latin Modern: `lmroman9` by file, `lmmono10` for dates and tags)
  with a **navy** accent (`accent`, `#1F3A5F`), bold navy caps section heads
  with a cool grey hairline to the margin, dates in mono on the right. On 26
  Sept Adrian said the résumé "cant be orange", picked navy from four options
  (ink only, navy, deep green, charcoal and slate), asked for "the latex
  fonts", and chose the Computer Modern preview over Plex ("the one the
  right"). Since 15 Oct the site wears the same navy and Latin Modern (see
  Site theme). Two text-layer fixes come with the
  face: common ligatures are off (`Ligatures={TeX,NoCommon}`), so parsers read
  "ff" and "fi" as letters, and section heads are unkerned (`\headkern`),
  because bold "AT" kerns tightly enough that pypdf read "EDUCA TION" and
  failed the build. Greek and the long résumé's `\geqsym` go through math on
  both engines, since Latin Modern's text fonts lack them. The long one wore the
  **Harvard template from 21 to 24 Sept**, when he said "i dont like this
  format, go back to the latex format": it now shares the one-pager's preamble,
  with `\role`, `\paper` (title, link, authors, status), `\lnk` and a mono
  running foot. Don't reintroduce the Harvard look. The Times/Garamond note
  from that era is moot, though the underlying lesson stands: check what pypdf
  reads out of any new face before adopting it.
- **Header (Adrian chose "the most standard", 19 Sept):** centered name, then
  one centered contact line — phone, email, `adrianerlikhman.is-a.dev`,
  LinkedIn, GitHub, the last four as links (navy in the one-pager, ink in the
  long one, whose contact line is dim grey under the name), with LinkedIn and
  GitHub as labels rather than URLs. No location, no tagline; the one-line "receipts"
  strap that ran under the name until 19 Sept is gone.
- **Everything clickable looks clickable** (Adrian, 27 Sept): every
  organisation's site sits in the same navy mono `[tag]` as the paper links --
  `[firstness.ai]`, `[kiddom.co]`, `[aiml-initiative.org]`, `[safejew.org]`,
  `[safe-routes-la.github.io]` -- through the `\lnk` macro, and the header's
  email, site, LinkedIn and GitHub are navy in both files. Adding a tag to a
  role line pushes its date onto its own line if the line grows too long, which
  is why Firstness dropped "AI research engine" and Kiddom dropped "K--12
  EdTech" from their detail slots.
- **Every paper and poster carries its links** as small navy `[tags]` at the
  end of its last bullet, in both:
  - LangLLM: `[abstract]`, `[poster]` (byte-equal to the repo's), `[code]`.
  - Legatum and the portfolio paper: `[pdf]` on the site.
  - Curated to Win: `[pdf]` (the site's copy of the camera-ready) and `[code]`
    (the public repo `adrian-erlikhman/curated-to-win`).
  - **CompLLM has no paper link yet.** JUDGe rejected it on 29 Sept 2026; it
    was **submitted to TACL on 2 Oct 2026 (submission 11824)** as "Most
    Apparent Self-Recognition in LLM Judges Does Not Survive a Peer Baseline",
    with Adrian, Michael Tarekegn and Philo Juang as authors (not Ryan, whom
    the paper thanks). **TACL desk-rejected it on 6 Oct** because Table 3 was
    unreadable in the PDF; Adrian replied the same day asking them to review
    the corrected PDF he had uploaded, or he'll resubmit in a later cycle. An
    arXiv version (`paper_arxiv/` in the now-public repo
    `adrian-erlikhman/self-recognition-peer-baseline`) was waiting on
    Michael's review on 6 Oct. **Adrian withdrew it from TACL on 14 Oct
    2026**, so that a separate paper built from CompLLM's open-weight panel
    can go to the archival WLLFM 2026 workshop at IEEE BigData (due 26 Oct).
    Since 15 Oct (his pick) R.03's status is "Preprint · arXiv forthcoming",
    both résumés say "Preprint, arXiv forthcoming", llms.txt and the JSON-LD
    description call it a preprint, and nothing on the site mentions TACL.
    The WLLFM paper is a different paper, so it doesn't go on this card.
    BigData's LangLLM acceptance took TACL's place in the teasers (the og
    card's lead chip, now "BEST PAPER FINALIST — IEEE BIGDATA 2026"; the
    og/twitter alt text; the hero typewriter's first line). Never "accepted"
    or NeurIPS for CompLLM.
    **Title since 11 Oct 2026: "Whose Line Is It Anyway? Auditing Self- and
    Other-Recognition in LLM Judges"** (the arXiv version's; Adrian took it
    from Philo's suggestions). The R.03 card, both résumés and llms.txt use
    it; TACL had the paper under the old title. The card's finding, summary
    and both résumés' bullets follow the arXiv abstract: 15 of 37 cases
    flagged, 8 survive the false-alarm control, 3 beat the pooled peers,
    none beats its strongest single peer (Claude 33 of 38, GPT names Claude
    on 32).
    On 7 Oct the R.03 card (R.02 until 12 Oct) took the submitted title and a summary from the
    arXiv abstract, plus a CODE + DATA link to the public repo, but Adrian
    chose to keep its old credit line (Ryan and Michael, Philo as advisor)
    until **15 Oct, when he chose each paper's real author list**: the site's
    R.03 panel and llms.txt now say Adrian Erlikhman, Michael Tarekegn, Philo
    Juang, co-first author. Both résumés match since 1 Nov (Adrian's OK). Swap the dashed "PDF · ARXIV SOON" for the arXiv
    link once it is posted (the R.03 card's `[EDIT]` comment marks the spot),
    and drop "forthcoming".
  - LangLLM's abstract is a **site-hosted PDF**, `papers/langllm-abstract-urtc2026.pdf`,
    exported from Adrian's Google Doc on 19 Sept (`download_file_content` with
    `exportMimeType: application/pdf`; doc id
    1mDDaOc_5K5laR3hPhYH_7BLBSvU5yX_c3HBFH5tXESU). The doc is shared only with
    Flora Xu, and the Drive tool here can only share with a named person, so it
    could not be made link-viewable.
  - **LangLLM's venue changed.** URTC didn't take it (CMT notice, 18 Sept).
    A full paper went to the **IEEE BigData 2026 High School Symposium** on
    21 Sept (SP19343, "Interpretable Multilingual Attribution of Frontier
    LLMs", authors Adrian, Michael Tarekegn, Philo Juang). **Accepted** on
    9 Oct 2026 (email 10 Oct 03:26 UTC) for presentation at the symposium,
    17 Dec 2026, Phoenix, AZ; oral or poster not yet assigned; included in
    the proceedings; camera-ready and registration instructions to follow.
    **Best Paper Finalist** (email 10 Oct 05:31 UTC, "Best Paper Finalist
    Award: Submission SP19343"): one of 12 papers, top 16 of the 130
    accepted; presented with a certificate at the Phoenix ceremony, 17 Dec.
    Found on 15 Oct and put on the Achievements wall, llms.txt and the JSON-LD
    awards; the same day (Adrian's OK) the R.01 card got a "★ Best Paper
    Finalist" pill, an Award row and that label on its shelf tab, and both
    résumés' LangLLM status became "Best Paper Finalist, IEEE BigData 2026 HS
    Symposium" (the long one also leads Honors with it). Rebuilt with Tectonic
    from `~/bin/tectonic.exe`.
    The R.01 card says "Accepted" and "★ Best Paper Finalist" ·
    IEEE BigData 2026 High School Symposium · Phoenix, 17 Dec, both résumés
    "Best Paper Finalist, IEEE BigData 2026 HS Symposium", and the JSON-LD
    and llms.txt match. Once the format is
    assigned it can go under the long résumé's Talks, and after 17 Dec the
    card's "Phoenix, 17 Dec" should stop reading as upcoming. The R.01 summary
    follows that paper's abstract (`LangLLM/paper/main.tex`): no decline
    *detected*, n-grams more accurate within a language but the features
    transfer better, 57–70% on translations, and judges at 20–25%. The old
    "models converge, ρ = −0.96" claim is gone because Michael's revision
    showed it was a Grok effect. The `[abstract]`/`[poster]` tags and the card's
    POSTER button are still the URTC artifacts, some of whose numbers the
    paper corrected; Adrian chose to keep them (21 Sept). He also chose to
    drop LangLLM's author line everywhere, because the old one ("with Michael
    Tarekegn & Ryan Erlikhman · Advisor: Philo Juang") didn't match the
    submitted paper (Adrian, Michael, Philo). Since 15 Oct the site's R.01
    panel and llms.txt list the paper's real authors (Adrian Erlikhman,
    Michael Tarekegn, Philo Juang); both résumés still just say "Co-first
    author" (see the credit rule below). Since 29 Oct (his ask, "have the full titles") the site
  uses the paper's own title, "Interpretable Multilingual Attribution of Frontier LLMs".
- **Legatum's title carries a deliberate line break** in the long one (after
  the question mark; since 1 Nov through `\papertwo`, because `\newline` inside the underline never broke). Without it the title filled the line and
  the italic venue was stranded alone on the next one. Keep the break if you
  edit the title. In the long one, `\paper` puts the status in italic navy on
  the right of the title line and the authors in dim grey under it, so a long
  title pushes its status onto its own line (Legatum's and the portfolio
  paper's do); that is fine, but check it after editing a title.
- **Section order** follows Adrian's 9 Sept choice (PR #63), paid work first:
  Professional Experience · Ventures & Civic Technology · Research ·
  Competitions · Education · Leadership & Athletics · Skills. The long version
  adds Talks & Presentations after Competitions & Builds, and Honors before
  Skills.
- **Content rules:**
  - **Firstness** (firstness.ai, an AI research engine for discovering new
    hypotheses): Adrian's internship, secured 21 Sept 2026, as a **Software
    Engineering & ML Intern**, 2026–present, working directly under the
    founder. His work, in his words: refining the platform "to connect into the
    research stack", then making it "easier to understand with demos". Every
    mention says that, glossing the research stack as the literature databases
    and reference managers researchers already work in, and names no project
    or integration beyond it. The founder isn't named. **Since 15 Oct the site's
    Firstness file follows his UC activities doc ("UC Activities & Awards —
    FINAL v3", Drive)** after he asked for the founder part to be "a little
    more specific": the org line says "working directly with the founder, a
    UC Berkeley- and UCSF-affiliated neuroscientist" (still unnamed), the
    connectors reach "the tools scientists already use for literature, data
    and analysis" (no tools named; the doc itself says [NAME tools]), and the
    demos turn "the founder's LLM research" into product demos. The headline
    stat is "1:1 with the founder". The résumés keep the older wording. It leads Professional
    Experience in both résumés: the long one has three bullets (the platform
    and the founder, the research stack, demos for new users). The one-pager has
    one bullet, with "reporting directly to the founder" on its role line. To fit
    it, the one-pager's Alliance bullet lost its partner routing and its LangLLM
    bullet says "Google Translate" rather than "machine translation"; the long
    one keeps both.
  - **Kiddom is a Machine Learning Internship & Mentorship** (Adrian's wording,
    24 Sept), 2026–present, with Director of Data Science **Flora Xu**. What it
    actually is, per the Gmail thread "Following Up": she mentors him on
    applying ML to teacher-facing problems. On 17 Sept she told him to take an
    existing project deeper; on 24 Sept she pointed him at **Why Wrong** for
    15 Oct — have his LAUSD teacher review the item bank and the misconception
    labels, pilot it on de-identified responses from one class, then write up
    where the tool and the teacher agree and where they don't, with validating
    Safe Routes against held-out 2024 incidents as the fallback. So the résumés
    and the site say *designing* that evaluation: **the pilot has not run**,
    and it can't be written as if it had. The older line about being "on the
    data science team… product-usage data" was unsupported and is gone.
  - **Every paper credit reads "Co-first author"** (Adrian, 26 Sept 2026),
    on both résumés and on the R cards; "First author" is out everywhere,
    including the og and twitter image alt text. He asked for it while
    checking he was not overclaiming before Philo Juang writes a letter of
    recommendation.
  - **Philo Juang and Google DeepMind: reviewed and kept** (Adrian, 26 Sept
    2026). Before Philo writes him a letter of recommendation he asked for
    every mention, checked them, and said they were fine, so leave them alone
    rather than raising it again. For the record, the four advisor claims are
    the R.03 card, the CompLLM credit in both résumés, and the AIML-LI bullet
    in the long one; the summit keynote lines and the partner logo are about
    the company, not him. Two things he saw and accepted: his own URTC poster
    lists Philo as a **co-author at UCLA**, not an advisor at Google DeepMind,
    and the CompLLM submission is anonymized, so nothing in the paper states
    the advising relationship. Since 15 Oct the R.01 and R.03 panels list
    him as an author (no affiliation), and R.01's cover image is the BigData
    paper's first page, which names him at UCLA.
  - Legatum: Co-first author with Ryan Erlikhman, no advisor (the manuscript's
    acknowledgements say no mentor supervised it). Both résumés say "In revision,
    Journal of High School Science" since 1 Nov, matching the site.
  - Ledger's role wording is fixed; see Site structure.
  - The summit is **500+ LA students** since 15 Oct 2026 (Adrian: "event is for
    500 + students", told that his Sept prep notes and aiml-initiative.org still
    say 200+; he answered "it's grown"). It lists only committed partners.
  - Research statuses track the site's R cards: update both .tex files when
    CompLLM's preprint posts (BigData accepted LangLLM on 9 Oct).
  - The portfolio paper (R.04 since 12 Oct, R.03 from 7 Oct, with Ryan) got a **conditional acceptance** from
    the Oxford Journal of Student Scholarship on 21 Sept 2026: revise, answer
    the reviewers and reformat to the journal's template within 14 days, by
    5 Oct. The card and the long résumé say "Accepted with revisions", as
    Legatum's do, and the card adds "revision submitted"; the meta, og and
    JSON-LD blurbs say "accepted". The revision went in on 1 Oct 2026 (OJSS
    confirmed it). Since 7 Oct the site's PDF is Ryan's own clean export,
    `OJSS_Revised_Manuscript_CLEAN.pdf` (his email of 2 Oct, 14:34 UTC, no
    subject), with only the Title/Author metadata added. Its text matches the
    earlier "Updated Papel" export the site had from 2 to 7 Oct, but that copy
    set part of Figure 2's caption and a paragraph on pages 11–12 in a
    monospace font. The template's "July 2026 · Vol 10. No 1." footer
    is the journal's own. Linked as `?v=2026-10-02` from the card, the ⌘K
    palette and the terminal; bump all three if it changes. Drop "revision
    submitted" once it is published. The one-pager carries it since 1 Nov (see Status pass).
  - **Curated to Win** (R.02 since 12 Oct): "Curated to Win: Certifying
    Reward-Model and Judge Selection Against Evaluation-Set Curation", Adrian's
    **sole-author** paper, so its credit reads "Sole author", the one exception to
    the "Co-first author" rule (that rule was about not overclaiming, and he is
    the only author on the camera-ready). Accepted 12 Oct 2026 (OpenReview email
    09:17 UTC, paper #13) at **ARRSI**, the first Workshop on Autonomous Research
    and Recursive Self-Improvement, at AACL-IJCNLP 2026, Hengqin, China, 10 Nov
    2026. Status everywhere: "Accepted, ARRSI Workshop @ AACL-IJCNLP 2026" (the
    card's pill uses "·" and spells the name out in its `title`). Adrian can't
    travel to China; on 12 Oct he planned to ask the organizers to present
    virtually and to **withdraw if they say no**, so if he withdraws, take it off
    the card, both résumés, llms.txt and the JSON-LD (or reword) at once. Don't
    claim the ACL Anthology or proceedings until he confirms he chose archival,
    don't quote an acceptance rate, and don't add a talk or poster line until the
    format is settled. The site's PDF, `papers/curated-to-win-arrsi2026.pdf`, is
    the camera-ready uploaded to OpenReview on 2 Nov (repo commit 6e0f9cf, after a
    third council round) with only Title/Author metadata appended; linked with
    `?v=2026-11-02-cr` from index.html (3 links) and site.js (4: ⌘K, `PAPERS`, the
    big view's `D`). Bump them all if it changes. Numbers on the site, résumés and
    llms.txt come from the paper's `numbers.tex`: 12 particular RewardBench items
    (of 2,985) flip the leader, and 11 suffice under RewardBench's own scoring code
    (the 2 Nov camera-ready's addition), so never write "survives any 11" unscoped;
    RB2's leader survives any 39 under its own code (42 renormalized);
    200-item RewardBench samples: the 8% certified at 2 points are right 87% vs 43%.
  - Class rank is out **temporarily**; Adrian wants it back later. Speech &
    Debate, National Honor Society, Cedars-Sinai, Friendship Circle LA, Mandala
    and Caltech are out permanently.
  - Dual enrollment, with the numbers Adrian asked for on 19 Sept: Linear
    Algebra is **MATH 270** at L.A. Southwest College (MATH 275 there is
    Ordinary Differential Equations), Programming in Python is **CS 119**, and
    the one he plans to take, Python Programming for Data Science and Machine
    Learning, is **CS 121** (LACCD numbering). Drop "planned" from CS 121 once
    he is enrolled.
- **NCSS 2026 talk:** aiEDU (Ashley Renick, then Lindsay Berger) invited Adrian,
  with Michael, onto the student panel in its pre-conference session "Transform
  Your School's AI Readiness" at NCSS 2026, the National Consortium of STEM
  Schools conference, San Diego, 2 Dec 2026 (conference 2–5 Dec, about 100
  educators). He accepted on 17 Sept; a prep call was still being set. It is in
  both résumés and on the site: the AIML-LI case study, the homepage's
  Recognition list. After 2 Dec, reword anything
  that reads as upcoming.
- **aiEDU podcast (29 Oct 2026):** Christian Pinedo (aiEDU VP, External Affairs & Advocacy) introduced
  Adrian to Lange Luntao (Chief of Staff), who produces aiEDU's podcast, hosted by CEO Alex Kotran, about
  being a guest (Gmail "Connecting aiEDU <> LAUSD Student"); Adrian said yes the same day and added
  Michael. No date or format yet, so it is "invited guest" everywhere: the one-pager's AIML-LI bullet
  ("Invited by aiEDU:", shared with NCSS), the long one's Talks (`\role{aiEDU Podcast}`), the Honors board's
  NCSS tile ("NCSS 2026 · aiEDU podcast"), llms.txt, and one sentence in the Common App doc's Additional
  Info (261/300 words; he pastes it into the portal). Date it once it records; link the episode once it airs.
- **Site links:** every résumé link carries `data-cv-menu` and opens the
  `#cvMenu` picker (short, long, LaTeX source); without JS it opens the
  one-pager. The ⌘K palette and the terminal read their URLs from the picker.
  **Since 3 Nov** the hero and Contact show **Résumé · CV** as two plain links, and only the top bar's Résumé opens the
  picker ("Résumé or CV": Résumé, 2 pages; CV, 4 pages, with publications; LaTeX source). The `?v=` cache-buster is on
  **seven links** on five lines: `grep -o "v=2026-11-03-cv2" index.html | wc -l` should print 7. Bump them all whenever
  either PDF changes, to a value nobody else has used. Currently `?v=2026-11-03-cv2`.
  JSON-LD `subjectOf` and `sitemap.xml` list both PDFs.
- **Retired:** the hand-authored résumé Adrian exported on 8 Sept
  (`~/Downloads/Adrian_Erlikhman_Resume.pdf`) and the surgery pipeline that
  patched it (`scratchpad/rebuild.py`, `sortstream.py`, `finalize.py`,
  `pixdiff.py`, `order_check.py`; `tools/build_resume.py` before that). Nothing
  links that PDF any more. If Adrian sends a new hand-authored export, ask
  whether it replaces the LaTeX one-pager before touching anything.

## Deploy workflow
- Develop on branch `claude/migrate-github-io-dev-domain-kw4o17`.
- Per change: commit → push → open a **draft** PR → mark ready → squash-merge
  into `main` → resync the branch to `origin/main` with `--force-with-lease`.

## SEO (5 Oct 2026)
- **Search result pass (7 Nov 2026; his "boost my site to first ... refine what it looks like here").** Search Console's URL
  Inspection showed the homepage had **not been crawled since 6 Oct**, with no referring page detected, so nothing after that
  had reached Google (the 7 and 8 Oct description, the chat, the notebook). The "hi, i'm adrian Adrian Erlikhman" snippet
  and the climbing photos were that month-old copy; the 8 Oct note below about Google "ignoring" the description was really
  this. He picked (of three): title just **"Adrian Erlikhman"**; description "I'm Adrian Erlikhman, a high school senior in
  Los Angeles. I research language models, build software and fence épée for Team USA." (same in og and twitter; the title
  and description notes below are history). `data-nosnippet` moved off the h1 (Google supports it only on span, div and
  section) onto `section#about`, and is on `#intro` (its hidden name made the doubled "Adrian Erlikhman") and `#offline`.
  ProfilePage has `primaryImageOfPage` (the headshot; og.png would otherwise be a thumbnail candidate); WebSite's
  alternateName no longer lists the domain, which Google was showing as the site name; the sitemap also lists the three
  on-page crops; the preload is the real first image. Rank that day: Google #1 for his name (28-day average 2.9), Bing about
  4th with a copy still saying "under review at NeurIPS", DuckDuckGo 3rd. He OK'd a Request Indexing and a Temporary Removal
  of the `/life-*` photos after this deploy. **After a content deploy, ping IndexNow and use Request Indexing: Google does
  not come back on its own.** Inbound links are the remaining lever (safejew.org and aiml-initiative.org name him but
  don't link here). Pages' Enforce HTTPS was still off, so plain http answers 200.
- Adrian asked for the site to be the first result for his name. The head
  already carried title, description, canonical, og/twitter and a Person
  JSON-LD; on 5 Oct the JSON-LD gained the two published papers
  (ScholarlyArticle) and the three bouts (VideoObject), every photo's alt
  names him in full, and `sitemap.xml` lists the homepage's photos and videos.
  Keep the JSON-LD's statuses and `llms.txt` (a plain summary for AI search)
  in step with the R cards and Experience.
- `7fcb94c90a7a7574f5deb93f88ae9e26.txt` at the root is the **IndexNow key**
  (Bing, Yandex, and through Bing DuckDuckGo and Yahoo). After a deploy that
  changes content, ping `https://api.indexnow.org/indexnow?url=<page>&key=<key>`.
- **Search snippet (Adrian, 5 Oct):** title "Adrian Erlikhman — ML Research ·
  Full-Stack · Team USA Épée" (he asked for research, building, then
  fencing). Description since 7 Oct, Adrian's own words: "ML/NLP
  researcher. Software, ML, investment, and venture intern. Team USA
  fencer." The four internships map to Firstness, Kiddom, Fjor and Alliance.
  He turned down a longer draft that named the companies and the hackathons.
  No National Merit, no ranking. Same text in the og and twitter tags.
  On 8 Oct Google was still ignoring it and quoting the hero ("hi, i'm adrian
  Adrian Erlikhman ... i fence épée for team usa"), because the description
  didn't contain the name people search. So the meta description (not og or
  twitter) now opens "Adrian Erlikhman: ", and the hero's h1 and story carry
  `data-nosnippet`, which keeps them out of snippets without affecting
  ranking.
- **Images in the search result (Adrian, 7 Oct):** he wants his headshot, a
  fencing photo and a Startup School photo, not the climbing and hiking
  shots Google had picked. Google chooses these itself, so the site steers it
  three ways: the Person JSON-LD `image` lists `adrian.jpg`, `fencing-1.jpg`
  and `img/ycs/yc-sign.jpg`; the sitemap's homepage images are those same three; and
  `robots.txt` blocks Googlebot-Image from the seven outdoor `life-*.jpg`
  photos and `img/ycs/main-stage.jpg` (he isn't in it). Delete those robots lines
  to let them back into image search.
- **Icons and the top-left mark are the page mark since 23 Oct 2026.** Adrian called the [a/e] squircle
  (#234) "booty" and off-theme, picked E (italic a with a subscript e) and G (a dog-eared page) from eight
  Latin Modern takes (`_mock/logo-paper.html`), then take 1 of four combinations (`_mock/logo-eg.html`): a white
  page outlined in navy with a<sub>e</sub> on it in Latin Modern italic. `python tools/make_icons.py` writes
  `favicon.svg` (outlined paths), `img/logos/ae-mark.svg`, `favicon.ico`, `favicon-48/96.png`,
  `icon-192/512.png` (transparent) and `apple-touch-icon.png` (on `#fbfaf7`). The head links carry
  `?v=2026-10-23-page`; bump it when the icons change. The bar shows the page and "Adrian Erlikhman" in
  Latin Modern (`.ae-mark .pgm`, `.nm.pgn`); the `~/ae` prompt and its Reenie Beanie name are gone. Earlier
  marks (the `[ ae ]` block, the squircle) are history. **Since 3 Nov (late) the notebook homepage's top bar shows
  only the page mark** (`a.brand` > `img/logos/ae-mark.svg`, 30px, aria-label "Adrian Erlikhman, back to top"):
  Adrian disliked the bar's "Adrian Erlikhman" sitting over the big one and picked **A** of four takes
  (`_mock/top-a..d.html`: the page mark, a<sub>e</sub> without the page, a pen signature, nothing).
- **LinkedIn is `linkedin.com/in/adrian-erlikhman-78a262414`** (8 Oct). Until
  then the site, both résumés, llms.txt, the ⌘K palette and the GitHub README
  linked `…-55489620b`, a separate, empty "Adrian Erlikhman" account (no photo,
  no headline). The real profile, the one Adrian is signed in to, lists the
  site as its website. The GitHub profile's website field has been set to the
  site since 8 Oct.
- **Google Search Console**: URL-prefix property for
  `https://adrianerlikhman.is-a.dev/`, verified by the root file
  `google2a9593ca4bc38729.html` (6 Oct). Never delete it: Google drops the
  verification. A domain property can't work: the is-a.dev record is a CNAME,
  which can't sit beside a TXT record.

## Site theme (15 Oct 2026)
- Adrian "officially" didn't like the cream and rust any more and asked for
  "maybe latex font". He picked **B** of four previews on the live homepage:
  the résumés' **navy** (`--acc:#1f3a5f`) on warm white (`--bg:#fbfaf7`), with
  **Latin Modern Roman** for headings and text and **IBM Plex Mono kept for
  the small labels** (over all-LaTeX, cobalt on grey, and forest green).
- The tokens are in `site.css`'s `[data-theme="light"]` block; every serif
  heading goes through `--serif` (it was Fraunces, written into ~20 rules),
  and `--disp`/`--sans` point at it. Latin Modern's bold is wide, so the big
  heads' tracking is reset to -.01em at the end of site.css.
- Fonts are self-hosted: `fonts/lmroman10-{regular,bold,bolditalic}.woff2`
  and `lmroman9-italic.woff2` (no 10pt italic in the bundle), made from the
  Tectonic cache's OTFs with fontTools, subset to Latin, Greek and symbols
  (~33 KB each). GUST font licence. Google Fonts now loads only Plex Mono.
- The demos' dark panels (`.guess`, the lab) went from warm brown to deep
  navy with a light-blue accent (`--g-acc:#9db8e0`); wrong answers stay red.
- **`og.png` is the fencer in whites lunging on the name since 4 Dec 2026** (`?v=17`, 2400x1260): `tools/og-card.html`,
  `python tools/make_og.py` (device scale 2; the page is laid out at 1200x630). No text but the name: Latin Modern bold
  fitted by its ink to x 80..1120, baseline y 566. Its cap line is the floor: seven Marey-style exposures of a lunge (arm
  first, then legs), the first six faint silhouettes, the last a fencer in whites drawn as an ink outline over paper
  fills, layer by layer, so near limbs keep their contour: mask with mesh and bib, breeches to below the knee, glove,
  shoes, the épée with its bell guard and point d'arret, and the body cord trailing from his back onto the "A". The point
  lands on the ink edge of the last "n". Why: the same day, after the measured version below went live, he said he didn't
  need all the measurements, "just the fencer", picked the fencer on his name over the fencer alone (`_mock/og9`), and
  asked for a cooler fencer with a real épée, closer; of a navy silhouette and whites (`_mock/og10`, `data-style`) he
  picked whites. The og and twitter alt text describe it.
- Before that (4 Dec, a few hours), **the lunge on the name with measurements** (`?v=16`, PR #336): a stick-figure lunge on
  hairlines at the name's cap height, x-height and baseline, joint markers, 96° knee and 30° back-leg angles, a "90 cm"
  dimension over the blade, a dotted drop to the last "n", mono labels and crop marks (in git history). Why: on 2 Dec he
  asked to update "my sites placcard"; he turned down a refresh of the grid (`_mock/og6`) and said "super precise and
  cool; check what other people have". Claude pulled 24 real cards (sheets `_mock/og7/refs-*.png`) and drew four
  (`_mock/og7`: A the lunge, B the piste to scale, C a sentence and the touch lamp, D the measured name); he said "maybe A
  and D", picked light over dark (`_mock/og8`) and asked for "nice and detailed".
- Before that, **`og.png` was the commit grid (3 Nov to 4 Dec)** (`?v=15`): `tools/og-card.html` (`python tools/make_og.py`, local
  fonts only). A contribution-style heatmap, Mar to 3 Nov, whose darkest cells spell ADRIAN in a 5x7 font (the other cells
  are seeded noise: no counts, no GitHub logo), over "Adrian Erlikhman" in navy Latin Modern bold and "ML/NLP research ·
  software · Team USA épée"; the URL and "Los Angeles" small in LM Mono. Adrian turned down the LaTeX card and every other
  take ("i dont like any of the placcards"), was shown six more (`_mock/og4.html`: swarm, ASCII headshot, neofetch,
  blueprint, player select, commit grid), said "A or F", and Claude shipped F from the refined pair (`_mock/og5/`,
  sheet `_mock/og-shots/og5-options.png`) because it reads best at phone size. **A, the swarm (his loading screen's
  dots), is ready in `_mock/og5/a.html`** if he asks for it. The og and twitter alt text describe the grid.
- Before that (3 Nov, morning), **`og.png` was the LaTeX card** (`?v=14`): `tools/og-card.html`, rendered by `python tools/make_og.py`. A dark
  editor on the left holds a short LaTeX file (`\documentclass{senior}`, `\usepackage{nlp, epee}`, `\title{Adrian
  Erlikhman}`, `\date{Class of 2027}`, `\research{5} % papers`, `\hackathons{4} % wins`, `\fencing{Team USA}`) over a
  "compiled" bar; on the right, the title page it compiles to (name, "Los Angeles · Class of 2027", a one-line abstract:
  ML/NLP researcher and Team USA fencer, five papers, four hackathon wins, A26). Latin Modern Roman and Mono only; the
  Mono OTF sits in the gitignored `tools/fonts/` (copied from the Tectonic cache). Why: on 2 Nov evening Adrian called the
  scrapbook card and four plain takes (`_mock/og2.html`) "really basic ... i dont want ai slop, but i want something techy
  and unique and quirky". Of four techy takes in `_mock/og3.html` (A LaTeX, B a fencing scoring box at 15-14 with his green
  lamp, C a receipt on Ledger's blue, D a chip datasheet "AE-2027"), Claude shipped A overnight while he slept; **he has
  not picked it yet**, so swap in another take if he asks. The og and twitter alt text describe the card.
- Before that, **`og.png` was the scrapbook** (2 Nov, `?v=13`; Adrian: the old card "is not great lets make some cool ass
  unique shit"; he picked **B** of three takes in `_mock/og.html`, over A, a still of the chat, and C, a paper's title
  page). Its source is `tools/og-card.html`; `python tools/make_og.py` serves the repo and screenshots it with headless
  Chrome at 1200x630 (needs the network for Google Fonts). On the site's warm white and dot grid: "LOS ANGELES,
  CALIFORNIA" in Plex Mono, the name in navy Latin Modern bold, three notes in the welcome's ballpoint blue (Shantell
  Sans), "i do ML/NLP research", "i build things: 4× hackathon winner", "i fence épée for Team USA", with a pen arrow to a
  taped print of the Pan-Ams lunge (`img/about/lunge-wide.webp`), and the headshot as the welcome's polaroid, "hi, i'm
  adrian!". The og and twitter alt text describe it; change them with it. **Before 2 Nov** (history, drawn with PIL; the
  OTFs for it sit in the gitignored `tools/fonts/`): since 15 Oct
  (Adrian picked C of three takes, after asking for no bubbles and "a cool
  picture"): his Team USA lunge at the Pan-Ams (`fencing-1.jpg`) across the
  card under a navy fade from the left; "LOS ANGELES, CALIFORNIA" on top
  (16 Oct, his pick of three: no dash, no coordinates, not "high school
  senior"); the name in white Latin Modern; his meta-description words as
  three lines, each with a light-blue marker, and nothing else (the credential
  lines came off on 16 Oct: "just do the researcher intern stuff"). Earlier
  the same day it was chips, then chips beside his headshot. Chat apps show a
  still, so no animation. Bump
  `?v=` on both tags when it changes; chat apps cache the first preview of a
  URL. Never "accepted" alone for the two journal papers. The 404 page keeps
  its own dark neon design.

## Shared assets
- **Since 2 Nov the homepage loads `assets/notebook.css`** (see Homepage: plain, first person). It holds the new
  design plus copies of the rules for the intro, the maintenance screen, the résumé picker, ⌘K and toasts. `home.css`
  (the chat, 28 Oct to 2 Nov) and `site.css` stay in the repo as history; nothing loads them. `site.js` is still shared:
  its NOTEBOOK block (the photo viewer and paper reader) runs the homepage, while CHAT SITE and BIG VIEW find no `.cg` or
  `#dv` and skip. Both links carry `?v=` (currently notebook.css and site.js both `2026-11-15-walk`).
- 28 Oct to 2 Nov the homepage loaded `assets/home.css` (the chat), not `site.css`.
- Since 21 Sept the site's styles and scripts live in `assets/site.css` and
  `assets/site.js`, shared by every page that uses the house design; the
  JSON-LD and the code-preview samples stay inline in the page that needs them.
  Each page links them with `?v=`; bump it on every page when either file
  changes, to a value **no other change has used**: read origin/main's value
  first and don't just increment a letter. On 15 Oct two sessions both bumped
  to `2026-10-15e` (#151, then #152), so browsers that had #151's stylesheet
  never fetched #152's rules and Experience rendered unstyled; fixed with
  `2026-10-15-xf`. Every script block checks its elements exist, and URLs in the
  script are root-absolute (`/papers/…`), so a page without an overlay or
  section just skips it.

## /work/ — removed 26 Sept
- Adrian: "i dont think i need the everything all in one place page". The
  page (projects P.01–P.04, experiments E.01–E.04 with code previews, the full
  achievements list) is gone, with its sitemap entry, ⌘K entry and the five
  homepage links; the hero button and guide row now go to `#record`. Its CSS
  (`.dist-flag`, the code previews) still sits unused in site.css. Git history
  has the page if he wants anything from it back. Notes below that mention
  `/work/` are history.
- What it held that the homepage lacked moved into Achievements (Adrian: "add
  everything that should be added to the main page achievement page"): the
  Citadel bot's name ("dunderscore", team of three), StandWithUs on the JSU
  assembly, the AP split (11 taken, 6 this year), and one Academics row each
  for Kaggle x Google, the Deep Learning Specialization and NVIDIA DLI. The
  DeepLearning.AI and NVIDIA marks were tried on those rows and dropped as
  muddy at 15px. The Selected work caption under the heading is gone too
  (Adrian: "not needed").
- A `#section` link from another page (`/#papers`) skips the intro and lands on
  the section (`HASH_TARGET` in site.js); a plain visit still plays the intro.

## /demos/ — removed 16 Oct
- Adrian, the day after Walk or ride? went up as its fifth demo: "delete the fuck out of my demo page.
  i rly dont like it". The page (guess the model, CompLLM's classifier, the Ledger walkthrough, the
  AIML-LI Unit 1 lab, Walk or ride?) is gone with its data (`assets/guess-samples.json`,
  `stylometry-model.json`, `ledger-walkthrough.json`, `aiml-minilab.json`, `img/ledger/`), its builder
  `tools/build_demo_data.py`, its JS blocks, its sitemap and llms.txt entries, the ⌘K entry, the
  terminal's `demo` command, and every homepage link into it (R.01 and R.03's try buttons, the AIML-LI,
  Ledger and Safe Routes card links, the 80% receipt's link). Older demo CSS still sits unused in
  site.css. Git history has all of it (last commit with the page: ae30c60). Notes elsewhere in this
  file that mention /demos/ are history; don't bring any of it back unless he asks.

## Homepage: plain, first person (2 Nov 2026, current)
- **How it got here:** someone told Adrian they hated the chat site; he asked "how can we totally redo it to make it cooler
  but still really good for admissions officers. maybe no chatgpt" and picked **A, Notebook**, of three mocks
  (`_mock/redo-a.html`; B big type, C a launch page), which shipped that afternoon (#292): a scrapbook page with taped
  photos, highlight cards and blue handwritten asides. That evening: "make it a little more nonchalant ... dont make it in
  third person. just be like in my [site] ... no weird AI slop fonts. no weird AI slop. do a crazy PASS to remove all of
  that". The chat (29 Oct to 2 Nov) is in git history (last commit with it: 02e2997).
- **Rules now:** the site speaks in the **first person** ("I research...", "Ryan and I...", "My friends are in that
  number"). **One font, Latin Modern** (the résumés' LaTeX face, self-hosted; Google Fonts is no longer loaded), body
  19.5px. **None of:** Geist, Plex Mono, Shantell Sans/handwriting, spaced-capital labels, cards, highlighter marks, tilted
  or taped photos, fade-ins, the dot grid, pill or boxed buttons, "↗" arrows, cutesy asides. Links are underlined navy
  text, grouped with " · ". Keep it that way; ask before adding any flourish back.
- **Order:** about (`#about`: the name, then his three photos across (headshot, lunge, YC; above the writing since 4 Nov,
  his pick A of `_mock/about-photos-options.png` over photos-first), then two short paragraphs and Résumé · CV · Email ·
  LinkedIn · GitHub) · **Experience** (`#experience`, `#xp-*`, then Lemma next summer; first since 3 Nov, his
  words: "i think experience should be the first section"; titled Experience, was Internships) · **Projects, then Research**
  (since 4 Nov, his ask: "first put projects then resarhc"; the bar's links follow) · Research (`#papers`, `#rs-t1..5`: his "AI models now grade..." line, then per paper the
  first page, the title, result and venue with co-authors, a first-person paragraph, "What it asks" as `<details>`, and
  "Paper (n pages) · Code and data") · Projects (`#work`, `#case-*`, a list with a picture beside each; Ledger keeps its
  receipt; the "why I built it" stories sit in SafeJew's, AIML-LI's and Safe Routes' paragraphs; dunderscore last) ·
  Fencing (`#fencing`, the six-second touch, rankings in a
  sentence, results, the bout, coaching, `#bouts`) · Honors (`#record`, a plain table, no marks) · Off the laptop (`#life`)
  · Next (`#next`) · Contact (`#contact`). The top bar's links are plain grey text; the one in view darkens (site.js NAV).
- **Kept:** the swarm intro (its button now just says "skip"), the `status.json` maintenance screen (now "Back soon"), the
  résumé picker ("LaTeX source" at its foot), the photo viewer and the paper reader (site.js NOTEBOOK; `main.nb`,
  `[data-full]`, `[data-video]`, `/papers/` links). Old ids all land.
- **Overnight pass (3 Nov), from an admissions-officer review (a subagent's read of the page):** colon reveals became
  sentences; dates are U.S. style ("Dec. 17"); the hero gained "4.0 unweighted · SAT 1520 · 17 APs · National Merit
  Semifinalist"; "won prizes at four hackathons" now adds up because **eDNAtlas** (1st, Decode the Ocean; `/eDNAtlas/`,
  `#case-ednatlas`) is in Projects; page counts and "Paper on arXiv soon" are gone; Lemma is the first Internships row
  ("Incoming Intern, Summer 2027"); the Citadel row is titled "Citadel Terminal" with dunderscore in its text; rankings
  sit above the fencing clip. **Cut:** his aphorisms ("My default is to start before I feel ready", "Fencing taught me",
  "I learn by building"), the 14-14 bout story, the two Top 64 results, SIFMA, the favorites table, the typical day, the
  naps, the bed line and Ryan's Valentine's story; piano moved to Honors (MTAC row); NCSS and the aiEDU podcast are two
  rows. **The MIT recruitment line in Fencing stays** (Adrian, 3 Nov: "Keep it", after both reviewers flagged that other
  schools' readers see it; don't raise it again). **Left for Adrian** (his past calls or unknown facts): "4× Junior Regional Champion" (fencingtracker shows two), which brother is "my
  11-year-old brother" (Ryan is older), teammate credits on SafeJew, Ledger and Safe Routes, and project order.
- **Second overnight pass (3 Nov), from a second fresh review:** the hero's score line came out again ("the least
  nonchalant line"; scores stay in Honors) and its paragraph lost its links; it now says "Best Paper Finalist at the IEEE
  BigData High School Symposium" and "a free AI course that I'm working with LAUSD's Ed Tech office to turn into a
  district elective". Research's intro is one framing (three papers on language models, two with Ryan); Curated to Win's
  summary keeps only the 12-item sentence (the 11-under-RewardBench's-code detail stays in its questions); "What it asks"
  is "Research questions". Projects has no intro line; SafeJew says "which I co-founded"; AIML-LI is "with input from
  engineers at Google DeepMind and Microsoft" and "planning a summit" (it is 6 Feb 2027). Lemma moved to the bottom of
  Internships. The Y14 result is gone. Honors: NCSS is "Invited panelist", APs read "17 APs, 6 of them this year", and the
  MTAC row went back to the outdoors section as a sentence. "Off the laptop" is now **"Outside school"**, with three
  photos (climb, backpack, cycle). Paper pages are 104px. On phones the top bar is not sticky and its links wrap. The
  **⌘K palette is gone** from the page (its "adrian.os" prompt and toasts read as gimmicks, and "/" opened it while
  typing); its script skips itself.
- **Notes and touches (3 Nov, later; his ask: "add a little cool interactive shit and maybe some annotations, but i
  really like this base").** He picked **A (pen)** over B (LaTeX margin notes) and touches **1, 2 and 4** (not 3, scoring
  lamps on the clip) from `_mock/touches.html` (sheet `_mock/touch-shots/touches-options.png`). This lifts the plain pass's
  ban on handwriting for these notes only. **Five notes** in his ballpoint blue (`#2457c5`, Shantell Sans pinned to INFM 100 /
  BNCE 30, self-hosted as `fonts/shantell-sans-notes.woff2`), in the margins at 1180px+ only, each arrow drawing in once
  seen: "hi! that's me" (headshot), "came with a hackathon win!" (Lemma), "wrote this one on my own" (Curated to Win's
  page), "won the same weekend as Hivemind!" (Monte), "me, in the black mask" (the clip). **Touches:** (1) under the
  cursor the name turned into the loading screen's dots (**removed 3 Nov, late**: Adrian, on a screenshot of it mid-push,
  "i dont like both of these"; the big name is plain text now, don't bring the effect back); (2) a paper's first
  page lifts to 2.6x on hover (CSS); (4) Ledger's receipt prints out of the slot when it comes into view. site.js NOTES &
  TOUCHES (positions computed from the real elements, re-laid out on resize, font load and any height change); styles at
  the end of notebook.css. Reduced motion: notes and receipt shown as they end.
- **Projects is a museum wall (3 Nov, later).** Adrian rejected tighter lists (C, D), three presentations (index + stage,
  problem first, commit log), three all-at-once takes (paper figure, periodic table, marked-up contact sheet) and four of
  five more (map of LA, bookshelf, lock screen, Venn), then picked the **museum wall** (`_mock/proj4-museum.html`): each
  project framed (`.fr`) under a spotlight on a warm wall (`.ms`, wider than the text column via `.wide`, 4 across, 2 on
  phones under 820px, 1 under 480px) with a wall label (`.wl`): title and year, medium, what it is (SafeJew's and Safe
  Routes' whys kept in a clause), an italic credit line ("Gift of the Jewish Federation of Greater Los Angeles (Teen
  Innovation Grant). On view since 2024.", "On loan to LAUSD, working toward a district elective.") and its links. Ids
  `#case-*` stay on the figures; Ledger's receipt still prints in its frame. Order (his ask, 3 Nov: AIML-LI and SafeJew
  higher): AIML-LI, SafeJew, Hivemind, Monte, Ledger, eDNAtlas, Safe Routes, Citadel. The "won the same weekend as Hivemind!" note
  came off (Monte is mid-row now); four pen notes remain.
- **Research refined (3 Nov, his picks from `_mock/research2.html`).** The intro is one short paragraph about the topics, not
  the venues; since his "the research paragraph is mid and is AI slop, make it more professional" it reads "My research
  focuses on evaluating language models: identifying which model wrote a text, and testing whether LLM judges and
  benchmarks give reliable results. Two further papers, written with my brother Ryan, ...". Each paper opens with a plain
  question in italics (`p.hk`, e.g. "Do AI judges recognize their own writing?"); LangLLM's and Curated to Win's paragraphs
  lost the sentence that repeated it. Order: LangLLM, Curated to Win, the portfolio paper (published), Whose Line, Legatum
  ("yes published first"). He turned down status stamps on the first pages, then a colourful extra (result charts per
  paper, `_mock/research3-a.html`, or topic medallions, `-b.html`): "this is dtm, its chill for now". Leave Research as is.
- **The About intro is Adrian's own words (3 Nov, late).** He found the accomplishments list "mid", saw three takes
  (`_mock/about-a..c.html`) and wrote his own mix: "Hi! I'm Adrian, a senior in high school in LA. I love building things
  that help my community, and my 'weapons of choice' are software engineering and machine learning..." (recursive
  self-improvement and how well we can evaluate it; four companies from an AI research startup to a VC fund; AIML-LI and
  SafeJew; Team USA international fencer and "a semi-professional napper"). Typos fixed only, plus one fact: his "I've even
  presented at a research conference in China (though over zoom)" became "On Nov. 10 I'm presenting that research ...",
  since the ARRSI talk is on 10 Nov. **After 10 Nov, change it to "I presented".** Marked phrases: recursive
  self-improvement, the China talk, four cool companies, Team USA international fencer. **Since 3 Nov (late) they are
  written in by hand, not underlined** (`span.hw`: Shantell Sans in the notes' ballpoint blue at .94em; Adrian wanted
  "something other than underlines" and picked **C** of five takes, `_mock/em-a..e.html`: highlighter, pen loops, handwritten,
  hover cards, navy bold). The pen underlines elsewhere (wall labels, Research) stay. **The same evening (his ask, "one short parenthesis"
  each):** AIML-LI "(a free AI-literacy curriculum and student summit, supported by aiEDU and Jane Street)" (he wrote
  "curriculum supported by aiEDU and Jane Street"; Jane Street gives the summit's prizes, aiEDU backs the course, so the
  summit is named) and SafeJew "(a live map of antisemitic incidents across LA, funded by the Jewish Federation of Greater
  Los Angeles)" (JFEDLA spelled out for admissions readers).
- **Projects is the Museum of Adrian (3 Nov, late; it replaced the medallion wall below).** Adrian: "make it more like an
  actual museum, make them have different cool frames and then make it like the museum of adrian in the annotated font".
  Round 1 (`_mock/museum-v1..v5.html`): he liked 1 (grand gallery, "free admission!") and the salon's colours. Round 2
  (`museum2-*`, carved frames after an ornate gold frame photo he pasted): he liked B and C, "with the lights". Round 3
  (`museum3-*`): **3 + 3 + 2** shipped. Crimson wall (`.mus`, `.wide`), the sign "the Museum of Adrian" in Shantell Sans inside
  a carved gold frame with "free admission!" pen-scribbled beside it (`.sg`, under it on phones), then three across (`.mg`,
  flex, last row centred; two at 900px, one at 600px): each work (`figure.mf#case-*`) has a brass picture light (`::before`,
  `img/frames/lamp.svg`) throwing a warm pool (`::after`, brighter on hover), its own carved frame (`.cf`, `border-image:
  var(--fr) 120 round`), a brass plaque (`.plq`: name, result) and the wall label (`.wl2`, same copy as before). **Eight
  different frames**, `img/frames/f-<project>.svg`, drawn by `python tools/make_frames2.py` (helpers and SVG lighting in
  tools/make_frames.py; **not** copied from his photo): AIML-LI gold, shell corners, running vine; SafeJew pale gold, leaf-fan
  corners, laurel; Hivemind ebony with gold rosettes and rings; Monte silver rope; Ledger bronze fluting; eDNAtlas sea-green
  and gold wave scroll; Safe Routes walnut, egg-and-dart; Citadel cream and gold, scrolled corners. 40-66 KB each (SVG,
  gzipped by Pages). The medallions, the tilt script and the old `.ms/.mw/.fr/.wl/.md` CSS are gone; the notes below about
  the medallion wall are history. Pen underlines in the labels now style as `.wl2 .hl`.
  **A closer look (4 Nov, his ask: "if they click on a project, i want it to expand it so they can see more of it and then
  have a placcard on the side ... describing it well. then ... have the live link if they click on the thing once they
  expand it").** A click on a work's picture or plaque grows its frame out of the wall (FLIP) into a room of its own
  (`.mx`, site.js MUSEUM, appended inside `main` so the placard's Film links reach the viewer): the frame large under its
  lamp, a cream museum placard beside it (below it under 1100px), "the Museum of Adrian" top left, × and ‹ name / name ›
  with "n of 8" at the foot (arrow keys too; Esc, Back, × or a click on the bare wall closes, and the frame flies back).
  There **the picture is the live link** (`data-href`), with a pen note under the frame, "click it to open the live site!"
  ("tap" on touch; SafeJew and eDNAtlas "live map", Ledger "live demo", Citadel "visit Terminal"), and a "Visit
  host/path" band on hover. The placard is built from the wall label (title, year, medium, credit, links) plus the
  figure's hidden `div.xd` (a lead, How it works, My part; Safe Routes' third heading is Why I built it; an `.xd .cr` or
  `.xd .lk` replaces the wall's). The `.xd` text is first person, from the old big view's `D` and the wall labels; keep the
  two in step. Hivemind and Monte play their films muted in the frame (`data-video`, Hivemind from 29 s, `data-t`), with
  "Film" in the links for sound; Ledger's receipt prints again; Citadel shows the whole replay viewer (`data-img`,
  `data-ar`), and its wall picture now links to Terminal (it was a photo-viewer button). The sign has a second note on the
  left, "pick any work for a closer look!" (`.sg-h`). Ctrl/cmd-click on the wall still opens the site; no JS: plain links.
  **A white gallery since 4 Nov** (Adrian: "how can we make the museum look better and flow better with my website ...
  should we change the cream backdrop?"; he picked **B** of `_mock/museum-options.png`, mocks `_mock/mus-a|b|c.html`, over A
  a navy room and C an edge-to-edge crimson room). The page's warm white stays; the museum has no wall of its own: the
  frames hang on the page with soft warm lamp light and lighter shadows, the sign's panel is warm white with the title in
  navy, the sign's notes and the closer look's pen note are ballpoint blue, and the wall labels are white cards with a
  hairline. The closer look is the same warm white (`#f4f1ea`). **Wall labels are short since the same day**: title, year,
  medium, one line on what it is, the credit and the links; everything else lives in the placard (`.xd`). Notes above
  about the crimson wall (`#5c1f24`) are history.
  **The museum's name is in Cinzel since 4 Nov** (his ask, "change the title font of museum of adrian, give me a bunch of
  options"; he picked **E** of fourteen in `_mock/sign-fonts.html` / `.png`, over his pen, four Latin Modern cuts, Garamond,
  Didones, a script and Art Deco faces): carved Roman capitals, weight 600, self-hosted as `fonts/cinzel-600.woff2` (Latin,
  from Google Fonts, OFL). It sets the sign's title (`.sg-t`, navy, no longer `.pen`) and the closer look's corner label
  (`.mx-hd`). It is the third face on the page, for the museum's name only; everything else stays Latin Modern and the pen.
  **Plaques (4 Nov, his ask):** Hivemind "1st place, SEPHacks", Monte "1st place, TrojanHacks"; the labels and placards
  under them keep the track (Lemma's agent-monitoring track; Finance track), so neither reads as the overall prize.
- **Pen underlines on the most impressive things (3 Nov, his ask: "make it clear the most impressive things, underline
  them or make them in the annotated font").** `span.hl`: a hand-drawn ballpoint-blue stroke (SVG background) that draws
  itself under the phrase once it's on screen (site.js NOTES & TOUCHES adds `.on`; no JS or reduced motion: just there).
  Fifteen in all (the intro's four became handwriting on 3 Nov, late; see the About intro): in the intro "sole-author paper was accepted", "Best Paper Finalist", "won prizes at four hackathons",
  "6th for Team USA"; one per wall label's credit line (district elective, Teen Innovation Grant, Winner of Lemma's track,
  1st place ×3, 3rd place internationally, top 8 of 45 teams), in ink; and Research's "Best Paper Finalist", "Sole author"
  and "Published". Keep it to one per item. The wall label's block spans are `.wl>span` so an inner `.hl` stays inline.
- **The museum wall in colour (3 Nov, his ask: "cool interactive shit with their logos on top ... a little more colorful").**
  Each figure carries `--b`, the project's colour (AIML-LI #0a6a9a, SafeJew #1d4f92, Hivemind #e5484d, Monte #2f45ff, Ledger
  #1b4dff, eDNAtlas #1f8a8a, Safe Routes #dc7426, Citadel #2bb3a8): its logo sits in a white medallion (`a.md`, a link to the
  project's site; Citadel's to About Terminal) pinned over the frame's top-left corner, ringed in that colour, and the wall
  label has a top rule in it. eDNAtlas (no logo) gets a drawn double helix, Citadel a dark tile with a teal "__" for
  dunderscore. Hover: the frame tilts toward the cursor (site.js sets `--rx`/`--ry`) and lifts, the spotlight brightens and
  the medallion grows a touch (it spun once until Adrian: "i dont like that the logo spins"). Reduced motion: none of it.
  **Wall labels rewritten the same evening** ("the descriptions could be better"): medium, then what it does, his part and
  the numbers in two sentences, then a plain credit line (the museum puns, "Gift of" / "On loan to", are gone). Ledger's
  role keeps its fixed wording.
- **The top photos are polaroids since 5 Nov** (Adrian: "maybe there is a fancier way to do the photos?"; he picked **C** of
  `_mock/photo-options.png` over small gold frames, overlapping prints and arched windows): white borders, the outer two a
  little crooked, straightening on hover, and each photo's note written on its bottom in the pen (`span.pc`: "hi! that's me",
  "Team USA, Pan-Ams in Bogotá", "YC Startup School"). The three margin notes below are gone from site.js NOTES; the notes
  that remain are Lemma's, Curated to Win's and the clip's. The same day ("i feel like there is a lot of blue now"; his pick
  **D** of `_mock/ink-options.png`, over pencil, red pen and sepia) the About paragraph's handwritten phrases (`.hw`) went
  to black ink: the ballpoint blue is now only in notes, captions, doodles and pen underlines. History follows.
- **All three top photos are annotated (3 Nov, his ask: "annotate all 3 of the top photos when i land").** "hi! that's me"
  (left margin, headshot), "fencing for Team USA at the Pan‑American Championships in Bogotá" (under the middle photo: a
  new note side, `s:'b'`, centred below its target with the arrow curving up; the hyphen is non-breaking) and "at Y
  Combinator's Startup School" (right margin). These three carry `now:1`: they appear one after another as soon as the
  intro lifts, not when scrolled to. At 1180px+ the photos get 44px more room below for the middle note.
- **Section-title doodles (3 Nov, later).** One pen drawing after every h2 (`svg.doo`, 64x40, `#2457c5`), each about him:
  Experience a laptop with a rising chart and coffee; Research a paper being written with a pencil (he asked for a writing
  utensil instead of the first round's prize ribbon); Projects the Hivemind bee on a dotted loop (it bobs); Fencing him
  mid-lunge in a mask; Honors a podium; Outside school a tent under the Sierra; What's next a signpost, "CS" one way and
  "econ" the other (his ask: "something else" than the first round's grad cap); Contact an LA palm and a paper plane. He
  liked fencing, outside school, projects and contact as they were. Each draws itself in once its title is on screen
  (site.js NOTES & TOUCHES; `html.js` is set by a one-line script in the head so they don't flash in whole) and wiggles on
  hover. Not `.dd`: that class is the receipt's double rule. Paths live in the scratch script `ship_museum.py` /
  `make_titles2.py` (session scratchpad) and inline in index.html.
- **What's next, rewritten (3 Nov, later; his "the actual content of the whats next section could use a little work").**
  It opens with **Coming up**, a dated list: "Right now: finishing my college applications, between fencing practices"
  (his ask, the same evening; drop it once his applications are in), Nov. 10 Curated to Win at ARRSI (virtual), Dec. 2 NCSS panel, Dec. 17 IEEE
  BigData in Phoenix, Feb. 6, 2027 the LA Student AI Summit at LACES, Summer 2027 Lemma. **Reword or drop each line once its
  date passes** (and the same lines in llms.txt). Then **In college**, his fields in his words (3 Nov, late): **computer
  science, data science, applied math, economics and quantitative finance**, then research in them and **becoming a
  founder** (the signpost doodle points two ways: "research" and "founder"), with economics' reason from his Alliance
  work (the engine showed which startups drew which investors but never why; paraphrased from his MIT essay's idea, not its
  sentences), the Safe Routes biased-data problem, and fencing plus coaching.
  **Rewritten plain on 4 Nov** (his ask: "the content of the in college section is good, but there is a lot of slop ... writing"):
  same content, four short paragraphs, no colon reveals or closing flourishes ("sits there", "the one I kept asking", "comes with
  me" are gone); "start a company" for becoming a founder; "Three of my papers are about evaluating language models".
- **Not carried over:** typed questions and their KB, Surprise me, the welcome notes, the canvas (BIG VIEW), the highlight
  cards, the handwritten quotes (his lines are now plain sentences in Research, Projects, Fencing and Next). Their code
  still sits in site.js and skips itself.

## Homepage redesign (28 Oct 2026; the chat, history)
Adrian rejected the paper-page, newspaper, LaTeX-editor, contents-page and "bubbly" sidebar takes ("mid... AI slop"),
then asked to emulate **Fuser** (fuser.studio) "to make it more unique", **but not its black background**: Fuser's
structure in his warm white + navy. He reviewed it as a private artifact mock (`_mock/landing6.html`) and said push it,
with "a lot of updates" still to come. What shipped:
- **Fonts:** Latin Modern (`'LM Roman'`) for display and titles, **Geist** (Google Fonts) for reading, nav and buttons
  ("some of the fonts are kinda mid"), Plex Mono only in the prompt and small meta.
- **Kept on his word:** the swarm intro ("i like the loading page"), the MIT "In active recruitment" bar with the Full
  USA Fencing record button (back from #142: "add back the mit stuff"), the Fencing section's own content (ranks, A26
  line, all results, both photos) and the three bouts as inline players ("keep the fencing videos").
- **Top:** a floating rounded nav (About, Experience, Research, Work, Fencing, Achievements, Résumé). The Fuser
  announcement bar went the same evening ("delete this").
- **No emoji and no pills anywhere** (Adrian, 28 Oct: "i dont like any weird ass emojis and bubble stuff"): no ✦ or ★,
  buttons are 8px-radius rectangles (`.btn`, `.btn.solid`), statuses are plain navy text.
- **The whole homepage is the chat since 29 Oct (evening)** (Adrian, the day the chat hero shipped: "what if it is like only
  the chatgpt. it doenst make sense for it do be both. jksut have eveyrt seciton be a par tof the chatgpt"). There is no
  nav, logo strip band, section list or footer any more: the page is one full-screen `section.cg#top` (body doesn't
  scroll; the thread does). **Every section is a conversation** (`article.cg-conv[data-conv]`) in the sidebar's Chats:
  About me ("Who are you?"), Internships ("Where have you interned?"), Research · 5 papers, What I've built, Team USA
  épée, Honors ("What else stands out?"), Contact. Each is the visitor's question in a bubble, then the answer: an
  opening line (`.cg-say`, streamed word by word; About's are his own three paragraphs), then the section's **own
  markup, unchanged, with its old id** (`.cg-blk#about`, `#experience`, `#papers`, `#work`, `#fencing`, `#record`,
  `#contact`, and inside them `#rs-t*`, `#case-*`, `#xp-*`, `#bouts`), then follow-up chips and copy/thumbs/again icons.
  The logo strip sits at the end of About under "Interned, published and selected at"; Contact's card lost its "Let's
  talk" column (the lead line says it). After the intro, "Who are you?" types itself in and About plays (Thinking, then
  the blocks build in, list items staggered); every other conversation plays the first time it is opened, from the
  sidebar, the "Adrian ⌄" menu (now "Ask about"), the chips, the logo or the account chip. New chat goes back to the
  empty screen. **Links to an old id open its conversation and scroll to it** (in-page `#…` links, a landing hash like
  `/#rs-t2`, and the ⌘K palette through `window.cgOpen`), so llms.txt, the sitemap and old links still work. Typed
  questions: contact words open Contact; a project or paper by name gets a short reply card from the big view's `D`
  (it appends to the open conversation); a topic opens its conversation; anything else gets "I can answer…" with chips.
  Without JS every conversation shows, one after another (the static `chatting` class). Inside an answer the sections
  are compacted to the 820px column and speak Geist (`.cg-a{--serif:var(--sans)}`); `.cg .btn` restores the button style
  that the chat's button reset would strip. Styles at the end of home.css; site.js CHAT SITE (the CHAT HERO script is
  gone). The section notes below still hold for content and wording; their layout notes are history.
  **No line under the composer** (Adrian, 29 Oct: remove the "© 2026 Adrian Erlikhman · Los Angeles · every answer here
  is my own work" line). He is now going through the conversations one at a time.
  **Third person and typed answers (29 Oct, later).** Adrian: "be like Adrian is this, right, switch the tense. maybe it
  should have photos". The chat now speaks about him: the questions are "Who is Adrian?", "Where has he interned?", "What
  has he built?", "Does he really fence for Team USA?", "How can I reach him?"; the sidebar says About Adrian and What
  he's built; About is his three paragraphs turned to "Adrian is... He builds..." (since 1 Nov, his pick of three takes in `_mock/about.html`: **take B**, each paragraph naming the work: SafeJew, Safe Routes and AIML-LI; both papers with their results; the four internships by kind; épée for Team USA and No. 49 among U.S. juniors; his eating/puzzles/outdoors/napping line kept), under a ChatGPT-style photo grid
  (`.cg-imgs`; since 30 Oct, his ask, "i like the fencing. then headshot, maybe the YC. choose two more good ones. the
  climbing photo is fine": the Pan-Ams lunge large, then the headshot, the YC sign, the podium with his medal, climbing;
  cycling is out; a click opens `.cg-lb`; since 2 Nov three close crops in a row, see the admissions pass). Internships are in the third person since 30 Oct (see the refine pass). **"Type literally anything"**: he
  chose written answers over a live AI model. site.js `KB` holds ~90 answers in the third person, every fact from
  llms.txt or the page (GPA, SAT, APs and dual enrollment, school, age not listed, hobbies with photos, brother, JSU,
  fields, MIT, a summary, what's next, each internship, each paper and project with a card that opens the big view, the
  paper list, co-authors, skills, hackathons, rankings, rating, Team USA, club, results, YC, leadership, contact, "is
  this AI" (no model, written ahead of time), greetings). Scoring: weight 3 for a fact, 2 for a whole topic (which opens
  its conversation instead), ties to the earlier entry; under 2 it says it doesn't have that one and gives his email.
  A question typed on the empty screen starts its own thread (`#c-ask`, cleared by New chat); typed inside a
  conversation it follows on there. Add an answer rather than stretching a pattern, and run a batch of questions
  through `best(norm(q))` in node after any change: "about" contains "bout", "leaderboard" contains "leader".
  **Honors and Fencing (30 Oct).** He asked for both to change ("you just copied the page, make it a little better
  integrated") and picked from `_mock/hf.html`: **Honors A**, one ranked table (`.cg-tb.cg-hon`: honor with its mark,
  result in navy, how selective; most selective first; rows stack on phones; National Merit has no mark, its lamp reads
  as a black bar), over sections, cards and a spotlight; **Fencing A**, one answer (a lead with Pan-Ams 6th, A26, MIT and
  the club; `.cg-media` with the six-second touch looping large and the two photos; "Where he ranks" as a table; all ten
  results as a list; "Watch him fence" (`#bouts`) as three video cards, `[data-video]`, that play in the photo viewer
  with sound; a fencingtracker source chip and an MIT badge), over a three-question back-and-forth.
  **Underlines (30 Oct, "way too many underlines in the research section ... literally everything"):** the chat
  underlines links, and a paper row is one big link, so every line of it was underlined. Links that wrap a whole row
  or card (`.pl`, `.wg`, `.tm`, `.cc`, `.cg-vids`, `.cg-src`, `.btn`) now carry none; only links inside a sentence do.
  **Research (30 Oct, later; Adrian: "like when you clicked on the research in the older version of the site. it should
  allow them to open the whole paper and the format you have it in is sucky ... dont say 5 papers, just say research").**
  The sidebar and the "Adrian" menu say just "Research". The answer is the big view's layout inline, all five papers in a
  column (he dislikes clicking to see the next one, 28 Oct): `.cg-pp` panels with the first page on the navy dot grid
  and, in Latin Modern, the title, venue, the result over its venue with the navy rule, the question-and-answer
  sentence, How, Authors and the buttons. Ids `#rs-t1..5` are on the panels. **The words are site.js BIG VIEW `D`'s**:
  the panels are static HTML built from `D` by a scratch script (dump `D` with node, write `.cg-pps`), so edit `D` and
  the panel together. "Read the paper" and the first page open **the whole PDF in `.cg-rd`**, a reader over the page
  using the browser's own PDF viewer (title, "Open in a new tab", ×, Esc); it takes every `/papers/*.pdf` link,
  including the big view's. Under 760px, where `navigator.pdfViewerEnabled` is false, or on ctrl/cmd-click, the PDF
  opens in a new tab instead. Whose Line has no hosted PDF (arXiv forthcoming), so its page and button go to the
  repo. Headless Chrome can't paint a PDF inside a frame: test the reader's state, not its pixels.
  **Since the same night Research is a list** (Adrian on those panels: "looks like booty"; he picked **A of three**,
  `_mock/rs.html?rtake=a|b|c`, over B, cards like the builds, and C, the panels restyled). One bordered list in the
  chat's Geist (`.rl`, `.rl-r`): per paper the first page, the result in navy and its venue, the title, the finding
  (`D.t`) and the authors, so all five read without a click. A row opens the paper in the canvas (BIG VIEW, as builds
  do; the row gets a dark left bar): full title, result, finding, How, Authors, "Read the paper" into `.cg-rd`. Rows
  keep `#rs-t1..5`; without JS a row opens the PDF (Whose Line: the repo); the reader leaves `[data-dv]` rows to the
  canvas. The answer opens "Five papers: a Best Paper Finalist at IEEE BigData, a sole-author paper at an AACL-IJCNLP
  workshop, one published in a student journal, one in revision at another, and a preprint." (1 Nov) Rows are still written from `D` by a
  scratch script (node evals `D`, Python writes `.rl`): change `D`, then the row. The `.cg-pp` notes above are history.
  **Since later that night Research is question-first cards** (Adrian on the list: "hard to read each paper"; of
  three more takes, D chat answer, E question first, F result first, he said "more like e, but do the actual questions
  and make the shit really nice"). One card per paper (`.rqs`, `.rq`): the venue's mark (IEEE, AACL-IJCNLP, OJSS's O;
  JHSS's is muddy at 17px and Whose Line has none), the result in navy, the venue on its own line, the full title, a
  grey line with co-authors and scale, the first page at the right (opens the PDF), then **the paper's own research
  questions**, numbered, each answered verdict first in bold ("Yes.", "Partly.", "No decline found"), then the buttons.
  LangLLM's six are its RQ1-RQ6 (intro) answered from its RQ summary table; Curated to Win, Whose Line, the portfolio
  paper and Legatum have three or four each, taken from their abstracts and introductions, with their own numbers.
  The questions live only in index.html (not in `D`); when a paper changes, update the card, `D` and llms.txt. Ids
  `#rs-t1..5` are on the cards; a paper opens in the canvas only from a typed question now. The `.rl` notes are history.
  **Since 30 Oct (late) Research asks which paper** (Adrian: "ask which paper they want to see, give them the five
  options. and then present it ... akin to how chat would do it, with the options to open the paper"). The answer ends
  "Which one do you want to see?" over a list of five (`.pk`: first page, full title, a plain question, result · venue).
  A pick asks for it as the visitor's next question ("Tell me about Curated to Win") and the chat answers in its own
  style (`.pa`): result and venue, title, authors, a plain-language paragraph, "What the paper asks" with the same
  research questions as a numbered list, then the paper and its code as file tiles (`.pa-f`; the PDF opens in the reader;
  Whose Line's PDF tile is a dashed "coming soon", marked `[EDIT]`), then the other four papers as chips. The answers
  wait in `.pas` (hidden with JS) and are moved into the thread when picked (site.js CHAT SITE `pickPaper`), so
  `#rs-t1..5` stay unique and a link to one picks it at once; picked twice, the thread scrolls back. Without JS all five
  show under the list. The `.rq` card notes above are history; the questions and numbers carried over unchanged.
- **The hero is a chat app since 29 Oct** (Adrian: "make the landing page look exactly like chatgpt. so when they type in
  the stuff it is like chatgpt"; on the mock, `_mock/chat.html`: "this is really cool ... this is the way to go"). The first
  screen (`section.cg#top`, full viewport, before the site nav, which now sticks once you scroll past it) is ChatGPT's
  layout: grey sidebar (New chat, Search chats, Résumé, six "chats", his photo and name as the account chip), "Adrian ⌄"
  as the model picker (a Jump-to menu of the sections), Email and Résumé pills, the empty screen "What do you want to
  know about Adrian?", the rounded "Ask anything" composer with a black send button, six suggestion chips, and under it
  "Every answer links to where it comes from. Scroll down for the whole site." **No OpenAI logo, name or marks**: his
  page mark and "Adrian" instead (a copy of their branding on an admissions site would read as a knockoff).
  site.js CHAT HERO: after the intro, it types six questions in turn (Who is Adrian? · What has Adrian built? · research
  · fencing · internships · What else stands out?), each with a "Thinking" shimmer, a word-by-word streamed answer
  (paragraphs, lists, three screenshot cards, a Sources row of pills to the sections, then copy/thumbs/again icons). It
  runs only while the hero is on screen and stops for good on any click, tap or keystroke, cutting off a reply mid-stream.
  Cards with a big view open it (`BIG.open`; BIG now exposes `D`). A typed question gets: contact for email/résumé words;
  else **a project or paper by name, built from the big view's own `D` entry** (hivemind, monte, citadel/dunderscore,
  ieee, curated, portfolio, legatum…); else a topic; else a short "I can answer…" with the six chips. Every answer uses
  facts already on the page; keep them in step with the sections and `D`. Phones: the sidebar slides out from ☰, cards
  scroll sideways. Under reduced motion answers appear at once and only the first runs. In headless Chrome the intro
  swarm never finishes (rAF), so test with `/#top`, which skips it. Styles `.cg-*` at the end of home.css. The old
  frames carousel (below) is gone, with its CSS and the HOME HERO script; its notes are history.
- **Hero (he chose "the og way" over five reworks, `_mock/landing8.html`):** a carousel of device frames (notched tab with
  three dots, side ports). **Every frame is his work** and the prompt box types **the problem it answers** ("Give a
  team's AI coding agents one shared memory." over Hivemind); mixed pictures (group photo, portrait, logos) didn't make
  sense to him. Seven frames: R.01, Hivemind, R.02, Monte (`img/cases/monte-home.webp`, the live site's hero), SafeJew,
  AIML-LI, Safe Routes. **No Ledger in the hero** (it stays a Selected work card). It cycles on its own, and since 28 Oct
  **a person can move it** ("let the person swipe"): swipe on a phone, drag with a mouse, ‹ › buttons, clickable dots,
  arrow keys, or a click on a side frame; the new problem **types in** then too, never just appears (his ask), and the
  cycle resumes 8 s after it finishes. **A click on the middle frame, or Open, opens the
  big view.** Data in site.js HOME HERO.
  **Captions under the prompt (`r`, 28 Oct, Adrian: "i dont like these ones. make them better"):** one pattern for all
  seven, the result in bold, then where: *Best Paper Finalist · IEEE BigData 2026*, *Won Lemma’s agent track · SEPHacks
  2026*, *Accepted, sole author · ARRSI @ AACL-IJCNLP*, *1st, Finance track · TrojanHacks 2026*, *1,300+ incidents
  mapped · JFEDLA-funded*, *Piloting with LAUSD · 500+ at the summit*, *3rd internationally · Code for Transportation*.
  No "Research" category label (copy rule). Markup is `<b>result</b><span class="d"> · </span><span class="v">where</span>`;
  at <=860px the bold sits on its own line and the dot hides, so the venue never splits mid-name.
  **Font (same day, he picked D of four):** LaTeX serif (`--serif`), the result upright bold navy, the venue in italic
  grey, 15px (13px on phones). Geist there was what he didn't like ("i dont like the font").
  **The hero has no sentence under the headline and the section titles have no side notes** (Adrian, 28 Oct: "delete
  all of the weird middle descriptions"; he picked those two from four options and kept the Selected work card lines).
- **Builds open in a canvas since 30 Oct** (Adrian on the popup below: "i dont like the format once you click on it";
  he picked **A of three takes**, `_mock/bv.html?take=a|b|c`, over B, the project as the next answer in the thread, and
  C, a tidier popup). `#dv` is now `aside.cv`: a panel on the right, as ChatGPT's canvas does. Above 1000px the sidebar
  folds away and the chat keeps the left (`.cg.cv-on`), with the clicked card outlined (`.cv-src`); at 1000px and below
  it covers the screen. Top bar: mark, name, meta, the first link as a solid button, ×. Body: the live site or film in a
  browser window (Ledger's receipt prints there), the result in navy over its venue, one sentence, then How it works and
  His part as two rows, then the other links. All Geist, no serif, no dot grid. Esc or × closes it; so does moving to
  another conversation or New chat. A paper named in a typed question opens its Research panel instead (`.cg-pp`, which
  still uses the `.dv-*` rules below). `D` speaks in the third person now ("His part", "He built the LA gazetteer",
  Safe Routes' "His friends are in that number"). The Selected work opening line is "Three of these won at hackathons
  this fall, and one placed 3rd internationally." (it replaced "Six things people use...", which he disliked), and the
  Citadel tile says "He and two teammates wrote it". The notes below describe the popup this replaced.
  **Copy, later the same day** (Adrian: "make the proejct descirptions mroe impressive", the look stays): each build
  leads with scale and outcome, all from the résumés and project notes: Hivemind works in Claude Code, Cursor, Codex
  and three other tools, eval 36/36 vs 14/36 and a 15/36 placebo; Monte prices each card net of fees and interest,
  29 cards, 36 tests; SafeJew 1,394 incidents (800 LA + 594 campus), distributed through JFEDLA's Community Security
  Initiative; AIML-LI's LAUSD path to the Chief Academic and Chief Information Officers, the summit's keynotes, the
  NCSS and podcast invites; Ledger's 18 programs across three levels of government, 24 test records with no false
  passes, twelve hours; Safe Routes to all 668 LAUSD schools over LA Metro's 5,395 stops. The answer opens "Hivemind
  and Monte won at two USC hackathons on the same weekend, Ledger won VISION HACK: South LA, and Safe Routes placed
  3rd internationally." Not used, from his college apps: the FBI/LAPD/ADL work on SafeJew, Lemma's internships, a16z
  and the ex-Uber judge on Monte, Safe Routes' mentor, the Mayor's Office showcase. Ask before adding them.
  **Refine pass (30 Oct, late), his notes on each conversation:** (1) **Clicks no longer jump to the top.** Every
  `article.cg-conv` carries `data-conv`, so the click handler's `closest('[data-conv]')` matched the article itself: any
  click in an answer reopened it at scrollTop 0 and blocked its links (Code + data, the copy and thumbs icons, typed
  answers' cards). It now matches `[data-conv]:not(.cg-conv)`, and the #link handler skips clicks already handled.
  (2) **SafeJew says who funds it:** its card's result line is "Funded by a JFEDLA Teen Innovation Grant", the canvas
  leads with it, and the opening line adds "SafeJew, his live map of antisemitic incidents, is funded by the Jewish
  Federation of Greater Los Angeles (JFEDLA)." (3) **Every build has its links under the card** (`.wc` > `.wcard` + `.wl`:
  Live site / Live map / Live demo, Devpost, Film, Write-up, Code, as in `D`); the card itself still opens the canvas.
  Citadel's panel adds About Terminal beside More. (4) **The résumé picker** (`#cvMenu`) wears the chat's menu style
  (white, 16px radius, Geist, "Résumé" header); it was the old mono caps ("the resume tab has a different font").
  (5) **"Tell me more about his work"** is a suggestion chip (`data-ask`, typed as the visitor's question) on the empty
  screen and under About; its KB answer gives research, building and internships, each linked. (6) **Internships in
  the third person**, plain for admissions readers: Firstness explained in a sentence, Kiddom's 0.87 F1 glossed "(1.0 is
  perfect)", Fjor's "machine-learning models" and "investment memos for the partners' decisions", Alliance as "this
  nonprofit for Southern California's startups". (7) **"What's his favorite…"** (his "what is his favorite [blank]") is a
  chip (`data-fill`) that types "What's his favorite " into the composer for the visitor to finish; on the empty screen
  and under About. His favorites, in his words (30 Oct): food "soviet food from grandma", movie *Good Will Hunting*,
  music Rachmaninoff ("specifically musical moment #6", i.e. Moment Musical No. 6) and Chopin's "Revolutionary" Étude,
  class "Math and CS, but logic is my fav", place "my bed or anywhere in nature"; **book: skip** (none, on his word).
  KB has one answer each, plus a list for any other favorite ("favorite color") ending in his email; "favorite sport",
  "paper" or "project" still open their conversations. Piano: the long résumé lists MTAC piano, so since 1 Nov KB answers it from there. (8) Typed answers leave blank room under the newest turn (`.cg-sp`) so its question sits at the top while
  it builds, then shrink it to fit.
  **Admissions pass (31 Oct; Adrian: "how else can we refine the site for an AO", then yes to the first idea).**
  (1) **About's highlights** (`.cg-hl`): one bordered row of four under the photos, before his paragraphs, each a link to
  its conversation. **Since 1 Nov (his pick A of three, `_mock/about2.html`; "not the inherently most impressive"):** Best
  Paper Finalist / IEEE BigData 2026, 12 of 130 (`#rs-t1`); Sole-author paper / accepted at an AACL-IJCNLP workshop
  (`#rs-t2`); Team USA épée / 6th at the Cadet Pan-Ams (`#fencing`); AI course for LAUSD / headed toward a district
  elective (`#case-aimlli`). **Then, the same evening, his words:** Sole-author paper / "At a PhD-level venue: an
  AACL-IJCNLP workshop" (not "conference": it's a workshop at one); Team USA fencer (not "épée"); 4× hackathon winner /
  Two at USC in one weekend (`#work`); AI course for LAUSD. Best Paper Finalist came off the row on his word. **About's
  photos since 2 Nov** ("the photos are not great"; he picked **B, three across**, of `_mock/photos.html`, over A, two
  big, and C, four squares): one row of one height, desktop and phone alike (`.cg-imgs.ph`; `.p` 3:4, `.w` 4:3): the
  headshot, the Pan-Ams lunge, the YC sign, as close crops in `img/about/` (`hs-portrait`, `lunge-wide`, `yc-portrait`
  .webp). The originals are only 800px, so no crop can be sharper than that; ask him for full-size photos. A click opens
  the whole original (`data-full` on the button; the lightbox reads it first). The podium and climbing came off About
  (climbing is in Off the laptop). The per-photo crops of 1 Nov (`.hs`, `.yc`, `.lunge`...) are history. The original four, now history: Best Paper Finalist / IEEE BigData 2026 (`#rs-t1`, picks the paper), Team USA épée / 6th, Cadet
  Pan-Ams (`#fencing`), National Merit / Semifinalist (`#record`), 4 hackathon wins / and a 3rd internationally (`#work`;
  TrojanHacks, SEPHacks, VISION HACK, Decode the Ocean, plus Safe Routes' 3rd). 2×2 on phones. Keep it in step with
  those conversations. (2) **"The 30-second version"** is the first chip on the empty screen (`data-ask`, the KB
  summary). (3) **The intro is ~2 s, not ~4**: the name forms by 1.1 s, bursts at 1.7 s and is gone by 2.5 s (was
  1.8 / 3.1 / 4.1), and "Who is Adrian?" starts typing 0.4 s after the page unlocks (was 0.7). The swarm itself is
  unchanged ("i like the loading page"). (4) KB fixes found by ~50 admissions-style questions: "econ" matched inside
  "second" (finance now needs `\becon`); class rank has its own answer (not listed; gives the GPA) instead of the
  fencing ranking; "spike", "what makes him different" and "30-second" go to the summary; "did AI write these" to
  the no-AI answer; "started a company" to the co-founder list. (5) The Contact email scales on phones
  (`clamp(16px,4.9vw,24px)`) and can only break at the @. Ideas offered and not yet done: say visibly that no AI writes
  the answers (he removed the composer line on 29 Oct), a "why he does this" chat in his own words, his own lines for
  college plans, a challenge and summers, past tense and photos after 10 Nov, 2 Dec and 17 Dec, and outside proof
  links (BigData program, Devpost winners, ARRSI accepted list) once posted.
- **Off the laptop and Surprise me (1 Nov).** Adrian brought a ChatGPT-written "AdrianGPT" prompt and asked what to keep.
  Settled: the name stays "Adrian" (no "GPT": nothing here is a model, GPT is OpenAI's, and "[Name]GPT" is a common
  gimmick), and the site stays one chat (no second scrolling site). He kept three ideas from `_mock/beyond.html`:
  (1) **Off the laptop**, a chat after Team USA épée ("What does he do for fun?", `#c-life`, `#life`): five outdoor photos,
  Outside, Piano (MTAC, from the long résumé), Puzzles (Games Unlimited), his favorites as a table (his 30 Oct words, no
  book), Family (Ryan as co-author). Typed hobby questions open it (KB weight 4, so "outside of school" beats the school
  answer). (2) **Surprise me**, a chip on the empty screen, under About and under Off the laptop (`data-surprise`; typed
  "fun fact" too): one of twelve facts in site.js `SUR`, shuffled with no repeats, each with "Another one"; keep them in
  step with the facts they quote. (3) A no-AI line: he picked C (under each answer) of three placements, then asked
  instead for **a short welcome walkthrough on landing** ("this is how my shit works, welcome ... short and condensed"),
  which is to carry the no-AI statement; line C did not ship. A card, a spotlight tour and a chat message
  (`_mock/welcome.html`) were "hella chatted"; he asked for it "annotated like we annotated stuff in hivemind and monte ...
  cute and not AI slop", and shipped `_mock/welcome2.html` **in honey** (`#b9771a`, the old Hivemind note's colour, over
  navy). **The welcome:** on a first visit, before "Who is Adrian?" plays, hand-written notes in Shantell Sans (Google
  Fonts, `INFM` 100 / `BNCE` 30 as on the Hivemind site) sit on the real empty screen, each pencil arrow drawing itself in:
  "my life, sorted into chats" (to the chat list; on phones to ☰, "(they live in here)"), "or ask anything! even my favorite
  movie" (to the composer), "stuck? try one of these" (to the suggestions, desktop only), "p.s. no AI in here. every answer
  is pre-written" (squiggle under "no AI"), and an "ok, let's go →" box. **They stay up until a real action** (since the
  same day, "the shit goes away too quickly"): the button, Esc, or a click on a chat, chip, composer or the sidebar, which
  goes through; clicks on empty page and other keys do nothing. They fade out over .5 s. **Ink: ballpoint blue** (`#2457c5`;
  quotes `#1f4aa6`), his pick from `_mock/inks.html` over red pen, pencil, navy, green and the first honey. On phones the suggestions hide while the notes are up. **Shown on every visit to the plain
  address** (it was once per visitor until Adrian, the same day: "if you load it just like this, it doesn't show the
  annotations. fix this"), never on a deep link. Positions are computed from the real elements (site.js CHAT SITE, `welcome`),
  so check 1440, 1280, 1024 and two phone sizes after moving anything on the empty screen.
  **More personal (same day, his ask; `_mock/welcome3.html`):** his headshot as a taped polaroid, "hi, i'm adrian!", drops
  in first at the top right; the composer note reads "or ask me anything! my épée rating, my favorite movie…"; where there's
  room left of "The 30-second version" chip, "short on time? start here" points at it (else "stuck? try one of these");
  the button says "ok, show me around →".
- **Content pass (1 Nov; Adrian picked 1, 3, 4, 5 of six ideas: his whys, Off the laptop specifics, what's next, outside
  proof).** Sources: his "MIT Interview Master Prep" doc (Drive), whose spoken lines are quoted as his words, and his "UC
  Essays" doc, **paraphrased only** (those essays go to UC readers; never copy a sentence of them onto the site, since a
  public copy could get flagged as the essay's source). His quotes show as `.cg-q`: Shantell Sans in a darker shade of the
  notes' ink (`#1f4aa6` since the blue switch), signed "— Adrian": Research ("AI models now grade other AI models' work…"), What he's built
  ("My default is to start before I feel ready…"), fencing ("Fencing taught me to go after hard things…") and What's next
  ("I learn by building…"). What he's built ends with **Why he built them** (SafeJew, AIML-LI, Safe Routes). Fencing adds
  since age nine, ~22 hours a week, and **The bout he remembers** (the 14–14 bout, box breathing). Off the laptop adds the
  backpacking states, self-taught surfing, his morning puzzles, the nap experiments (45 minutes), **A typical day**, his
  grandparents' card games (Klaberjass, Preferans) and Ryan's Valentine's story. **What's next** is a new chat after Honors
  (`#c-next`, `#next`): CS and economics, the biased-crime-data problem from Safe Routes, fencing in college; no school
  named. KB answers "why SafeJew/AIML-LI/Safe Routes/the research", college plans (open What's next), a typical day, card
  games and how long he has fenced; Surprise me has 16 facts. llms.txt gained What's next and Off the laptop. **Added
  the same day on his "Add them"** (worded from his coach brag sheet): SafeJew's data straight from the FBI, LAPD and ADL
  (Why he built them, the canvas's His part, KB); **the paid summer internship at Lemma, a Y Combinator startup in San
  Francisco, that came with Hivemind's SEPHacks win** (work opening line, a line under Internships, What's next "Next
  summer", the canvas, KB, llms.txt; not on the résumés yet); **coaching**: beginner classes at LAIFC and his 11-year-old
  brother at the club and tournaments (fencing "He coaches, too", KB); LAUSD's educators calling his first AIML-LI version
  too technical, rebuilt with teachers. Still not used: the URTC rejection (idea 2, not picked), Homo Deus (he said no
  book). Later the same day he gave the dish, **borscht and pelmeni** (favorites table, Family, KB, Surprise me), and OK'd **SafeJew's UCLA work** ("He's now working with UCLA to expand it" on the card, the canvas and llms.txt).
  **Outside proof (idea 5), same day:** a search agent loaded every candidate page. Linked: SafeJew's **Grant** button
  (card and canvas) to JFEDLA's `jewishla.org/tig-past-projects/` ("Adrian E. & Yonatan Z. – SafeJew / 10th Grade, LACES",
  2024-2025 cohort); Safe Routes' **Results** button to `youngcoderssphere.org/competition-winners`; the Honors NCSS row's
  "Student panel on AI" to the session on `eventee.com/e/ncss-2026-28032` (no student names listed). Monte's Devpost page
  now shows "WINNER Best Project in Finance" (the site says "1st place, Finance"; same prize, Devpost's name). Not public
  yet, recheck later: the BigData HSS accepted list and finalists (its program says "TBD"; the symposium's own award names
  are "Outstanding Paper / Runner-Up / Rising Star", so ask how "Best Paper Finalist" was worded in his email if it ever
  matters), ARRSI's accepted papers, the SEPHacks and VISION HACK Devpost winners, Decode the Ocean, Citadel Terminal.
- **Big view (`#dv`, site.js BIG VIEW), second take (28 Oct, late):** Adrian called the stacked version (problem bar,
  three numbers, big screenshot, columns) "lame" and asked for it "more like i had it with the bubble version...
  interesting to look at, but not doing tm, a strong precise description, send to the website, highlight the
  achievement, show the technicality in a couple lines". So it is the bubble-era orientation: **media left** on a light
  navy dot grid (builds in a browser window whose address bar is the live site and links there; papers as the first page
  with a sheet behind it), **text right**: mark, name and a mono meta line; **the achievement** in navy serif bold over an
  italic venue, with a navy rule (the hero caption style); one precise sentence (papers: the question and its answer);
  **How it works** in two or three lines with the stack; My part (Why for Safe Routes, Authors for papers); a solid
  button to the site or PDF, then the rest. A square × closes it (8px radius, no pill). No numbers row, chart, columns
  or extras. All eleven fit one desktop screen (1440x900). Facts come from the first take (6cf89dc) and the old cards
  (d7a3a82); keep them in step. Ledger's My part keeps its fixed wording.
- **Citadel Terminal (29 Oct, his ask: "take screenshots from citadel's terminal ... make it hella tuff").** Terminal's site
  needs his GitHub sign-in, so he pasted two screenshots of its replay viewer (round 41, his bot **DUNDERSCORE4_2** in
  teal, team "Claude's Plan"): `img/terminal/viewer.webp` (the whole viewer) and `board.webp` (the board). **The bot is
  "dunderscore"**, as the game spells it; older notes said "dunerscore". It shows as a panel under the Selected work grid
  (`#case-citadel`), a hero frame (the board), and a big view (the viewer, shown whole, in the browser window). The
  Achievements cell opens the same big view.
- **Research titles and copy (29 Oct, second pass: "research descriptions still suck ... have the full titles"):** every
  paper shows its full official title (from the PDFs), and its description leads with the headline result in bold, then
  the scale (essays, models, judgments, simulations) and the recognition. Same titles in the big view and llms.txt.
- **Ledger is a receipt (29 Oct; Adrian: the dashboard screenshot "deadass looks horrendous... unAIslop it... a cool theme
  that is different from the rest").** He picked A (Receipt) of three takes in `_mock/ledger-themes.html` (B green-bar ledger
  paper, C LED window sign), then "too blue": the field is `#3355a8`, not Ledger's own `#1b4dff`. The tile (`.lgr`, `.rcp` in
  home.css) is static HTML: a receipt rising out of a printer slot with the SNAP check by category and NOT MET. The big view
  (site.js BIG VIEW, `LG`) prints the whole check line by line out of a printer, with Print again. Both are **test record 18**
  from Ledger's suite (a weekly order, Corner Stop Market, VWF-885502: dairy and protein 4/7, grains and produce 7/7), from the
  old walkthrough JSON (`git show 6abd0ac^:assets/ledger-walkthrough.json`); the printer says "Test record 18", and it shows
  the rule engine, not the vision model. Tile lines: "1st place, VISION HACK: South LA" / "Tracks a corner store's licenses
  and checks its stock for SNAP." `img/cases/ledger-dashboard.webp` is no longer used on the homepage.
- **Copy pass (29 Oct, "i dont like how you describe all of the stuff"):** Experience lines in the first person, saying
  for whom and with what result; each Research finding as a plain question or sentence a non-specialist gets, numbers
  kept. **Achievements** ("the bottom section sucks") is a 4×3 board of twelve honors, most selective first (National
  Merit, YC, Citadel, All-American, All-Academic, Decode the Ocean, NCSS, AP Scholar, 4.0/1520, SIFMA, JSU, STEMsters),
  each the honor in large serif, its name and one line, no list and no pills. **Contact** is a closing card: "Let's
  talk.", the email large, Email / Résumé / LinkedIn / GitHub buttons.
- **Sections (round 8, quiet), his order:** each has a plain serif title over a rule and a small count on the right.
  About (photo and **his own three paragraphs, 28 Oct**, no School / Interested-in rows: "dont need to add school";
  the research sentence was made "chill" at his ask) · Experience (**a plain list, no logos**: company, role, one
  sentence, dates; "no logos for the experience section. make it chill"; each company name is an underlined navy link
  with a small ↗ so it reads as a link, his ask) · Research (**a publication
  list**, all five, each opening the big view) · Selected work (six screenshots with plain text under them, his
  "selected work is good"; **a click opens the big view**, ctrl/cmd-click the live site) · Fencing ("fencing looks
  good") · Achievements (two columns of plain rows and one "Also" line) · Contact (email and three links). **Lemma is off
  the logo strip.** **The strip gained AACL-IJCNLP, OJSS and JHSS on 28 Oct** (JHSS came off on 1 Nov: in revision, not published) (his ask), after IEEE: `aacl.webp`
  (the "AACL-IJCNLP" wordmark cut from 2026.aaclnet.org's `aacl-2026-logo-v2.png`, no "2026", no skyline),
  `ojss-lockup.webp` (the full lockup from oxfordjss.org's Wix header; `ojss.webp` is the bare O used on R cards) and
  `jhss.webp` (jhss.scholasticahq.com's white-on-blue logo turned to ink). Sizes are balanced by class (`.w` 16px,
  `.w2`/`.w3` 32px). **About's text is Adrian's own (28 Oct, late)**, typos fixed only: "build software" links
  `#work`, "research" links `#papers`, the internships clause `#experience` and "fence épée for Team USA" `#fencing` (underlined navy, like Experience); "which one" became "which language model"
  because the sentence no longer names models before it. Old ids kept: `#papers`, `#record`, `#contact`, `#case-*`, `#rs-t1..5`, `#xp-*`, `#bouts`.
- **Off the homepage now (git history, last commit with them d7a3a82):** Ask adrian, the Off-the-laptop photo viewer,
  the Selected work hub and its popups (Hivemind film and Lemma panel, Monte tap demo and film), the achievements
  wall's panels, the research shelf, the footer piste game, the terminal and the math notes viewer. The two launch
  films are back inside the big view, so their JSON-LD VideoObjects and sitemap entries still match the page.
- Notes below about the homepage's layout are history unless they describe content or wording rules.

## Site structure (homepage `index.html`, rebuilt 21–22 Sept after a design review)
Hero · `[01]` About me (`about`, with the photos in `#offclock`) ·
`[02]` Experience · `[03]` Research (`papers`) · `[04]` Selected work (`work`) ·
`[05]` Fencing · `[06]` Achievements (`record`) · `[07]` Contact.
That order is **Adrian's**: his 22 Sept order, with Selected work moved up from
`[06]` on 15 Oct ("selected work should be higher"). The nav, the phone strip,
the rail and the ⌘K palette follow it.
- **Admissions pass (15 Oct 2026).** Adrian: the site "is going to be looked at by
  college admissions counselors", so it should skim well, and be "really really
  cool". What shipped:
  - **Ask adrian** (`#askBox`, `.ask-*`, site.js ASK ADRIAN) replaced the
    At-a-glance stat box under the hero buttons on 16 Oct. Adrian wanted
    "something interactive" that a non-technical person can use, picked the
    "click a question" terminal of four takes (`_mock/hero-term.html`), and
    edited the answers himself: six questions (research · built · fencing ·
    interned · what else stands out · interests), each answer typing out and
    ending in a yellow button to its section; question 1 answers itself on
    load; the box holds the tallest answer's height; two columns of questions
    on phones; without JS all answers show. His calls in the copy: "accepted
    by two peer-reviewed journals" (both are accepted *with revisions*;
    Research still says so), the sole-author paper described by its result
    (12 of 2,985 benchmark questions flip the leader), "three hackathon
    winners" (1st, 1st, 3rd), YC first under "what else stands out", the
    summit at 500+. **Dated line:** "Coming up: AACL-IJCNLP in Hengqin, China
    (10 Nov), NCSS in San Diego (2 Dec), and IEEE BigData in Phoenix (17
    Dec)"; reword after each date, and drop China if he withdraws from ARRSI.
    **Second pass (16 Oct):** answers in Plex Mono, not Latin Modern ("i
    dont love the font"); the button is a light-blue outline, not yellow;
    "What has he built?" covers SafeJew, AIML-LI, Why Wrong, the portfolio
    optimizer and the three hackathon winners, one line each; "What is he
    interested in?" is his fields (ML, NLP, AI evals & infra, data science,
    quant finance, startups, VC, AI in education) and then his papers by
    broad topic, with no "off the laptop" line (he cut it).
    **Third pass (16 Oct):** every answer is short bullets (Adrian: "this
    should be a brief overview"), one line each at desktop width: a
    `[bracket]` tag in light blue (he picked B of four marker styles,
    `_mock/ask-markers.html`), a bold phrase, a dim tail. Research opens with
    "PUBLICATIONS · 4 accepted · 1 preprint" and tags each paper by venue:
    [IEEE] [AACL] [OJSS] [JHSS] [arXiv] ("make sure it is clear that it is
    publication"). Bullets slide in, no typing; the button is a plain
    "→ jump to …" link (he disliked the yellow, then the outlined box).
    Check new lines with a 1280px wrap test; each answer's tag column is as
    wide as its widest tag.
    **Fourth pass (16 Oct, current):** Adrian still didn't like bullets and
    picked the **code editor** (style 5 of `_mock/ask-styles.html`): each
    answer is a small Python file (publications.py, built.py, fencing.py,
    internships.py, highlights.py, interests.py) with a tab, line numbers and
    syntax colours (keys light blue, strings green, comments grey italic;
    no star on the Best Paper comment, Adrian took it out 17 Oct); lines
    slide in one by one.
    highlights.py says Citadel Terminal "1,000+ applied; top 8 of 45 teams"
    (Adrian, 17 Oct; his Common App honors list: "Top 8, 60/1000+ selected").
    The Achievements wall's Citadel panel and llms.txt carry it too (17 Oct).
    The panels are generated with a tiny highlighter (scratch script
    `ask_v6.py` in that session); to edit by hand, keep the
    `<span class="l"><span class="c">` structure. Long lines soft-wrap beside
    their number on phones; on desktop no line wraps (check at 1280px).
    **Compact since 23 Oct** (Adrian: "i dont like how big this box becomes"; it opened at ~576px beside a ~346px
    intro): the box takes the wider About column (.9fr/1.1fr), the questions are a two-column list of plain lines,
    the "→ jump to" link sits in the file's tab bar, the code is 12px, and the held height applies only above
    820px. At 1280px it is ~377px tall and no line wraps; re-check that after adding a line.
    The `.facts` CSS is unused now. History of the stat box:
  - **At a glance** (`.facts`, under the hero buttons): three linked cells in a
    row, his wording (a fourth, "200+ LA public-school students", came off the
    same day: "i dont like the fourth box"). "4 accepted papers" (IEEE BigData · ARRSI @ AACL · 2 journals, the
    R-card count); "Top 20 U.S. épée" with "Team USA · peak No. 17, Cadet" under
    it, because he asked for "top 20 US" and only the peak cadet ranking
    supports it (current junior is No. 49), so the qualifier must stay; "4
    internships" across ML, software and venture capital; "200+ LA
    public-school students" was the fourth until he dropped it (he had written
    "200+ LA schools"; the summit figure is students, never schools). The
    numbers count up on reveal.
  - **Fixes:** the hero lines are a real swipe now (the box clips; the old line
    leaves left as the new one enters right, never overlapping); Experience
    cards no longer fade to 35% until reached; reveals fire when a block's top
    enters the screen (threshold .16 left tall blocks blank for a whole phone
    screen).
  - **Phones** get a section strip under the bar (`.secnav`, static HTML) that
    follows the scroll. **Wide screens (1360px+)** get a rail in the right
    margin (`.rail`, built by site.js from the `[0n]` labels).
  - **Fencing** opens on `video/fence-loop.mp4`: six muted seconds ending on
    one of Adrian's touches. Since 15 Oct (late) it is **"A"**, his touch to
    6-8 in the Senior team relay (he is the black mask on the right), cut from
    Boutcaster's 1080p original `hqvideos.boutcaster.com/c0669e4aee914a220dc1193ff3bce1e0.mp4`
    from 56.6 s (that file starts 51 s before our `bout-team-afm.mp4`),
    cropped 1920x580 from y=124 so the name boxes and score bar are out,
    1440x436, ~1 MB; poster `img/bouts/fence-loop.webp`, both `?v=2026-10-15-a`.
    The same evening he tried "E" (touch to 11-10, from the 540p copy) and a
    1080p Div I touch to 4-2 (Cloudflare Stream `d7d19a4c…` at 2:51, he is on
    the left there, which needed the caption on the right: `.reel-r`, still
    in site.css). The seven team-relay touches were found by reading the
    overlay's score bar (his team 5→13, AFM 8→10). It loads near the screen, plays only
    on screen, and stays a poster under reduced motion or Save-Data.
  - **Second pass, same day** (Adrian: research "still need[s] to refine";
    Experience "smoother / tuffer... some bullets and then different
    orientation"; Selected work "shorter and more condensed... what it is,
    the support i got, what i built... mimic other similar professional
    websites"):
    - **Research** was a publication list (`.paper` rows) for one day; it is
      now the cover shelf (see Research shelf).
    - **Experience is a CV list since 24 Oct** (`.xpl`, `.xp-r`; Adrian: the files were "lowk too complicated, i just
      need to immediately show my internships"; he picked B of `_mock/xp-simple.html`). All four show at once: dates,
      role and linked company, an italic context line, three bullets with bold leads ("more impressive", every fact
      from the long résumé or the old files), the mark on the right. No Current/Completed (his call). The tab script
      is gone; the `.xf` CSS is unused. Ask adrian links to `#xp-firstness` etc. The notes below are history.
    - **Experience** is a set of **internship files** (`#xpFiles`, `.xf`), the
      fourth design that day. Adrian found the vertical list "mid", then the
      year-track board (`#xpBoard`, #150) not what he wanted, asked for "like
      10 very distinct options" (mocked in a throwaway `_mock/`: terminal,
      deck, side-scroll, big type, transit map, bento, ticker, case files,
      scroll story, flip cards), liked case files, and from three takes on it
      picked **B**: "make what i did very clear". **No auto-advance since 15 Oct** (Adrian: "not timed... they can stay on the tab for as long as they want"); the Alliance tab is its mark alone, like Kiddom and Fjor. One manila file per
      internship behind tabs: a typed sheet with "Internship · 0n / 04 ·
      dates", a Current/Completed stamp, the role, the company with its mark
      and who he worked with, then **What I did** (a dark label, three items,
      each a bold action and one sentence), then "Tools & skills" (tools only
      where on record: Why Wrong's JavaScript, naive Bayes and k-means for
      Kiddom, HubSpot for Alliance; Firstness and Fjor show skills only until
      he names their tools). Beside it a sticky note with the headline and a
      paper-clipped Deliverables card (✓ done, dashed … in progress). It steps
      through the files while on screen (9 s, the tab's underline is the
      timer) until a click or key; without JS all four show. Content rules for
      Firstness and Kiddom hold here too.
      **Second pass (same day; Adrian: the work "tuff", the headline "way
      tuffer", logos on the tabs, Fjor completed):** each What I did item is an
      imperative action ("Diligence 20+ AI startups") and one tight sentence;
      the yellow sticky became a navy **headline card**: one sentence that says
      what the internship amounted to, then two or three numbers.
      **Third pass (15 Oct, late; Adrian: the big top part should make "clear
      what i did", the bullets "can be more abstract"):** the headline card now
      says concretely what he built or does ("Built the scoring models a $15M
      fund used on 134 Y Combinator startups, and led the screen"; Adrian liked
      the items and the stats, asked for the headlines tightened once more),
      and each
      What I did item is an area of work (Platform engineering, Applied ML,
      Deal screening, Data engineering…) with one short general line. The
      Deliverables card's paperclip is an SVG gem clip (`.xf-clip::before`,
      a data URI with a metal gradient), since 15 Oct. Tabs carry
      each company's mark (Kiddom and Fjor by mark alone, their names in
      `.sr-only`). Fjor's sectors (enterprise SaaS, fintech, deep tech) come
      from his MIT profile doc. **Fjor and Alliance now follow his college-app
      descriptions** (Drive: "UC Activities & Awards — FINAL v3", the Common App
      activities doc, his MIT essay 1), which he pointed to on 15 Oct: Fjor is
      an "Investment & Software Engineering Intern" at a $15M early-stage fund
      who built classifier and scoring models to screen 134 YC S25 startups,
      led that screen, did 20+ diligences and 10+ memos, and built the fund's
      internal software tools; Alliance is a "Venture & Data Strategy Intern"
      who built a Python/SQL investor-matching engine over 10K contacts at 250+
      firms (matches from investment histories and company characteristics;
      deduplication cut lookups from days to under a minute), led outreach to
      80+ founders, mapped SoCal deep tech, and redesigned the pipeline. Those
      titles and facts are on the site, in llms.txt and, since the same day
      (his OK), in both résumés: one bullet each in the one-pager, three each
      in the long one.
  - **Fjor is completed** (Adrian, 15 Oct 2026): 2024–2026 on the site, both
    résumés (rebuilt) and llms.txt; its file is stamped Completed.
    - **Selected work** is a 2x2 grid of cards (`.works` / `.wk`): screenshot,
      kicker, a one-line title that says what it is, then Built / Backed by /
      Result (Safe Routes adds Why, with "My friends are in that number").
      AIML-LI's media is the nine committed partner logos. "The hard call"
      lines are gone. The **Ledger walkthrough and the AIML-LI Unit 1 lab moved
      to /demos/** as `[03]` (`#ledger-sec`) and `[04]` (`#ailab-sec`); the
      cards link there.
  - The intro overlay was left as is then; it cost a first-time visitor up to 3.6 s (about 2 s since 31 Oct).
- **Hero** (Adrian's shape, 22 Sept: name left, photo right): "hi, i'm
  adrian", then the **hero story**: four lines that swipe sideways on their
  own every 3.2s, always leaving left and entering right, with four clickable
  dots; hover or focus pauses it, and reduced motion or no-JS shows them
  stacked (`site.js` HERO STORY, `.js-story`). Adrian's wording, 26 Sept:
  "i'm a senior in los angeles." / "i build ML and full-stack tools for
  people." (one link, to #work, "not separate ones") / "i do ML / NLP
  research." (#papers) / "i fence épée for team usa." (#fencing). A version
  that pinned the hero and swiped one line per scroll step shipped first
  (#118); he didn't like how the scroll worked, so nothing is pinned now.
  Then three buttons (*selected work ↓*, *achievements ↓*, *résumé*) and the
  photo. Earlier that day he called the one-sentence description "horrible"
  and dropped the six-row "what's here" guide (the nav covers it; `.guide`
  CSS still sits in site.css). Four whole-hero layouts (logo strip, facts
  band, six tiles, full-width name) were mocked up and not taken.
- **Receipts are gone entirely (17 Oct).** First their "scale"/"measured" labels (Adrian: "remove all of these bs
  things"), then, the same evening, every tap note too ("delete every single one of these... i dont like any of
  them"): the numbers are plain text, and the `.rc`/`.rc-n` CSS and the RECEIPTS script are deleted. Don't bring
  back numbers that open notes. The history below is what they were.
- **Receipts (16 Oct, Adrian picked it from `_mock/feedback.html`):** thirteen key numbers in the
  Research findings and the Selected work cards are `.rc` buttons, underlined by type (`data-t`: m
  measured, s scale, o result, p plan, dashed), with a small sup label; a tap opens a dark note
  (`.rc-n`, hidden until then) under the line saying what the number is and where it comes from. A
  `.rc-key` legend sits under both section heads, and each hero fact has a `.fsrc` line (2 accepted · 2
  accepted with revisions; USA Fencing national rankings; the four companies). The summit's 500+ is
  the one "plan". Keep each note in step with its number. site.js RECEIPTS.
- **Copy rule (Adrian, 22 Sept): precise and concise, "not flourishy at all".**
  He rejected two drafts before this one. Name things, list facts, stop. No
  metaphors, no trailing clauses, no category words. The section labels are
  "// four internships, 2024 - now" and "// five papers · four accepted" (12 Oct;
  "four papers · three accepted" from 10 Oct;
  "five papers · two in review" before LangLLM's acceptance).
  Anything warmer has been cut twice, so don't reintroduce it.
- **Hivemind leads Selected work** (17 Oct, Adrian: "put it as one of my first selected works, include the really
  good video"): a full-width `.wk-wide` card (`#case-hivemind`) above SafeJew. Built with Michael Tarekegn for
  SEPHacks 2026 (USC SEP x LA Tech Week); Devpost `devpost.com/software/hivemind-v7rwgx`, site
  `hivemind-q17i.onrender.com`, film `youtu.be/wmBzH3som4A`. The player is the 1:20 Fuser-style ad cut, re-encoded
  from `~/Downloads/hivemind-demo-4k.mp4` to `video/hivemind-ad.mp4` (1080p, ~13 MB) with poster
  `img/cases/hivemind-ad.webp` (frame at 29 s), both `?v=2026-10-17`. It plays muted on screen; "Watch with sound"
  and six chapter buttons (caption start times) restart it with sound (site.js HIVEMIND FILM). Adrian's part, per
  the repo split: website, web app, the terminal app's design, the film; Michael's: engine, hooks, eval. Result is
  the Devpost eval (36/36 vs 14/36, placebo 15/36), with its limits in the receipt.
  **Won the Agent Behaviour Monitoring track** (Adrian, 17 Oct evening: "we won the lemma hack track for agents"),
  announced in person at the closing ceremony; no email or Devpost winner badge yet. Sponsored and judged by Lemma (uselemma.ai, "production
  monitoring for AI agents"). On the card's kicker and Result (receipt `rc-hmw`), a Winner
  tile first in Achievements' Builds row (Lemma's logotype, `img/logos/lemma.webp`, from Devpost's sponsor list;
  that row now holds five tiles on a 20-column grid, the others four), built.py, llms.txt, JSON-LD `award`, and
  both résumés (the one-pager's line sits after the two 1st places). Link the Devpost winners page once it shows.
  **The Lemma track panel** (`#lemma-track`, `.trk`, a div: a `<section>` picks up the site's section padding) sits
  full width under the card: SEPHacks' own Devpost header as a banner (`img/cases/sephacks-banner.webp`), Winner ·
  SEPHacks 2026 · USC SEP x LA Tech Week, one line on Lemma (no stat: Adrian called the "22 → 0" slop, 17 Oct), the
  track's three required Devpost questions (how does your agent know it is failing / what counts as a failure / what
  guardrails) with one-sentence answers, then Hosted by (USC SEP as text, Tech Week's mark from tech-week.com's
  `logo-white.svg` inked, `img/logos/techweek.svg`; latechweek.com is a parked domain) and Sponsors (AfterQuery,
  SideShift, Lemma, Outcast Ventures, Figma, from Devpost's sponsor list, backgrounds knocked out). **Adrian, 17 Oct:
  no prize money and no project count anywhere** (site, llms.txt, résumés); they came out the same day. Devpost first
  named the prize "Continual Failure Detection". The card's links and the Achievements panel point to it.
  **The badge's note** (`.hm-note`): "click here for the live site!" in Shantell Sans (Google Fonts) with a pencil
  arrow that draws in once Selected work is revealed, copied from the Hivemind site's `notes.tsx` (Adrian: "annotate
  it with the arrows like on the actual hivemind website").
  **Copy (17 Oct, Adrian: "a lot of ai sloppity... make the writing more precise"):** the card title is just "Shared
  memory for a team's AI coding agents."; What, the track answers and the Achievements panel say literally what the
  product does (saves a correction as a lesson, a team lead approves, agents load it next session). No slogans, no
  "X's answer is that...", no stat callouts. Also in built.py, llms.txt, JSON-LD
  (VideoObject `#hivemind-film`) and sitemap. **On both résumés since 17 Oct** (his OK), last in the
  one-pager's Competitions (one line, [live] [devpost], no eval numbers) and after eDNAtlas in the long one (two
  bullets with the 36/36). To fit, the one-pager's SafeJew bullet lost "Next.js, TypeScript, Supabase" and the
  long one lost Citadel's second bullet (what Terminal is), "(Andrew Ng" from the DL Specialization, and a few
  words in Citadel, YC, More builds and JSU. Both résumés now have no slack at all.
- **Selected work is a hub since 24 Oct.** The loose 12-column layout (#243) lasted an hour: Adrian disliked the
  mixed sizes, asked for five versions (`_mock/wk5.html`), then iterations of the snake and constellation
  (`_mock/wk-it.html`), and picked **2b, the hub**: the page mark in a white circle in the middle, the six same-size
  builds around it (01 Hivemind top left, then clockwise; the middle two pushed out 34px), every wire running out from
  the centre with pulses, two dashed rings, on **2c's dot grid made smooth** (a radial mask fades it out, no border).
  His note, "click on any one!", is in the Hivemind note's hand (Shantell Sans, drawn-in arrow). Hovering a build lights
  its wire, fades the rest and names it in the hub ("03 · SafeJew"). Drag, Reset and scroll drift are gone. Phones
  keep the one column and left rail, with the dots and the note. site.css `.wk-hub`, `.wk-ring`, `.wk-note`; site.js
  WORK CANVAS builds hub wires above 900px and rail wires below.
- **Selected work is six staggered bubbles wired like the films** (18 Oct). Adrian: the cards were "way too big...
  minimize that shit so people can choose to open each ones", "go to michelle lius portfolio and emulate that"
  (liumichelle.com, the UCLA product designer: big rounded cover tiles with a "Name · year" pill), "but connect it with
  the lines like in the videos i made". He then rejected the first take (#203: one dotted box, blurred covers, cards
  opening below): "each one should be its own bubble that is connected by line but also staggered", covers **not
  blurred**, and the card in a **popup** "with an easy way to exit". So: six floating tiles (`#wkCanvas`, `.wk-node`,
  `.wk-tile`), two columns with the right one shifted down (`translateY(44%)`), each its project's sharp screenshot
  (AIML-LI's is its homepage, `img/cases/aimlli-home.webp`, captured 18 Oct; a shot of the site's "Summit partners"
  rows replaced it on 24 Oct (#245) and Adrian had it reverted the same evening: "i liked what you had before") with its mark, a result tag, a pill, a
  caption, and "Open ↗" on hover. site.js WORK CANVAS draws rounded connector wires with ports down the middle, with
  navy pulses once seen. A tile opens its card in a popup (`.wk-modal`, built by site.js; `.wk-x` panels move into it):
  Esc, the Close button or a click outside closes it, focus stays inside and returns to the tile. Links to
  `#case-…`/`#lemma-track` open the right popup. Without JS the cards sit in the page. Monte's panel is light and
  dotted (Adrian: "make the background not a slop color").
- **Monte sits second in Selected work** (18 Oct, Adrian: "WE WON... integrate this into my website in a really cool
  way", "be sure to add the apple pay tap demo as one of the main features"): **1st place, Finance track, ACM
  TrojanHacks 2026** (LA Tech Week), with Michael Tarekegn, announced in person; no email or Devpost badge yet, so
  link the winners page once it shows. A full-width `.wk-wide` card (`#case-monte`) under Hivemind's Lemma panel (his
  pick: second, not first). Its dark panel has two tabs: **Tap to pay** (default) and the **Launch film · 1:17**
  (`video/monte-film.mp4`, 1080p ~18 MB, from `~/Claude Code/monte-video-FINAL-v2.mp4`, the Devpost video
  `youtu.be/Tn4YrpoLjh8`; poster `img/cases/monte-film.webp`, both `?v=2026-10-18`). The tap demo copies the live
  site's (`ace/components/ace/tap-demo.tsx`) in vanilla JS (site.js MONTE TAP, `.mt-*` CSS): a countertop reader
  with four contactless lights and a beep, an Apple Pay-style phone (Monte card, Hold Near Reader, cards flip, drawn
  check), five steps with pencil notes, four stores. **On the site it plays itself** (Adrian, 18 Oct: "i want it to
  go through automatically with the timer"): 3.2 s a step with the timer filling on the step bar, a rest once paid,
  then the next store; only while on screen; a pause button, and Next/Back restart the timer. (The live Monte site's
  own demo stays click-through: "i want to be the one to go through this" was for presenting.) Its numbers are the Monte engine's `tap()` for Jordan (synthetic person) baked on 18 Oct; re-bake from the
  repo rather than editing. Uber and Mobil show the balance rule (Apple Card skipped). Card art in `img/monte/`
  (issuer art from the Monte repo), badge `img/logos/monte.svg`. Ownership per the repo's SPEC: Adrian the
  interface, tap demo, brand and film; Michael the backend, Monte Carlo and tests. Claims are Michael's verified
  ones (29 cards' published terms, 36 tests). Live `ace-eta-beryl.vercel.app`, Devpost
  `devpost.com/software/monte-calygj`, code `github.com/michae6345-crypto/monte`. Also a "1st" tile first in
  Achievements' Builds row (now six tiles on a 60-column grid), built.py, llms.txt, JSON-LD award and VideoObject
  `#monte-film`, sitemap. **Résumés (his OK, 18 Oct):** one line in the one-pager, one bullet in the long one. To fit,
  the one-pager's Monte, Hivemind and Safe Routes lines lost their role clauses and parentheticals (Lemma, Young
  Coders' Sphere, the 80% trip), and the long one lost the **More builds (Quant)** line. Ask before restoring any.
- **Selected work** is four cards since 15 Oct (see the admissions pass); until
  then it was four case studies, each *the problem · my part · the
  hard call · where it stands*: SafeJew, AIML-LI, Ledger, Safe Routes to
  School. Screenshots are `img/cases/*.webp` (live pages captured headlessly). Since
  15 Oct (Adrian: "use the most impressive ones... most impressive /
  technical") they are 1600x900 shots at 2x from headless Chrome over CDP:
  SafeJew's map with one incident's sourced record open
  (`safejew-incident`), Ledger's live demo after a sample scan, the rule and
  per-category counts (`ledger-scan`), and Safe Routes' worked example with
  the tour dismissed (`saferoutes-walk`). AIML-LI keeps the partner logos.
  **15 Oct, card by card (Adrian):** the frame is Chrome-like (window dots,
  a tab with the page's own favicon and `<title>`, back/forward/reload and an
  address box; no LIVE tag, which he disliked). SafeJew: title adds U.S.
  college campuses; Backed by is "A Teen Innovation Grant from the Jewish
  Federation of Greater Los Angeles (JFEDLA)" with the TIG seal
  (`img/logos/tig-seal.webp`, the inner seal of `21040-JBPTIG-Outlined.png`
  from jewishla.org's TIG page); Result is "1,300+ incidents tracked across
  Greater LA, including 33 college campuses nationwide" (800 + 594).
  AIML-LI: Built names the six units; a Worked with row follows
  aiml-initiative.org's own Supporters wording (engineers at Google DeepMind
  and Microsoft, a UCLA professor, a YC-backed founder, Arm and PhET, aiEDU,
  LAUSD's Ed Tech & Innovation office; never the professor's or engineer's
  names); Result says it taught a 4-week version at LACES and is "piloting
  with LAUSD, working toward a standing AI-literacy elective" (no pilot
  numbers), and the summit is 500+. Ledger: screenshot is the live dashboard
  with the sample store loaded (`ledger-dashboard.webp`); What/How rows
  explain it (eighteen programs, renewal reminders, two vision passes, the
  rule, lines it won't count); Result adds the rule engine matching all 24
  hand-scored test records with no false passes (the rule engine, never the
  vision model). Safe Routes: blocks scored by hour, offline, EN/ES, and the
  80% trip named.
  **The Regime-Aware Portfolio Optimizer card was deleted on 17 Oct** (Adrian: "delete the whole hmm thing"), with
  its images, its terminal print script, its Ask adrian, ⌘K, terminal and llms.txt entries; the long résumé's More
  builds line still names it. The note below is history.
  **Fifth card, full width (15 Oct, Adrian: "add one of my impressive coding
  projects... one of the finance ML ones, quant ones"; he picked it over the
  two under-review finance papers, whose repos aren't public): the
  Regime-Aware Portfolio Optimizer** (public repo
  adrian-erlikhman/regime-aware-portfolio-optimizer, Aug 2026). `.wk-wide`:
  a dark terminal (`.wk-term`) with the README figure redrawn dark
  (`img/cases/regime-paths.webp`, plot.py's markov generator, seed 7) and the
  README's 24-seed table printing line by line on screen (`.wk-out`, site.js
  TERMINAL PRINT); "14 passed" is `pytest -q` run on 15 Oct. Every number is
  the README's; the data is simulated, and the card says so. Badge is
  `img/logos/regime.svg` (Claude's mark; the project has none).
  Each card also has a browser frame (`.wk-bar`: dots, the live address, a
  pulsing LIVE) and the project's own mark as an app-icon badge across the
  seam (`.wk-badge`, Adrian: "add our logos in a cool way"):
  `img/logos/safejew.webp`, `aimlli-mark.webp` (the emblem cropped from
  AIML-LI's `public/logo.jpg`, no wordmark), and Ledger's and WalkHome's own
  favicons as `ledger.svg` / `walkhome.svg` (`.app`, full-bleed). On hover the
  badge tips and a sheen crosses the screenshot. Ledger's frame links
  `/demo`, the page in its screenshot.
  SafeJew needs `sj_intro_seen` (sessionStorage) and
  `sj_cookie_notice_ack` (localStorage) set before load to skip its intro and
  cookie bar;
  AIML-LI shows its one-activity lab instead. **Short copy** (Adrian, 26
  Sept: "the other ones are solid, but need a little less writing"; he likes
  the screenshots, their links and the scroll): each fact is a sentence or
  two, three proof bullets at most. Every claim is sourced: SafeJew's
  scraper runs daily (its workflow); Safe Routes' "My friends are in that
  number" is from Adrian's published video script, and its hard call from the
  project README; AIML-LI follows his public-copy rules (committed partners,
  no pilot numbers, no A–G claims).
- **Experience** is the internships only (Firstness, Kiddom, Fjor, Alliance);
  SafeJew and AIML-LI are case studies. Each role's organisation line links to
  the company (Adrian, 22 Sept): `firstness.ai`, `www.kiddom.co`, `www.fjor.co`
  and `alliancesocal.org`, all checked that day. The last two are not the
  obvious domains, and the Fjor site calls itself **Fjor Founders Fund** while
  the site says "Fjor Venture Capital", which is Adrian's wording; leave it
  unless he asks. **Achievements is a logo wall** (15 Oct; Adrian picked E of
  six mockups in `_mock/ach.html`, then "make sure everything there is really
  tuff"): twelve tiles (`#awWall`, `.aw-t`; seventeen since 17 Oct), greyed marks that colour on
  hover, and one panel at a time beside them (`#awPanel`, `.aw-it`) that steps
  every 6 s while on screen until touched (`site.js` ACHIEVEMENTS WALL);
  without JS every panel shows, stacked. **Rule: nothing on the wall repeats
  another section** (Adrian: "i dont want any overlap"). So VISION HACK and
  Code for Transportation live only on the Ledger and Safe Routes cards, the
  Teen Innovation Grant and NCSS only on the Selected work cards, the papers in
  Research, the rankings and results in Fencing; All-American and
  All-Academic moved here *from* Fencing. The twelve: Best Paper Finalist
  (IEEE BigData HSS), Decode the Ocean 1st, YC Startup School (its panel holds
  the three Startup School photos), National Merit, Citadel Terminal, 3×
  All-American, 3× All-Academic, 2× AP Scholar with Distinction, 4.0 · 1520,
  SIFMA top 5% statewide (solo entrant), JSU president, STEMsters co-founder &
  president (30+ *volunteers*; the old "Founder… 30+ students" was wrong).
  Cut as weak: Kaggle × Google, the Deep Learning Specialization, NVIDIA DLI,
  and LAUSD "invited presenter". He said no to class rank and to the junior
  regional titles here (those stay in Fencing). The old `.pod`/`.ac`/`.ycs-grid`
  CSS is unused in site.css. **About** is the
  short intro with the "Off the laptop" card beside it on the right (15 Oct:
  Adrian dropped the Heinlein quote and moved the card up "so it takes up less
  space"; `#offclock` is display:contents inside `.about`, so the photo panel
  still opens full width underneath).
  The photos sit **behind a topo card** (Adrian, 7 Oct: they shouldn't be
  among the first things people see). He picked card C from three mockups
  (trail ridge, elevation profile, topo map): "Off the laptop", one line, a
  "have a look" button, and contour lines that drift, faster on hover. It
  opens **one big frame with a numbered list** (layout 3 of three: grid,
  pinned prints, frame), crossfading between photos; arrows and keys step it.
  Captions are his: 05 is "Alpine lake", and 07 is "Coast at dusk" (he asked
  for 07 to change without naming it; that was Claude's pick). `site.js`
  OFF THE LAPTOP; the panel only collapses once the script runs. The old
  swipe strip (26 Sept) and its CSS are gone.
  The viewer is the seven outdoor photos only. The Startup School photos sat
  in the old strip for an hour on 7 Oct before Adrian asked for them "elsewhere".
- **Startup School 2026 photos** (Adrian, 7 Oct) sit in the YC panel of the
  Achievements wall since 15 Oct (a row under Achievements before that):
  `img/ycs/yc-sign.jpg`
  (three of them under the YC sign), `main-stage.jpg` (the stage from the
  stands) and `deepmind-yc.jpg` (two of them on a San Francisco rooftop at a
  **DeepMind × YC event**, Adrian's words; it isn't Startup School itself).
  Resized to 600x800 / 800x600 with EXIF stripped. The alt text doesn't name
  the other attendees or the speaker on screen; add names only if Adrian
  gives them.
- **Fencing bouts** (28 Sept): two Div I pool bouts from Summer Nationals
  2026 sit under the Fencing section, side by side (`.bouts`), now below the
  team leg (see Team bout): a 5-2 win vs. a
  Harvard fencer and a 4-3 win vs. a UCSD fencer. They are the Boutcaster
  recordings Adrian sent Coach Arpad on 27 June; he asked for opponents by
  school only ("they are current fencers there now"), so the captions name no
  one and the burned-in name box bottom left is covered with a dark label
  reading "Harvard" / "UCSD" (ffmpeg drawbox + drawtext). Trimmed to the bout
  (Harvard from 1:58, UCSD from 0:38, both to the end), 960x540 H.264 at 30 fps,
  no audio (Boutcaster's is muted), `video/bout-*.mp4` at 24 and 32 MB, with
  `preload="none"` and posters in `img/bouts/`. Opponents' surnames still show
  small on their jacket backs. ffmpeg came from `pip install imageio-ffmpeg`.
  Each caption carries the school's athletics mark (Adrian, 28 Sept: "add the
  harvard and ucsd logos"): Harvard's crimson H shield (`logo_main.svg` from
  gocrimson.com) and UC San Diego's Triton trident (`logo_scrollstick.svg` from
  ucsdtritons.com), both 22px tall; the Harvard seal and the "UC San Diego"
  wordmark from the university sites were too fine at that size.
- **Team bout** (4 Oct): Adrian's R3 relay leg in Senior Team Men's Épée
  (T32), Summer Nationals 2026, vs. AFM's Samyak Jain, whom Adrian describes
  as on the U.S. cadet travel team; the team finished top 8 (his word). He
  asked for it to be "the first one people see" in the bouts block, so it is
  the first `.bout`. It spanned the row until 5 Oct, when Adrian said it
  looked blurry that big: the three clips are now equal tiles in one row of
  three (one column under 900px), team leg first. The scoreboard runs 8-5 to 10-13 and **Adrian is the
  right-hand fencer** (black mask), so his leg is 8-2, +6. Boutcaster's name
  boxes had the sides swapped, so both are covered: "AFM" left (red),
  "Erlikhman, Adrian" right (green). Source is the Boutcaster MP4
  (`hqvideos.boutcaster.com/c0669e4a….mp4`, 1080p, 6:43), cut 0:51-6:40,
  960x540 CRF 28, no audio, `video/bout-team-afm.mp4`; poster
  `img/bouts/team-afm.webp`. All three video URLs carry `?v=2026-10-04`;
  bump it if a clip is re-cut.
- **The MIT "In active recruitment" banner and the "Full USA Fencing record"
  button are off the Fencing section** (Adrian, 9 Oct: "remove this from my
  site for now... we will add more later"); it now opens on the rankings.
  Their CSS (`.fence-recruit`, `.fence-cta`, `.ft-link`, `.mit-logo`,
  `.fr-txt`) and `mit-logo.svg` are kept for when he brings something back.
  Contact's Fencing link and the JSON-LD `sameAs` still point to
  fencingtracker.
- **The top-left mark** is the page mark since 23 Oct (see Icons under SEO).
- **Company and competition marks** (`img/logos/`, since 22 Sept). Adrian asked
  for them and told Claude to fetch them ("search them on google you got it and
  download them yourself"). Each came from the organisation's own site that
  day: `firstness.ai/favicon.svg`; kiddom.co's header SVG on
  cdn.prod.website-files.com; fjor.co's Wix original; alliancesocal.org's theme
  asset `alliance_logo_black.png`; youngcoderssphere.org's Wix original;
  `lovable.dev/icon.svg`; `citadel.com/.../Citadel-Logo.png`; and Y
  Combinator's header SVG, which that page serves inline as a data URI. PNGs
  are resized to 120px tall WebP, SVGs kept as they came. Experience carries
  one per role (`.orgl`), Achievements one per award that has a mark (`.rl`):
  Lovable, Hacker Fund, Young Coders' Sphere, Citadel, Y Combinator.
  Correlation One's was downloaded and left out, to keep the Citadel row to a
  single mark. They identify the organisations, nothing more; if one ever
  objects, delete the file and its `<img>`.
  A second sweep the same day added NCSS, LAUSD, College Board, Kaggle,
  DeepLearning.AI, NVIDIA, USA Fencing, SafeJew's own mark, and GitHub's and
  LinkedIn's glyphs on Contact; `/work/` carries the same marks on its
  dist-flags and cards. **Four were deliberately dropped after looking at them
  at 17px:** National Merit (their only asset is 117x57 and goes soft), the
  Stock Market Game badge and the Teen Innovation Grant ring (grey discs at
  that size), and AIML-LI's own logo, an illustration that reads as a smudge.
  Jewish Student Union and STEMsters have no mark. Judge a mark at its real
  size before committing it; a muddy logo is worse than clean text.
- **26 Sept sweep ("add logos wherever you can")**: an agent pulled candidates
  from each organisation's own site. Kept: IEEE's blue mark (brand-experience.
  ieee.org; ieee.org blocks scripts) beside R.01's status pill, OJSS's "O"
  (oxfordjss.org favicon, white knocked out) beside the portfolio paper's, and Coursera's
  wordmark (the inline SVG on coursera.org, fill #0056D2) on the Deep Learning
  Specialization row at 12px. Dropped as muddy at size: NeurIPS, JHSS, LACES
  (only a touch icon), and the square StandWithUs and Coursera marks.
  StandWithUs's wordmark was clean but left off the JSU row, where it would
  read as the club's own; Correlation One was clean but the Citadel card
  already carries a mark. aiEDU would need its tagline cropped.
- **Achievements tiles, 15 Oct (Adrian):** the IEEE Best Paper tile came off
  ("a tad redundant": Research shows it); VISION HACK (1st, Ledger, wording per
  the Ledger rule) and Code for Transportation (3rd, Safe Routes) went in after
  Decode the Ocean, and NCSS 2026 (invited speaker) after Startup School: 14
  tiles. New marks, each from the organisation's own site that day:
  `img/logos/jsu.webp` (jsu.org's white lockup on Cloudinary, recolored to
  JSU's navy 0,4,83 sampled from their footer mark), `laces.webp` (the
  L.A.C.E.S. Unicorns seal, lacesmagnetschool.org's apple-touch-icon, white
  outside the ring knocked out) and `visionlab.webp` (Vision Lab @ South LA,
  VISION HACK's Luma calendar image). STEMsters' mark (`stemsters.webp`) is
  the file Adrian sent that evening, white knocked out; it has no web presence.
  He then asked what else was impressive enough to add, and two sourced items
  filled the grid to 16 (4x4): the **LAUSD Student Innovation Challenge**
  (invited presenter, a $10,000 district challenge, for AIML-LI; `lausd.webp`)
  after NCSS, and the **JFEDLA Teen Innovation Grant** (for SafeJew;
  `jfedla.webp`, the Federation's primary logo with its teal boxes knocked out
  and the lettering set in their teal 0,104,127) before the leadership tiles.
  **Refined the same night (Adrian: "do all five"):** the 16 tiles sit in four
  labelled rows of four (`.aw-gl`): Builds & competitions (Decode the Ocean,
  VISION HACK, Code for Transportation, Citadel), Selected & invited (National
  Merit, Startup School, NCSS, LAUSD), Academics & athletics (All-American,
  All-Academic, AP Scholar, GPA/SAT), Finance, funding & leadership (SIFMA,
  JFEDLA grant, JSU, STEMsters); tiles carry `data-g`. Marks are in colour
  (the grey-at-55% treatment is gone); All-Academic carries the USA Fencing
  mark. Five panels show proof (`.aw-shot`): eDNAtlas (`img/cases/ednatlas.webp`,
  its hero captured headlessly), the Ledger dashboard, the Safe Routes worked
  example, the podium photo and the SafeJew map. Every panel has a context
  line, a row of numbers (`.aw-stats`) and a sentence. On phones (<=700px)
  the grid is 4-up and the detail moves inside the wall under the tapped
  row (`place()` in site.js), with auto-advance off there.
  **Detail pass, same night:** the proof screenshots came out again (Adrian:
  "dont do the cut outs like in the selected work section again. i will find
  photos you can add"), so only Startup School has photos until he sends more.
  Every panel got a fuller sentence from his own docs (Citadel: the game, the
  bot, the three of them reviewing replays, from his MIT fencing brief; YC:
  the curriculum and what it was used for, from the UC doc). **AP Scholar lists
  all 17 APs** (from his recruiting profile: 11 taken, ★ marking the four 5s
  his UC doc names; 6 this year), and the academics tile ("GPA · SAT ·
  courses") lists the three dual-enrollment courses. National Merit no longer
  quotes a PSAT score: his UC doc says 1480, his June recruiting profile 1490
  (760/730); ask before quoting either.
- **The Regime-Aware Portfolio Optimizer badge** (`img/logos/regime.svg`) is two
  Gaussian regimes on the dark tile, a tall narrow calm curve in the chart's
  cool white and a low wide turbulent one in its amber (Adrian disliked the
  stepped-allocation glyph, 15 Oct).
- **National Merit and SIFMA** were found on 27 Sept, when Adrian asked again.
  nationalmerit.org serves only a 117x57 logo, so the **Lamp of Learning** mark
  came out of NMSC's own annual report
  (`nationalmerit.org/s/1758/images/gid2/editor_documents/annual_report.pdf`):
  its last page prints the mark dark on white beside the note explaining it, so
  page 56 renders at 8x, auto-trims and knocks out the white. The cover carries
  the same mark in white on green, which is no use on cream. SIFMA's is the SVG
  from sifma.org. The Stock Market Game's own lockup was tried in three crops
  and dropped: at 15px its type is unreadable, while "sifma" still reads and
  matches the award's name. `.al.mk` is a third size for marks wider than a
  square but shorter than a wordmark: 18px tall, 64px wide.
- **Summit partner logos** (`img/sponsors/*.webp`, under the AIML-LI case
  study) are the **nine committed partners only**: DeepMind, Microsoft, Google,
  Snap, Jane Street, MongoDB, Confluent, Discovery Education, Hacker Fund. The
  files are AIML-LI's own, copied from `aimlinitiative.github.io/src/assets/
  supporters` and resized to 120px tall as WebP. `AIML-LI_docs_source.zip` in
  Downloads also holds Arm, Render, Check Point, ServiceNow and LADWP: those
  are *in conversation, not committed*, so they must never appear. Snap's is
  square and gets `.sq` for a little more height.
- On `/work/`, the three flagship `.dist-flag` banners open Achievements:
  eDNAtlas (1st, Decode the Ocean), Ledger (1st, VISION HACK: South LA) and
  Safe Routes to School (3rd, Code for Transportation).
- Ledger and Safe Routes use the `.df-multi` variant (a `div`, not an `a`) so
  each can carry two links. `.df-soon` is the dashed style for a link that is
  not live yet.
- **Ledger** (VISION HACK: South LA, 12 Sept 2026). The award label is Devpost's
  prize name, "CD 9 Champion U18": "Council District 9 Champion, Under 18" on
  the site, "Council District 9 Champion, U18" on the résumés, and the badge
  says 1st place. As of 13 Sept Devpost had posted neither winners nor its
  project gallery;
  when it does, confirm the label and add the Devpost project link to the
  banner. Role wording is Adrian's call: led the build across the vision
  pipeline, rule engine and frontend, and wrote the two-pass vision pipeline,
  the dashboard and renewal calendar, and the static fallback. Keep every
  mention to exactly that. The SNAP stocking rule Ledger scores against is 7
  varieties and 21 units per category with a perishable in **3 of the 4**
  categories — not in every category.
- **The Ledger walkthrough** (`#ledgerWalk`, under the Ledger case study, since
  22 Sept) plays four synthetic records from Ledger's test suite
  (`eval/fixtures` in michae6345-crypto/visionhack): full restock, typical
  weekly order, glare, produce by weight. They're exported to
  `assets/ledger-walkthrough.json` with their images in `img/ledger/`. Each
  line's decision and each verdict is the eval's hand label, which the shipped
  rule engine matches on all 24 records with no false passes. The readings
  were written for the tests, so the walkthrough shows the rule engine, not
  the vision model, whose accuracy on real photos hasn't been measured. The
  note under it says exactly that; keep it. Re-export from the repo rather than
  editing the JSON.
- **The AIML-LI lab** (`#aiLab`, the AIML-LI case study's media panel). On 26
  Sept Adrian said the old one had "too much going on" and asked for "just one
  interactive AIML activity", so it is now one question, five buttons (1 in 2
  to 1 in 20), two bars (accuracy, winners found, pooled over 25 draws) and a
  one-line verdict. The six-unit grid, the annotated code, the chart and the
  notebook's prompts are gone; the history below is what the data still is.
  It was Unit 1's ethics lab annotated: `u01_l01_ethics_minilab_intro_ai_v1.ipynb`,
  "When Class Balance Changes", from the **private** repo
  `adrian-erlikhman/AIML-LI` -- so link aiml-initiative.org, never the repo.
  A visitor picks how rare the scholarship is and sees the notebook's own cell
  with the one line students edit, what it prints on the notebook's seed, and
  the same cell pooled over draws 1-25: accuracy climbs from 96.3% to 98.1%
  while the share of real winners found falls from 95.8% to 66.9%. The pooled
  numbers carry the claim, not the single seed -- one draw of 400 applicants is
  noisy, and on the lesson's own seed the 1-in-10 run is perfect. Data is
  `assets/aiml-minilab.json`, written by running that notebook's code on
  scikit-learn 1.9.0 with only `new_positive_weight` changed; regenerate it
  rather than editing it. The four margin notes are the site's; the prompts
  under the lab (predict before you run, ethics, summary) are the notebook's
  own words, and the teacher-key numbers in the notebook don't match what the
  code prints on this scikit-learn, so don't quote them.
- **Research shelf (15 Oct, Adrian: the list was "too long to scroll
  through"; he wanted "the front page of the paper seen like on a small
  interactive clickly thingy", then where it was accepted and who worked on
  it).** A row of six front pages (`.rshelf`, `.rs-b` tabs; a swipe strip
  under 700px), and below it one panel per paper (`.rp`), only the picked one
  shown; arrows, Home and End move along the shelf, and without JS the shelf
  hides and every panel shows. A panel is the big cover (links the PDF where
  the site hosts one), the status pill (solid when accepted, outlined
  `.st-open` otherwise), the title, a facts list (Venue, Presenting/Status,
  Authors, My role), the one-line finding (`.find`, from the summary; update
  it with the summary), the summary, and the links. Covers are page 1 of each
  PDF at 640px wide, `img/papers/r0N-*.webp` (pypdfium2); re-render one when
  its PDF changes. R.01's is the BigData paper's (`LangLLM/paper/main.pdf`),
  shown as an image with no PDF link until the camera-ready is posted
  (Adrian, 15 Oct); R.03's is the arXiv version's; R.06's is a CSS ruled
  sheet (`.rs-notes`). The label is "// five papers · four accepted" (R.06 is
  a study, not a paper).
  **Under each cover the venue is the headline** (option C of three, picked
  15 Oct after Adrian said the nickname labels were "not impressive at all"):
  the venue in big navy serif (`.rs-v`), a mono sub-line (`.rs-v2`), the
  paper's title in italics (`.rs-t`), then the status pill and his role.
  The two journal papers' pills say "Accepted with revisions", never just
  "Accepted".
  Adrian's wording for two sub-lines (15 Oct): R.01's says "HSS · Phoenix"
  (not "High School Symposium"; the panel's Venue row keeps the full name),
  and R.02's spells ARRSI out and says it is in China ("Workshop on
  Autonomous Research & Recursive Self-Improvement · Hengqin, China"); the
  R.02 panel has a Where row, "Hengqin, China · 10 Nov 2026". That is where
  the workshop is, not a claim that he presents there.
- **Research** runs R.01 LangLLM · R.02 Curated to Win · R.03 CompLLM ·
  R.04 portfolio optimization · R.05 Legatum robustness · R.06 advanced math.
  Curated to Win went in at R.02 on 12 Oct, after the other accepted NLP paper;
  that placement was Claude's call, so move it if Adrian asks. (Adrian swapped R.03 and R.04
  on 7 Oct). Two papers have come off,
  each with its PDF, ⌘K entry, terminal command and sitemap entry; don't bring
  either back. The Ukraine Legatum-ML paper went on 13 Sept 2026 because Adrian
  found it too similar to the Legatum robustness paper. **Earshot** (NLP
  patents and surveillance, with Michael Tarekegn) was rejected by the AI for
  Peace workshop at NeurIPS 2026, and on 2 Oct Adrian had it taken off the site
  and both résumés ("i dont think it has a place anywhere").
- **"Which model wrote this?"** (on `/demos/` since 22 Sept; it opened as a band
  atop Research that day) is
  real LangLLM data in `assets/guess-samples.json`: ten English essays, two
  per model, drawn at random with seed 20260922 from `LangLLM/data/raw`. Each
  carries the prompt's topic and stance, whether the 21-feature logistic
  regression named it (leave-one-prompt-out, `results/rq1_cell_correct.csv`),
  and every model's answer to "who wrote this?" (`data/judge`). Since 10 Oct
  each also carries `classifier`: that regression refit without the essay's
  prompt, with its five probabilities and the features pushing hardest
  toward its pick (z times the class's weight minus the mean weight). The
  build stops unless the refit matches rq1_cell_correct on all 120. The game
  quotes the whole English set: classifier 72% of 120 essays, models 23% of
  600 calls, chance 20%. Rebuild it from the repo rather than editing by hand,
  and keep the random order (the first essay happens to be a classifier miss).
- **Run the classifier** (on `/demos/`, linked from R.03 as RUN THE
  CLASSIFIER) is CompLLM's own: the 18 features of `src/features.py`, ported
  to JS line for line (`stylFeatures` in site.js; on 10 Oct it matched the
  Python on all 190 essays, every feature, and on every held-out prediction),
  and a StandardScaler + LogisticRegression(C=1) on the 190 chat-app essays
  (`assets/stylometry-model.json`). Pasted text is scored by the fit to all
  190; the ten sample essays (two per model, seed 20261010) by the GroupKFold
  fit that held out their prompt. Held out by prompt, the regression is right
  on **87.4%**; the paper's 86.3% is its random forest, so quote the 87% as the
  regression's and the 86.3% as the paper's. The percentages are real
  probabilities. It has no human option, and says so. If the JS port is ever
  edited, re-check parity against the Python before shipping.
- **Safe Routes' 80%** is one modeled trip: Exposition & Normandie to LACES by
  two buses (40 min, 750 m on foot) against walking it (118 min, 9.3 km),
  measured as the route's modeled street-crime exposure. Say "modeled", and
  name the trip where there is room.
- **Research R.05** (R.04 from 7 Oct, R.03 before), the Legatum robustness paper, links
  `papers/legatum-robustness-audit.pdf?v=2026-09-13` from three places: the
  card, the ⌘K palette and the terminal's `PAPERS` map. Bump the query in all
  three whenever the PDF changes. The PDF is the 13 Sept 2026 JHSS revision
  exactly as Adrian exported it; its title page lists both authors' emails, and
  he chose to publish it that way. Its status is "In revision" since 1 Nov (see Status pass).
