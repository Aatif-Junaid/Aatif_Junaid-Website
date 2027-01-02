# Website design system

This file defines how aatifmulla.me should look and behave. Read it before visible design work. It complements `AGENTS.md` and `CLAUDE.md`; it does not replace the copy, security, cache, or deployment rules in those files.

## Design read

This is a recruiter-facing enterprise GTM portfolio. It should feel warm, editorial, evidence-led, and technically credible. The site is a targeted evolution of its existing identity, not a template or a brand imitation.

- Design variance: 6/10. Editorial composition with controlled asymmetry.
- Motion intensity: 6/10 for the comet, 3/10 elsewhere. Expressive signature motion inside a calm interface.
- Visual density: 5/10. Scannable proof with enough detail for a hiring manager.

The warm editorial hierarchy is informed by the Claude design analysis in Awesome DESIGN.md. Only general principles are adapted. Keep Aatif's blue palette, copy, assets, and original visual identity. Do not copy Anthropic colors, marks, illustrations, layouts, or proprietary typefaces.

## Visual character

The site combines a warm paper canvas with one cool blue accent. It should read like a well-edited professional profile: confident headlines, compact evidence, and generous space around important claims.

Preserve:

- warm paper surfaces (`#EEEDE8`, `#E7E3DA`)
- warm ink (`#26241f`) and muted text (`#534e46` since 2026-12-26, when Aatif approved darkening it from `#6b655b` so it reaches 7:1 on paper)
- blue accent (`#2f7fb3`) with accessible dark variants (`#226aa0` for filled buttons and markers, `#1f5575` for display type and numbers), the link blue (`#194e76` since 2026-12-26, darkened from `#226aa0` so links reach 7:1 on paper; a text link turns to the main ink on hover), and the label ink (`#063c82`, `--blue-ink`), defined but used by no rule since 2026-12-26; kickers use the muted text colour
- Playfair Display for editorial headings and Inter for clear body text
- the comet timeline as the signature visual
- glass-like tiles as a web approximation, used only where elevation communicates grouping

Avoid adding new accent colors, dark theme bands, generic gradient text, excessive glow, decorative dots, fake product mockups, or repeated card grids.

## Typography and copy

Playfair Display carries names, section titles, case-study titles, quotes, and major numbers. Use only weights 500 and 600, with a 0.98-1.15 line-height and restrained negative tracking. Inter carries navigation, body copy, labels, and controls at weights 400, 500, and 600. Running text uses a 1.6 line-height and stays near 65 characters per line where practical. Labels use no more than 0.08em tracking unless a specific compact control requires less.

Copy is part of the design:

- use no em dashes
- prefer concrete language and active verbs
- make evidence easy to scan
- lead experience bullets with documented numbers
- preserve the approved Aiseberg, Aisepedia, Splunk/Cisco, and POLITICO framing
- keep positioning consistent with GTM & Enterprise Growth

The type scale, on every page:

