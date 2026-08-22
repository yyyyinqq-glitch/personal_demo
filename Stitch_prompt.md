# Stitch Prompt — Personal Website Prototype
> Feed each "PROMPT" block separately into Stitch — one block per screen.

---

## GLOBAL STYLE SYSTEM
> Include this at the top of every prompt block below.

```
Visual identity: warm cream background (#FAF7F0), pixel-art isometric decorative icons,
clean hard edges (no blur, no glassmorphism, no gradients).
Color palette — background: #FAF7F0; text: #202124; muted text: #6B7280;
primary blue: #2F6BFF; yellow accent: #F8D66D; pink accent: #FFB3C1;
blue accent: #A7D8FF; green accent: #BDECC8; CTA orange-red: #FF6B4A; border: #E5E0D8.
All cards have 1px solid #E5E0D8 border and a very soft 2px shadow. No thick shadows.
Typography: Inter or similar clean sans-serif for body; bold display font for name/headings.
No photos. No human avatars. Use flat colored rectangles or pixel icons as placeholders.
```

---

## PROMPT 1 — Homepage

```
Design a personal portfolio homepage. Background color #FAF7F0.

TOP: A fixed navigation bar with a thin 1px bottom border (#E5E0D8).
Left side of nav: a small logo or name "YY" in bold.
Right side of nav: four text links — Home · About · Works · Contact.
"Home" is highlighted in #2F6BFF. All nav text is small, clean, no decoration.

HERO SECTION (full viewport height):
The center of the screen shows a large bold name "Yiyi" (display font, ~72px) and
directly below it a one-line tagline in #6B7280: "Builder · Thinker · Creator".
Below the tagline: two small pill buttons — "View Works" (filled #2F6BFF, white text)
and "Say Hi" (outlined, #202124 border).

Scattered around the center name — NOT in a grid, placed organically at different angles —
are 6 floating mini widget cards:

Widget 1 (upper-left, slightly rotated -2°): A sticky note card with #F8D66D background.
Title "Currently Exploring" in bold 11px. Body text: "Generative UI · Design Systems".
Rounded corners 8px. Size roughly 160×90px.

Widget 2 (upper-right, rotated +1.5°): A mini music player card, white background,
1px #E5E0D8 border. Shows a pixel-art music note icon, track name "lo-fi study beats",
a thin progress bar in #2F6BFF, and a ▶ play button. Size ~180×70px.

Widget 3 (left-center, rotated -1°): A folder-style card with a tab at the top,
#A7D8FF background. Label "Projects / 2026". Inside: two short text lines as file names.
Size ~150×100px.

Widget 4 (right-center): A notification-style card, white background, rounded corners 12px,
1px #E5E0D8 border, soft shadow. Shows a small colored dot (green #BDECC8), bold title
"New project dropped", and a small subtitle text. Small "View →" link in #2F6BFF.
Size ~200×80px. Do NOT style this like Apple AirDrop or any OS system UI.

Widget 5 (lower-left, rotated +2°): A sticky note with #FFB3C1 background.
Hand-written style label "Note to self:" and one line of italic body text.
Size ~140×80px.

Widget 6 (lower-right): A mini project preview card, white background, 1px border.
Top half: a solid colored rectangle (#A7D8FF) as image placeholder.
Bottom half: project title in bold 12px + two small pill tags (#BDECC8 background).
Size ~160×120px.

BELOW HERO: A short centered section — headline "Selected Works →" and a row of
3 small teaser cards (each with a colored placeholder block on top, title below).
```

---

## PROMPT 2 — About Page

```
Design an About page. Background #FAF7F0.
Same fixed nav bar as homepage. "About" link highlighted in #2F6BFF.

PAGE LAYOUT is intentionally asymmetric — not a two-column resume.

TOP SECTION (full width, generous padding):
Left side (~55% width): Large heading "Hi, I'm Yiyi." (~48px bold).
Below heading: 2–3 short paragraphs of body text in #202124, line-height 1.7.
Muted subtext in #6B7280 under each paragraph.

Right side (~40% width, offset lower than left): A "Status Board" mini panel —
white background, 1px #E5E0D8 border, rounded 12px, padding 20px.
Title "Currently" in small bold uppercase #6B7280.
Three rows, each with a small pixel-style emoji icon on the left:
  📖  Reading: "Thinking in Systems"
  🛠  Building: "Personal website v3"
  🎵  Listening: "Tame Impala — The Slow Rush"
Each row has a small #BDECC8 pill tag label on the right.

MID SECTION: "Things I Like" tag cloud.
Heading "A few things about me" in bold 24px.
Below: a loose cluster of pill tags in various accent colors (#F8D66D, #FFB3C1, #A7D8FF, #BDECC8).
Tags read: Design Systems · Coffee · Lo-fi Music · Open Source · Typography · Cats · Side Projects.
Tags have 1px border, rounded-full, font size 13px. Scattered slightly, not in a rigid row.

BOTTOM SECTION: A minimal text-only timeline.
Heading "Journey" in bold 24px.
A vertical line on the left, with 3–4 timeline entries. Each entry:
  - Year label in #6B7280 bold small text
  - Role/event title in #202124 bold
  - Short one-line description in #6B7280
No icons, no photos — clean typographic timeline only.
```