- Seven sizes: 14, 16, 18, 24, 32, 48 for case-page titles, and the name at `clamp(2.5rem, 4.15vw, 3.75rem)`, 60px at 1440 (`clamp(2rem, 7.5vw, 2.625rem)` on phones). Every text element uses one of the `--text-*` tokens; nothing renders below 14px.
- Section titles are 32 at weight 500. Item titles (play titles, card titles, h3) are 24 at weight 500; numbers and lead words keep 600. Page titles are weight 500 everywhere.
- Body text never runs past about 70 characters: `max-width: 56ch` in Inter, whose `ch` is wide.
- One header on every page: the flat 68px bar, with the same wordmark everywhere, the AM mark as an image plus the serif blue name (the mark alone on phones, on the homepage up to 1000px and on the other pages up to 820px so the row stays on one line at the default text size; drawn once, never also as a background). Page chips, Home included, share one light-blue treatment. The last chip on every page is LinkedIn (Aatif, 2026-12-15), so the profile is one click away from anywhere: the mark plus the word above 1100px, the mark alone on a 44px chip from 1100px down so the header stays one row, and hidden below 350px where three chips cannot share the row (358px and under on the policy and 404 pages, whose Selected work chip is wider than the Home chip the other pages show). On phones it keeps only the page links, 14px on 44px targets; the in-page anchors are one scroll away, and there is no hamburger menu. One hero: left-aligned, kicker over title over lede over actions. The homepage geometry is the site's one signature.
- One footer on every page (Aatif, 2026-11-27): the serif name and tagline, then LinkedIn, GitHub, and Résumé (PDF) as text-only outline chips; the page links Home, Selected work, GTM workflows, and Field program, with the current page marked in plain ink (two rows of two below 600px, one row from 600px up since 2026-12-27); the footer line; the policy links; and the copyright last. The homepage adds only the comet control (the Google preferred-source button was removed on 2026-12-26: the response header had blocked it since it was added, and Aatif chose to remove it rather than widen the header). Event and policy footers sit in the 1040px frame.
- Experience logos sit centred in one 112px chip, 50px tall (44px on phones), so every card header shares a left edge.
- Two radii: 16px for cards, 8px for controls. Circles only for real markers and the headshot.
- One shadow, `--tile-shadow`, on cards only. Icons, buttons, chips, and node circles carry none. Metric tiles carry no icons.
- Two buttons: filled and outline, both 48px tall, 14px at weight 500. Outline text is the deep blue on every page, and every outline button fills with the primary blue on hover. Every closing call to action has one filled primary, Email me; the Selected work and GTM workflows heroes stay outline only. The comet toggle is a quiet text control.
- Motion budget: the comet is the one continuous movement on the site. Reveal-on-scroll runs once; buttons and chips lift by a pixel or two on hover, but cards never move: a card that is a link (the three Selected work cards on the homepage) brightens on hover, the other cards do not change (2026-12-27; before that every card brightened), and the Experience card the comet passes glows in place, so nothing hops while the page scrolls. (The hero name's glint, a light band that once crossed the name, was removed with the unused styles on 2026-12-26; it had not run since the hero became a profile card.) No looping or repeated sweeping gradients, travelling dots, spinning rings, or icon entrances.
- Experience cards are two columns on desktop: description and bullets on the left at about 75 characters, number tiles two-across on the right. A card without tiles runs its text the full card width, so the tile column does not read as an empty gap. Phones stack.

Labels and headings, on every page:

- Section headings are the plain word: Experience, Education, What I built, The build, The bet. A call to action keeps its sentence. No small label sits above a heading.
- No small-capitals labels anywhere except dates (`SEPT 2025 - OCT 2026`). Metric labels, badges, node types, verb labels, and kickers are ordinary text at 0.78 to 0.95rem.
- No pills. A badge is plain text. The four verb pills under the How I work diagram and the Aiseberg loop are gone.
- No arrows on links, chips, or Show more controls. A caret stays only where it marks an expandable block (the Decision systems disclosure).
- The header nav reads the same on every page: sentence case, 0.875rem, weight 500.

## Layout and hierarchy

The general content container caps at 1280px with responsive 20-64px gutters and a 12-column desktop grid. The homepage hero box stays 1400px wide so the geometry does not move, but its text column sits on the same 1280px edge as every section. The signature Experience composition remains at its established 1380px width so the comet geometry does not shift; since 2026-12-27 its heading and cards sit on the page column inside that box (both edges from 1381px, the right edge from 769px), and the comet canvas is centred on the window. Desktop navigation is normally one 68px row and wraps when enlarged text needs more space. Mobile layouts collapse to one column below 768px and never depend on horizontal page scrolling.

Use a 4px base spacing system. Major sections use 48px vertical padding on desktop and 40px on phones, so two adjacent sections sit 96px apart on desktop and 80px apart on phones. Section headings sit 48px above their content on desktop and 32px above it on mobile. Education and capability groups use flat editorial groupings with hairlines. Work and Approach use a consistent two-column editorial matrix with shared rails and row rhythm, collapsing to one column on mobile.

The homepage hero is a profile card (Aatif, 2026-12-15): the name, the positioning line, the current role and location on one line, one highlighted line, then three actions. Since 2027-01-02 (Aatif) the highlighted line is about Lab0, the current company, in two short sentences a reader can scan: what Lab0 builds, and that he is its first GTM hire. It states scope only, like every Lab0 line. The Aiseberg proof (the 13-member design partner program and the first signed enterprise deal) sits in the first Selected work card directly under the hero. Connect on LinkedIn is the one filled primary; Email me and View résumé are outline. The first screen has to say who he is, what he does now, where he is, and how to reach him, so the earlier rule that kept contact and social links out of the hero is retired. On phones the primary reads LinkedIn so all three share one row at 375, and the location sits on its own line.

Case studies follow one repeatable evidence structure:

1. Problem
2. Decision
3. Messaging or artifact
4. Measured result
5. Attribution boundary

Use flat editorial bands, hairlines, and spacing before adding another tile. Real screenshots, documents, or public links are preferred over decorative illustrations. Never publish confidential or private-brain material.

## Components

- Buttons use the 8px control radius; there are no pills. One filled blue button indicates the primary action; secondary actions use a light surface and visible border.
- Content tiles use a 16px radius, a restrained blue-tinted shadow, a translucent warm-white surface, and a solid fallback when transparency is reduced.
- Smaller proof modules and media use an 8px radius. Buttons and compact navigation destinations use the same 8px radius. Circular shapes are reserved for real markers and the headshot.
- Most content remains flat. Elevation is reserved for Experience cards, evidence artifacts, and the primary case-study invitation.
- Photographs are rare and informational, never decorative: at most one per page, the full width of the content column, 16:9, with a one-line caption that names the date and the source. Keep the PMM 2.0 stage photo in the field program write-up.
- Metrics use large Playfair numerals, concise Inter labels, and tabular figures when comparison alignment matters.
- Navigation links use semantic anchors. The wordmark always returns to the homepage.
- Focus states are visible, high contrast, and unobscured by the sticky header. A section or card that only receives focus because a link pointed to it (the skip link, an in-page link) shows no ring (Aatif, 2026-12-26): Safari drew that ring round the whole section after a mouse click. Links, buttons, and every other control keep their ring.

## Motion

The comet communicates career progression and remains the site's signature motion. On desktop it starts 32px to the left of the first Experience marker, makes one compact left-hand hook, and follows its spiraling path behind the full-width Experience stack. The head eases toward the scroll position (about 70ms) rather than being pinned to it, so it glides instead of shaking. The Experience cards are near-solid on desktop (96%) so the dust passes behind them, never through them. Render it as one atmospheric form with a large luminous, borderless coma, a readable inner filament, a moderately long tapered blue stream, silky mist, and fine dust. The matter around it is dust and gas, never glitter: no bright points, no warm or gold flecks, nothing that twinkles. Each grain or wisp eases in, floats slowly in no preferred direction, and swells as it thins out, the way real matter disperses. While the comet moves, matter is dropped at the head and left behind on the recorded path; at rest it lies along the tail. It never streams, falls, or rains away from a head that is standing still. The head must remain visually dominant over the tail, and the distant wake should dissolve gradually without becoming a permanent route line. Every tail layer must follow one smoothed recorded trajectory with continuous curved joins, including during fast scrolling. A subtle low-frequency wave may soften the inner filament, but it must reconnect at both ends. Keep the canvas at full opacity and control softness inside the gradients and particles. Do not use a hard nucleus, outline, blown-out flare, dense particle cone, angular turn, or dotted trajectory. Keep the head with the scroll and ease the direction and trail separately. Keep drawing work lightweight. Do not carry it onto other pages. Pause it automatically when off-screen, stop it for reduced-motion users and on phones (under 768px), and do not add a visible pause control unless the owner requests one.

Other motion supports hierarchy or feedback only:

- reveal content once as it enters the viewport
- animate only `transform` and `opacity`
- keep hover lift subtle
- avoid `transition: all`
- avoid continuous decorative motion competing with the comet
- disable or simplify all nonessential movement under `prefers-reduced-motion: reduce`

## Responsive, accessibility, and performance

- interactive targets are at least 44px on mobile
- section anchors account for the sticky header
- every meaningful image has alt text and explicit dimensions
- decorative visuals are hidden from assistive technology
- keyboard users can reach every action and always see focus on links, buttons, and controls (a section reached through an in-page link or the skip link takes focus without a ring)
- browser zoom remains enabled
- no horizontal page scroll at 375px
- preserve semantic headings, skip links, and reduced-motion support
- keep the dependency-free HTML, CSS, and JavaScript architecture
- reserve layout space for media and lazy-load below-fold images

Every visible change must be checked near 1440px and 375px before deployment.

## The current editorial system

Every page uses the self-hosted Inter and Playfair Display fonts and the warm paper and blue tokens in `assets/css/site.css`. These rules describe the current homepage and take precedence over the earlier notes below.

- The homepage opens with Aatif's name, the GTM & Enterprise Growth label, one proof line, and two actions: Explore my work and View résumé.
- Three selected case studies precede the career timeline: the first enterprise deal, subscription revenue analysis, and a GTM workflow demonstration with human review.
- The comet starts at the first Experience marker and follows the scroll through the timeline. Under 768px there is no comet, no card glow, and no comet control (Aatif, 2026-12-26, after the phone audit: in the narrow gutter it read as a stray blur). Reduced-motion settings suppress the comet. The approach and toolkit follow Experience, above Education and Contact.
- Design partner quotes appear in the relevant case study as attributed product feedback. The PMM 2.0 stage photo sits below the introduction to the field program write-up.
- The share image uses the professional portrait, name, and GTM & Enterprise Growth label.

## The premium pass, 2026-09-16

The rules below came out of a full review against premium, minimal design. They override anything earlier in this file that disagrees.

- No title is gradient-filled or glows. Every title is solid, the homepage name and case-page titles in the deep blue.
- No boxes inside boxes. Inside a card, a metric is a Playfair number over a hairline, not a tile; panelists are a comma list; the MBA gap entry sits between two hairlines. The playbook result blocks put the number on paper with a hairline above, never white on a gradient. The contact intro is plain text.
- Motion: sections fade in, they do not rise, and nothing staggers. Every transition runs 0.2s ease. The comet is the one continuous movement.
- One spacing system on every page: 48px section padding on desktop, 40px on phones, including case pages. Play cards use 48px inside.
- Playbook and GTM Systems follow the homepage: its 1280px frame and left edge, the same solid deep-blue title as the homepage name, at the same size (60px at 1440; since 2026-12-15, when the gradient and glow came off), an italic serif tagline at 32, its outline buttons and hero spacing. The event and policy pages read in a 1040px frame, footer included. An experience card without number tiles runs its text the full card width (since 2026-11; before that it kept one 56ch column, and a two-column split was tried on 2026-09-16 and withdrawn). Education rows carry no shadow, and their points are 14px in the wider right column. A metric whose value is a word (Splunk, Peepal Centennial) keeps value over label at 24px. The case-page call to action is left-aligned: heading, buttons, and repository chips share one edge.
- Four blues do the work: deep blue (`#1f5575`) for display and numbers, the accent blue (`#2f7fb3`) for rails, dots, and the focus ring, the fill blue (`#226aa0`) for filled buttons and activation markers, link blue (`#194e76`) for links and, since the content pass of 2026-12-26, for the small blue text that measured lowest in the deep blue: Experience dates, header and footer chips, the hero proof line, and four 14px labels on GTM workflows. Other 14px text in the deep blue (step labels and partner names on Selected work, fold titles, outline button text) is unchanged and measures 6.85:1 on paper. Inline code and column-name chips read in the main ink on their sky tint. Since the links were darkened on 2026-12-26 the link blue and the deep blue are close in tone; a link is told apart by its underline. Sky and sky-bright are tints. Navy and the mid blue are retired.
- Serif headings sit at weight 500; numbers and lead words keep 600. Bold in running text is Inter 600 in the main ink, at the size of its sentence, and marks scan anchors only: a role name, the metric or outcome a recruiter looks for, or the key term of a sentence. At most two bold spans in a paragraph or list item, and never a whole sentence (content pass, 2026-12-26). Italic Inter is not used for descriptions or footnotes; italics stay on the tagline and the testimonials. The footer line is upright since 2026-12-27: no Inter italic file is loaded, so the browser was slanting it.
- Letter-spacing has three values: -0.02em on display type, none on body, 0.06em on the small-capital dates. The hero name keeps its own. Line-height has three: 1.15 on headings, 1.4 on compact labels, 1.6 on body, with display type tighter.
- Every heading is left-aligned, the Toolkit included. Closing invitations may centre.
- The social image mirrors the hero: plain kicker, the gradient name, the italic tagline, the four verbs as plain words, and no letterspaced capitals. Since 2026-11-16 the kicker is GTM, San Francisco and Bengaluru, the tagline "I make technical products easy to buy.", and the verbs Research, Prospect, Qualify, Close (og-image v=11, rebuilt as an HTML card in the same layout and captured at 2400 by 1260 in headless Chrome). It carries no role cards. Regenerate it whenever the hero copy changes and bump its version.
- On desktop and tablets the homepage hero fills three quarters of the first screen together with the 68px header, its content centred and the tagline at 48, so Experience starts one scroll down. On phones it sizes to its content (32px above, 16px below) and `--hero-nudge` is 8px, so no empty bands sit above the kicker or below the buttons; the triad field is anchored to the kicker's row so it keeps its place beside the name. The hero block is opened out by `--hero-nudge` (24px): the kicker sits one step higher and the buttons one step lower than the base spacing, and the triad field sits three steps right on desktop (769 to 1024px keeps its own placement) and one step lower than its original position, at 108% scale grown around the triad. From 769 to 1024px it sits to the right of the text, centred on it; at 768 and below there is none, by the owner's call. The tablet placement uses a crop of the SVG around the triad and its three labels, sized by `--u` (px per SVG unit, never below 0.62px, where the labels start to render badly), with only the outer edges misted. The hero carries no method band. The approach section, titled How I approach problems (My approach in the nav), sits after Education as glass cards, the same tile as Experience and Selected work, with 24 serif titles at 500 over 14 ink-soft text, two across on desktop and stacked on phones (four cards until 2026-12-27, two since). Nav labels never wrap; from 769 to 980px the homepage header shows the mark alone so its links fit on one line (860px until 2026-12-26; with the LinkedIn chip the row did not fit until 978px, so Aatif approved 980).
- Each fact appears once on a play: bullets carry the actions, the result block carries the number. Disclosure controls say Show, never See. An open control reads Show less everywhere (2026-12-27; folds said Hide before).

## The phone pass, 2026-09-16

Phones are not a scaled-down desktop. Below 768px:

- Body text is 16px with a 1.55 line-height, never 14px. Captions, footnotes, descriptions, and labels may be 14px. Since 2026-12-26 (Aatif, after the phone audit) the role description on each Experience card is 16px (at every width since the content pass of 2026-12-26; it was 14px on desktop, smaller than its own bullets), and descriptions, bullets, and card copy read in the main ink; dates, company lines, and number labels stay 14px and soft. Section titles are 24px, role titles 18px, metric numbers 24px, the tagline 18px.
- Cards keep their frames and glass on phones, the same tiles as on desktop. A frameless version was tried on 2026-09-16 and withdrawn the same day: it read as plain. Only the backdrop blur is off below 768px, where the flat background gives it nothing to blur; the sticky header keeps its blur.
- Neighbouring targets sit at least 12px apart; every target is 44px, the header mark included.
- Fold rows use short labels from `data-short`; the full title stays in the accessibility tree. The first play starts open on phones (`data-phone-open`).
- The playbook index is five single-line rows. Below 600px, where topic and result no longer fit one line, each row shows only its result; the topic stays in the link name. The toolkit keeps its four logo groups, two across. The contact action fills the width. Note labels read inline with their sentence.
- Metric labels are two or three words.
- A fold inside a card, and a card inside a fold, carry no frame of their own on phones.
- The phone header is 56px (2026-12-26). On the homepage it carries a Contact chip before LinkedIn; under 481px its two page chips read Workflows and Work so the four fit one row, with the full names kept as the links' accessible names.
- An odd last number tile takes the full row on phones, so no tile sits beside an empty cell.
- A fold that opens taller than 70% of the screen ends with a Close control on phones; it shuts the fold and returns to its summary.
- Buttons, chips, and card links dim slightly while pressed on touch screens.
- On the phone homepage (2026-12-26) the three Selected work cards are title rows at 18px with no description; each case page carries the detail. The Quantum and Peepal cards open as their header and first row of numbers, with the description, bullets, and third number behind Show more (`data-phone-fold`). Lab0, Aiseberg, and POLITICO stay open.
- The header Home chip is the word Home at every width, never an icon. The LinkedIn chip is the one exception: its mark is recognised on its own.
- The two approach cards are a title and one line each, in a single column on phones. Nothing in that section folds. (2026-12-27: there were four; the two cards that named frameworks were removed.)

## Refinement rules (2026-12-15)

- An evidence image carries one frame, on the image. Its figure has none. Quotes sit on a hairline in equal columns, with no tint, stripe, or decorative glyph.
- A card's last line of content carries no bottom margin, so the space under the content equals the space above it.
- In Experience, the section title and the MBA row sit on the cards' left edges.
- A hairline spans the content column it belongs to, never the gutters beside it. The header line is the one full-width line.
- A focused card keeps its 16px corners; the 8px focus radius is for links and controls.
- Header links share the chips' baseline; their hover underline sits under the word.
- Cards in one row keep their controls on one line, and labels under a row of diagram nodes share a baseline.
- Nothing staggers: elements that reveal together fade together.
- GTM workflows opens on the idea, not the tools: hero, The pattern, The workflow, The build, Lifecycle work, the Toolkit, and the invitation. A node that is in the export but not active is drawn hollow and dashed and labelled "Not active" (Aatif, 2027-01-02; it said "Disconnected" before, which the export and the recording did not bear out). Credentials read as rows, like the Core stack: three, the ones the export uses.
- On Selected work, a case's limits note and the page it cites share one row above 900px: the note on the left, the evidence image on the right with its caption underneath, on the same two columns as the quotes. Below that they stack. The index starts on the hero's left edge.
- The event page is an article: each heading sits 24px above its text (the wide pages keep 48px above cards). Its hero carries no button, because the header chip already links to Selected work; the photo follows the hero directly. The result opens with the number (36), not a spelled-out sentence.
- On the homepage each figure has one home per Experience card (Aatif, 2026-12-15): the tiles carry the numbers, and the bullets say only what the tiles do not. The Splunk deal is the exception: it stays a sentence, because it must carry "helped land alongside the founder" and "a Cisco company", so it has no tile.
- Card height follows recency. The two oldest roles are compact: EnCloudEn is a one-line row like the MBA row, and Peepal states its promotion in one sentence.
- Core stack on the homepage is one row of eight names. What each tool does lives on GTM workflows.
- GTM workflows tells the workflow once, in the diagram (Aatif, 2026-12-15). The build and the Toolkit start closed at every width (`data-closed`) and read as rows: title, one line of what is inside, and the control. A fold that starts closed opens in full, with no second Show more inside it. The one exception is Three Google Sheets tabs, where the three column lists stay folded because each is a long list of field names. A link to something inside a closed fold opens it on arrival.
- Each honesty statement has one clear home. The workflow intro says it is a demonstration, not a production system. The two known limits are bullets at body size, never a grey footnote.
- The Aiseberg section leads with its result. The page ends on the invitation, with one line on why the work matters above the buttons.
- A case on Selected work reads in this order (Aatif, 2026-12-15): the title, one sentence of what he did with the employer named, the result, its limit in one small line, then a closed fold, How I did it, holding the context and the decisions. No topic label sits above the title and no Outcome or Evidence heading sits above the result or its limit. Every fold starts closed at every width.
- The first case shows one quote, the one that corroborates the deal. Its screenshot and second quote sit inside the fold.
- On the event page each fact has one home (Aatif, 2026-12-15): his role sits once, in the hero; the date and the event name once, in the hero line; the photo caption is a few words. The panel opens with where the panelists came from. A lesson states what the event taught, not his role again.

## The polish pass, 2026-12-27

Small corrections from a measured audit of colour, spacing, and scrolling. They override anything earlier in this file that disagrees.

- One bullet on every page: a 6px dot in the accent blue, 17.6px (1.1rem) from the text edge, centred on the x-height of the first line (`top: calc(0.6em + 1px)`). The homepage dots were the pale sky tint and the article pages used an 8px dot with a 23.2px indent.
- Bullets on GTM workflows and Field program read in the main ink, like the paragraphs above them.
- The name in the header and the footer is the link blue (7.49:1 on paper). The header name turns to the main ink on hover, as the footer name does.
- The in-view case card on Selected work is lit the same way as the Experience card the comet passes: the sky border and a 1px sky ring over `--tile-shadow`. Its fill does not change.
- Selected text is the main ink on the sky-bright tint (12.46:1).
- Every text control fades its hover colour over 0.2s. A control that lifts on hover settles back while it is pressed. Logo links lift 2px and do not scale.
- The header sits on the content column from 769px up: above 1280px the mark and the last chip share the content edges, and the hairline stays full width. From 390px to 768px the last chip ends on the page gutter.
- On phones the fold tiles on GTM workflows use the tile tokens, a fold control keeps the width of its longer label so opening it never re-wraps the title, and every homepage card has 16px padding on all four sides.
- On phones every section heading sits 32px above its content, Selected work included, and every page starts its first line where the homepage does (32px under the header, 24px from kicker to title).
- From 769px the three Selected work cards share two rows, so each description starts on the same line whatever the title's wrap.
- The timeline dot is level with the date of its card, and a build-step dot is level with its label.
- A caption label (the evidence figures on Selected work) is the muted text colour, like the photo and video captions.
- An in-page link lands 24px under the header at every width. Smooth scrolling starts once the page has loaded, so a page opened on a `#hash` lands at once.
- Under reduced motion the timeline dot and the skip link carry no transition.
- Policy and contact-privacy links draw their underline through descenders, like every other text link.
- On GTM workflows the three Google Sheets cards share their rows from 769px, so opening one column list never moves the other titles. On phones the header mark starts on the text column.
- Print (2027-01-02): a printed page carries every section. Closed folds open for the print and close again afterwards (`site.js`), the rules that hide collapsed bullets, build steps and folded cards apply on screens only, and the open and close controls are left off the paper. Paper with margins is narrower than 769px, so the phone rules and the phone media query apply while a page prints: the fold script stands aside from `beforeprint` to `afterprint`, and the two phone rules that hide text (Selected work descriptions, the second line of a slim Experience row) are overridden in print.
- Tiles carry no backdrop blur at any width. Behind a tile there is only paper and the soft colour field, so the blur changed no tile surface by more than 6 of 255 (eighteen edge pixels on two images inside tiles change by up to 39 of 255), while in a software-compositor test it took most of the compositing time per frame on Selected work (13.8ms to about 4ms) and about a third on the homepage. The translucent fill, border, inset highlight and shadow stay, and the sticky header keeps its blur.