---

## PROMPT 3 — Works Page

```
Design a Works/Portfolio page. Background #FAF7F0.
Same fixed nav bar. "Works" link highlighted in #2F6BFF.

TOP: Page title "Works" in bold 48px. Below it: a short subtitle in #6B7280.

FILTER BAR: A row of small pill buttons below the title — "All" (filled #2F6BFF, white),
"Design", "Dev", "Writing" (all outlined, #E5E0D8 border, #6B7280 text). Gap 8px between pills.

PROJECT GRID: A masonry-style or staggered layout with 3 columns (not a uniform grid).
Some cards are taller, some shorter. At least 4–5 project cards visible.

Each project card:
- White background, 1px #E5E0D8 border, rounded 12px, soft shadow.
- TOP of card: a solid colored rectangle as image placeholder.
  Use different accent colors for each card (#A7D8FF, #F8D66D, #FFB3C1, #BDECC8, #FF6B4A at 30% opacity).
  Height of placeholder block varies per card (80px to 140px).
- BODY: Project title in bold 15px, then one short description line in #6B7280 13px.
- BOTTOM: 2–3 small pill tags (#F8D66D or #BDECC8 background, 11px text).
  And a small "View →" link in #2F6BFF on the far right.

Cards should be rotated very slightly (0.5°–1.5°) alternating left and right,
giving a "pinned on board" feel — NOT all perfectly aligned.

Annotate hover state: card lifts with slightly larger shadow and rotates back to 0°.
```

---

## PROMPT 4 — Contact Page

```
Design a Contact page. Background #FAF7F0.
Same fixed nav bar. "Contact" link highlighted in #2F6BFF.

LAYOUT: Centered single column, max-width 560px, vertically centered on page.

TOP: A pixel-art style decorative icon (abstract — NOT a human face or avatar).
Could be a small pixel envelope, a pixel star cluster, or a small isometric mailbox illustration.
Size ~80×80px. Centered.

Below icon: Heading "Let's connect." in bold 40px, centered.
Below heading: One short friendly line in #6B7280, centered —
"I'm always up for a good conversation, a collaboration, or just saying hi."

CONTACT CARDS: Three cards in a horizontal row (or vertical stack on mobile).
Each card: white background, 1px #E5E0D8 border, rounded 16px, padding 24px.
Centered content inside each card.

Card 1 — WeChat:
  Pixel-art icon (small green WeChat-style logo, no official brand mark).
  Label "WeChat" in bold 14px.
  A dotted-border square box (80×80px, #E5E0D8 dashed border) labeled "QR Code" in #6B7280 center.

Card 2 — GitHub:
  Pixel-art icon (simple octocat-style silhouette or abstract code icon).
  Label "GitHub" in bold 14px.
  Username "@yiyi" in #2F6BFF as a link.

Card 3 — Xiaohongshu (RedNote):
  Pixel-art icon (simple abstract star/note shape, NOT official brand mark).
  Label "小红书" in bold 14px.
  Username "@yiyi" in #FF6B4A as a link.

BELOW CARDS: A minimal contact form.
Two input fields (Name, Message — each with 1px #E5E0D8 border, rounded 8px, #FAF7F0 background).
Message field is taller (textarea ~100px).
Below form: a send button, full-width, #2F6BFF fill, white text "Send a message →", rounded 8px.
```

---

## TIPS FOR BEST STITCH OUTPUT

- Feed one PROMPT block at a time (do not paste all 4 at once)
- Always paste the GLOBAL STYLE SYSTEM block first, then paste the page prompt
- If the output is too "SaaS-like": add to the prompt — *"This is NOT a corporate site. Make it feel like a personal creative space. Asymmetric layout. Playful."*
- If colors are wrong: explicitly list hex values again at the end of your prompt
- If widgets look too uniform: add — *"Cards should be at slightly different sizes and very slightly rotated, not perfectly aligned"*
