# Changelog

All notable user-facing and repository-maintenance changes are recorded here. The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/). The site does not publish numbered releases.

## Unreleased

### Added

- One photograph on the event page: Aatif opening the room at PMM 2.0 in San Francisco, microphone in hand, the audience in frame, full width under the hero, with a one-line caption naming the date and the headcount. The other pages stay as they are.
- Dependabot version updates for the pinned GitHub Actions.
- Architecture, development, security, contribution, and focused operational runbooks.
- A remote-only Claude web-session hook that installs a pinned, checksum-verified PowerShell validation dependency.
- One local check shared by pre-commit and CI.
- Shared JavaScript assets.
- A website-specific design guide for consistent future visual work.
- A recruiter-friendly case-study index and two real Aisepedia artifact previews with links to the live pages.

### Changed

- A-05: on Selected work one caption heading was a level 4 directly under a level 2. It now reports as level 3 to screen readers (`aria-level="3"`); it looks the same.
- E-04: the error page carries `noindex, follow` again and no longer names itself as canonical. The tag was lost in a CSS cleanup on 2026-08-31, which left `/404.html` indexable under the title "Page Not Found".
- V-13: with Reduce transparency on, the flat Education rows turned into filled boxes with the logo flush against the edge. They stay flat rows on hairlines, as they are for everyone else.
- X-03: Safari before version 16 does not know `overflow-x: clip`, so the homepage could scroll sideways by 161 to 462px on desktop, where the hero drawing runs past the right edge. `overflow-x: hidden` now sits in front of it as the fallback; current browsers still use `clip`.
- X-01: in Firefox and desktop Safari, between 769 and 1100px wide, the LinkedIn chip dropped to a second row, so the header was 109px tall instead of 68px on every page. The chip now has an explicit 44px width and the header is one row in all three engines.
- V-15: between 769 and 999px wide the role titles on the Experience cards were sized fluidly, 18.5 to 23px, off the type scale. They are 24px there, as on wider screens. Phones keep 18px.
- F-08: the phone header measured 57px, one more than the 56px in the design guide, because the hairline was added on top. It is 56px including the hairline.
- V-16: with Reduce motion on, the header chips still lifted 1px and the hero buttons 2px on hover. They now stay still, like the other buttons.
- V-14: the workflow step titles on GTM workflows asked for weight 700, which the Playfair file does not have. They now ask for 600, the weight already drawn, so no browser can synthesise a bold. No visible change in Chrome.
- V-12: on phones the Selected work quote was indented 13.6px from the text above it, left over from when it had a frame. It now starts on the same edge as the card text.
- V-10: on phones the two rows of footer page links touched (0px apart). They are 12px apart, the minimum between neighbouring targets.
- V-09: on phones the section headings on the homepage and GTM workflows sat 24px above their content; the design rule is 32px. They now sit 32px above it. Selected work on the homepage and the event article keep their own 24px.
- V-08: on phones the role sentence in the Field program hero was 14px soft grey over five lines. It now reads in the main ink, like the other phone descriptions.
- V-07: on desktop the role descriptions on the Aiseberg, POLITICO, Quantum, and Peepal cards ran 84 to 93 characters a line. They now keep the 56ch measure, like the bullets under them. The Lab0 card, which has no tiles, is unchanged.
- V-06: the single quote on Selected work ran to 94 characters a line and ended on one word. Its column is 32rem instead of 40rem, about 70 characters a line.
- V-05: between 1001 and 1024px wide the hero years line ran under the hero geometry, where its contrast fell to 3.66:1 in places. In that band it now keeps the 56ch measure and wraps before the drawing.
- V-04: the keyboard focus ring on the workflow video was cut off by its frame and could not be seen. It is now drawn inside the frame.
- V-01: with the system setting Reduce transparency on, the filled Email me button (homepage and Field program) and the error page button showed a white label on a near-white fill, 1.09:1. The solid fallback no longer overrides the filled button, so the label is back on the blue at 5.77:1. `site.css?v=132`.
- F-07: the Close control at the end of a long fold is re-checked when the screen is resized or rotated, not only when the fold opens.
- F-02: a link whose hash has broken percent-encoding (for example `#%E0%A4%A`) no longer stops `site.js` on Selected work and GTM workflows. It used to throw, which left the workflow video paused and the header offset unset. `site.js?v=18`.
- Shorter homepage on phones (Aatif, 2026-12-26, "Shorten it"). At 360 wide the page goes from 9.5 screens to 8.4 (7,636px to 6,738px) and Experience starts 0.5 screens sooner. Desktop is unchanged. `homepage.js?v=35`.
  - Selected work: three title rows, no description. Each case page carries the detail.
  - Quantum and Peepal: the card opens as its header and first row of numbers; the description, bullets, and third number sit behind Show more. Lab0, Aiseberg, and POLITICO stay open, and EnCloudEn was already one row.
- Phone fixes three to five from the audit (Aatif, 2026-12-26, "Apply 3 to 5"). Desktop is unchanged. `site.css?v=131`, `site.js?v=17`.
  - Reading text: the role description on each Experience card goes from 14px soft grey to 16px in the main ink; bullets, Education points, Selected work card copy, and the approach lines read in the main ink. Dates, company lines, and number labels stay 14px and soft. The homepage grows by 74px at 360 wide.
  - Header: 68px to 56px on phones. The homepage gains a Contact chip before LinkedIn; under 481px the page chips read Workflows and Work so all four fit one row (LinkedIn still drops under 350px).
  - Number tiles: an odd last tile takes the full row instead of sitting beside an empty cell.
  - Show more: a fold that opens taller than 70% of the screen ends with a Close control that shuts it and returns to its summary.
  - Touch: buttons, chips, and card links dim slightly while pressed.
- Plain line wrapping for body text on phones (Aatif, 2026-12-26, second fix from the phone audit). Under 768px paragraphs and list items no longer use `text-wrap: pretty`, which left short lines in the middle of three- and four-line paragraphs ("public market signals, AI / drafting, an approval queue, and") and broke differently on Android and iPhone. Lines now fill the width; some paragraphs end on a single word. Line counts and page heights are unchanged on all four pages at 360 wide. Headings and the hero years line stay balanced. Desktop is unchanged. `site.css?v=130`.
- No comet on phones (Aatif, 2026-12-26, first fix from the phone audit). Under 768px the comet was a blurred blue dot pinned to the right edge at mid-screen, sitting on the card border, with a blue glow on whichever card crossed the middle. The canvas, the glow, and the "Pause the comet" link are now off at that width, and the comet script draws nothing there. Desktop is unchanged. `site.css?v=129`, `homepage.js?v=34`.
- Read for an Indian recruiter (Aatif, 2026-12-26, "Apply priority 1", after the research report on how recruiters in India search and screen). The homepage hero states "6+ years in enterprise sales, revenue operations, and GTM across the US and India" (his role dates add to about 6 years 3 months; he confirmed the figure). The location reads "San Francisco, CA and Bengaluru, India" in the hero, the Lab0 card, and Contact, and the Person markup lists Bengaluru, IN beside San Francisco, US. The Lab0 card opens "First GTM hire at a Y Combinator startup" and shows all four bullets on phones (the list is marked `data-show-all`). `site.css?v=128`, `homepage.js?v=33`; the homepage `dateModified` and sitemap date are 2026-12-26.
- Résumé for the same reader (`resume.pdf?v=2026-12b`): the summary opens with the current role and "6+ years ... across the US and India"; the Lab0 line reads San Francisco, CA and Bengaluru, India; the first Lab0 bullet carries the Y Combinator and AI agents descriptor; the skills lines add Business Development, Go-to-Market Strategy, Partnerships (he confirmed the systems integrator work is a partner motion), RevOps, and CRM. Still one page, validator 0 errors. The contact line keeps "San Francisco, Bengaluru" because the longer form wraps to a second line, and no line was added under the name because the gold standard fixes the template's look.
- Lab0 card brought up to date from the brain's weekly Lab0 work log (Aatif, 2026-12-26; brain `main` at 2036110, which includes the 2026-12-23 work log): three bullets of about 25 words become four of about 14, 75 words to 57. New in scope: scoring integrators, pre-call briefs and call recaps, product demos, proposals and RFP responses, decks and one-pagers. Still scope only, in the present tense, with no results, counts, account names, or financials, because no Lab0 outcome is rated in the brain yet. The CRM line is gone: the log shows the CRM records are written by a teammate's agent, not by him. No style or script change.
- Résumé (`resume.pdf?v=2026-12a`) carries the same Lab0 update in its two Lab0 bullets: finding and scoring integrators plus the AI workflows in the first, discovery calls, demos, briefs, recaps, proposals, RFP responses, decks, and one-pagers in the second. Both fill two lines and the résumé stays on one page. Every other line is unchanged, and the brain's `validate_resume.py` reports no errors. Built on the Mac from the brain's Word template with LibreOffice, as for v=2026-11c.
- Field program trim (Aatif, 2026-12-15, after a line-by-line review by three readers): 450 words to 355, 3.8 desktop screens to 3.4, 4.5 phone screens to 3.9, six headings to five. No style or script change.
  - His role is stated once, in the hero. The 28-word My responsibility section is gone, and the third lesson no longer says he "led" the program, a larger claim than "organized" and "worked with a colleague on promotion".
  - The bet reaches "the right 30 people" sooner: the setup paragraph is one sentence, and "not a pitch" is no longer restated in the next sentence. The second lesson's first two sentences are one.
  - The date and the event name appear once instead of three and two times. The photo caption is "Speaking at PMM 2.0." The panel opens with the four companies. The result reads 36 attended and 83 registered, then "Follow-up with attendees led to product conversations." on its own line. The first lesson's body says what helped (the design partner program and the wider network) instead of restating its own heading.
- Selected work trim (Aatif, 2026-12-15, after a line-by-line review by three readers): 5.4 desktop screens to 4.3, 7.5 phone screens to 5.6, and each case from up to ten heading lines to four or five. The default view holds 433 words (was 422) and now includes what he did. Site CSS is `v=127`.
  - What he did shows without a click: one sentence under each title, with the employer named (the default view never said the $2.6M was at POLITICO). The fold moves below the result, is renamed How I did it, and holds the context and decisions. The first case no longer starts open on phones.
  - Template headings are gone: the topic label above each title, Outcome, Evidence and limitations, and My responsibility. Each limit is one small line under its result. The activation case states where the 24% was measured once, not twice.
  - The first case is 597px tall (was 1,128px): its outcome is one sentence, the Splunk director's quote stays visible, and the screenshot and second quote move into the fold.
  - The first case now states that the Splunk agreement came through the design partner program (Aatif confirmed, 2026-12-15); its title implied it but no sentence said so. Its context names the company as the seller: Aiseberg began selling Aisepedia.
- GTM workflows trim (Aatif, 2026-12-15, after a line-by-line review by three readers): 801 words in the default view to 536, 6.7 desktop screens to 5.3, 8.7 phone screens to 6.7. Site CSS is `v=126`, site JavaScript `v=16`.
  - The build starts closed at every width, as four rows (two tracks, the Sheets tabs, credentials), each one click from its full detail. Its three bullets are gone: two repeated the workflow intro, and "every run is one I start on purpose" moved into it. A track opens to all of its steps, so the inner Show 8 more and Show 5 more are gone.
  - The limits note is two bullets at body size under "Two known limits", with "the copy I ran" in place of the undefined "running copy". The workflow intro now says "a demonstration, not a production system". The ten one-word verb tags under the diagram nodes are gone; the two Disconnected tags stay. The video caption is one short line.
  - The Aiseberg section leads with 24% less early abandonment instead of leaving it in a footnote. The Toolkit starts closed, and the homepage's Full toolkit link opens it on arrival. Why it matters is no longer a section: one line of it leads into the invitation.
- Homepage trim (Aatif, 2026-12-15, after a line-by-line review by three readers): 1,005 words to 759, 7.2 desktop screens to 6.4, 10.8 phone screens to 9.3. Site CSS is `v=125`, site JavaScript `v=15`.
  - Each number is said once per Experience card: the tiles keep the figures and the bullets keep only what the tiles do not say. Aiseberg loses its Splunk tile and keeps the sentence, so the founder and Cisco framing stay; its bullets drop from four to two. POLITICO and Quantum drop the bullets that restated their tiles. Two minor figures leave the page: 134 accounts tracked and 2 interns led.
  - The two oldest roles shrink: EnCloudEn becomes a one-line row like the MBA row, and Peepal states its promotion in one sentence instead of a ladder, with one bullet. Peepal was the tallest card on the page (551px) and is now 328px.
  - The approach cards carry one line each and no longer fold on phones; Core stack is one row of eight names with the Full toolkit link, without the eight descriptions that repeated the GTM workflows page.
  - Second pass on the smaller suggestions from the same review, keeping only those that pass the copy rules and the claims check: the hero line opens with "At Aiseberg" and carries "Splunk, a Cisco company", so it no longer reads as a Lab0 result; the Selected work card under it stops repeating Splunk; the Experience heading is the plain word Experience, as DESIGN.md asks; the $250K tile reads Monthly expansion opportunities, matching Selected work; the MBA row drops the school name that Education repeats; Peepal's description drops a second Bengaluru; the BE and PMP rows lose their filler bullets and the Kogod line its tail; two straight apostrophes are typographic. 759 words to 725.
- The Field program page gets its own refinement pass (Aatif, 2026-12-15). The hero drops its See selected work button, which repeated the header chip directly above it, so the event photo now starts on the first screen. What happened becomes The result (matching the header link) and opens with the number, 36 senior product marketers in the room and 83 registered, instead of a spelled-out sentence. Each heading sits 24px above its text instead of 48px. The page is 154px shorter at 1440. Site CSS is `v=124`.
- Selected work gets its own refinement pass (Aatif, 2026-12-15). In the two cases with an evidence image, the limits note and the image now share a row above 900px (note left, image right, caption under the image) instead of a large image on its own row with a caption floating beside it. The image lines up with the right-hand quote column, the field program case fits on one screen, and the page is 418px shorter at 1440 (5.8 screens to 5.4). The index's first cell starts on the hero's left edge (it sat 16px in). Site CSS is `v=123`.
- GTM workflows gets its own refinement pass (Aatif, 2026-12-15). The page opens on the idea instead of a wall of 30 logos: the Toolkit moves from under the hero to after the Aiseberg section, and the homepage's Full toolkit link still lands on it. The title is solid deep blue at the homepage name's size, with no gradient or glow (Selected work shares the rule and changes with it), gains its serial comma, and the lede drops from 19 words to 14. The workflow intro reads at body size; the limits note is shorter; the LinkedIn and HubSpot nodes are drawn hollow and dashed because they are disconnected; the five narrow credential cards become five rows; the build bullets share one punctuation style and stop repeating "every 5 minutes" and "my own inbox"; Hide sits on its heading's baseline; ChatGPT and Codex share one row. 827 to 801 words. Site CSS is `v=122`.
- Refinement pass across all eight pages (Aatif, 2026-12-15, "every box, every line, every corner"), from a measured audit at four widths and a screenshot review of each page. Site CSS is `v=121`, playbook JavaScript `v=4`.
  - Corners and frames: Selected work cards keep their 16px corners under keyboard focus (they shrank to 8px); the evidence images on Selected work have one frame instead of three; the two quotes sit in equal columns on hairlines, not tinted boxes; on phones a fold inside a card and a card inside a fold lose their own frames; case-page titles lose their pale halo.
  - Alignment: every Experience card has equal space above and below its content (33px, was 33 and 55); the Experience title and the MBA row sit on the cards' edges; header links share the chips' baseline and their hover underline sits under the word; the footer line spans the content column; contact labels and values share a line; GTM workflow node tags and Sheets fold rows line up across each row; the 404 footer sits at the bottom of the window.
  - Text: GTM workflows drops the seven-bullet list that restated the diagram (1,005 to 827 words) and trims the Sheets and credential cards; the event page splits its 84-word paragraph and removes repeats; the homepage shortens one Selected work title so all three run two lines, merges two MBA bullets, and removes the name and title repeated above the contact list; Selected work titles run one line on desktop.
  - Motion and hover: the approach cards no longer fade in one after another; every outline button fills on hover (the event and policy pages only changed their border); only one Selected work card highlights at a time while scrolling.
  - Footer: the page you are on is marked; on phones the four page links sit as two rows of two.
- The homepage hero says who Aatif is now and how to reach him (Aatif, 2026-12-15): a new line gives the current role and location, Founding GTM at Lab0, San Francisco, CA and Bengaluru, and the actions are Connect on LinkedIn (filled), Email me, and View résumé. Explore my work is gone; Selected work starts directly below. Before this the first LinkedIn link sat 6.8 screens down on desktop and 9.8 on a phone. Every page's header also ends with a LinkedIn chip (the mark alone from 1100px down, so the header stays one row). Phone page chips lose 6px of side padding to make room. Site CSS is `v=120`.
- Smoother scrolling (Aatif, 2026-11-27, "very jittery"): cards no longer lift 3px on hover, so they stop hopping as they pass under the pointer while scrolling (they still brighten); the Experience card the comet passes glows without moving; and the comet head eases toward the scroll position over about 70ms instead of being pinned to it, so it glides rather than shaking when the browser scrolls ahead of the drawing. A fast flick no longer counts as a jump, so the trail is not wiped. Site CSS is `v=119` and homepage JavaScript `v=32`.
- Quick polish from the look-and-feel test (Aatif, 2026-11-27): the Experience cards on desktop are near-solid (96%), so the comet's dust passes behind them instead of smudging through; the header Home chip says Home on every width instead of showing a house glyph on phones; the four approach cards stay open on desktop with no Hide control and fold only on phones; and the GTM workflows video poster no longer shows a mouse pointer (`?v=2`). Site CSS is `v=118` and site JavaScript `v=14`.
- The Selected work index is five single-line rows on phones again, as DESIGN.md asks: below 600px each row shows its result, left-aligned, and the topic stays in the link name for screen readers (each play repeats it as its label). Rows are 44px tall (`site.css?v=117`).
- One logo chip size in Experience (Aatif, 2026-11-27): every logo sits centred in a 112px chip, so the date, title, and company start at one edge on every card (they ranged from 247 to 337px at 1440) and the logos read at one scale (`site.css?v=116`).
- One button treatment (Aatif, 2026-11-27): the closing Email me on Selected work and GTM workflows is filled again, like the homepage contact, the field program, and the 404 page, and outline button text is the deep blue on every page (`site.css?v=115`).
- One footer on every page (Aatif, 2026-11-27): the homepage footer now matches the others, with the serif name and tagline, text-only LinkedIn, GitHub, and Résumé chips, a Home link, and the copyright last. It keeps the Google preferred-source button and the comet control. Each page marks its own footer link as current, the footer blocks share one 14px rhythm, and the page links keep their left edge. DESIGN.md records the rule (`site.css?v=114`).
- Cosmetic pass across every page at 1440, 768, and 375 (`site.css?v=113`):
  - Text links draw their sky underline with `text-decoration`, so it stays on the text when a phone target grows to 44px. Contact links underline their own text, not the whole row.
  - Links inside a sentence stay inline on phones.
  - Neighbouring phone targets sit 12px apart.
  - Full toolkit and Pause the comet meet contrast.
  - The footer name uses weight 500.
  - Experience dates all read with a hyphen.
  - Core stack rows share one text edge.
  - The Aiseberg metrics fill two rows on phones, and phone metrics drop the rounded hairline and side inset.
  - Toolkit group headings are left-aligned, and the Toolkit title is 24px on phones.
  - On phones, play sub-heads match the 18px play title, the play panel drops its shadow, and result blocks sit flush with the text.
  - My responsibility reads in ink like its sibling headings.
  - Result labels use the 1.15 display line-height.
  - The archive link sits under its label.
  - The event and 404 hero paragraphs have a gap between them.
  - The policy and 404 footers sit in the 1040px frame.
  - The 404 header matches the other pages.
  - Step labels lose their tracking.
  - Education points keep the 56ch measure.
  - The PMM 2.0 evidence image is cropped to the event page hero at 16:9.
- Show the current role again (Aatif, 2026-11-27): Founding GTM at Lab0, Nov 2026 to Present, San Francisco, CA and Bengaluru, is the first Experience entry, with scope in the present tense and no results yet. Structured data on the homepage, Selected work, GTM workflows, and field program pages says jobTitle Founding GTM, worksFor Lab0. The headline positioning stays GTM & Enterprise Growth. The resume adds the Lab0 entry and keeps one bullet each for POLITICO and Quantum so it stays on one page (`resume.pdf?v=2026-11c`).
- Start the comet at the first Experience marker again and keep its head with the scroll on desktop and mobile (`site.css?v=112`, `homepage.js?v=31`).
- Keep desktop navigation and case content within the viewport at larger text sizes, make desktop disclosures work with both mouse and keyboard, and keep homepage content visible if its animation script cannot load (`site.css?v=111`, `site.js?v=13`, `homepage.js?v=30`).
- Fix mobile header wrapping, touch targets, section history and scroll offsets, experience disclosures after rotation, and comet recovery after large scroll jumps. Wrap long GTM schema labels, defer offscreen video downloads, and respect changes to reduced motion while the video page is open (`site.css?v=110`, `site.js?v=12`, `homepage.js?v=29`).
- Shorten the homepage introduction to the name, role label, and one proof line. Simplify the share card to match (`site.css?v=109`, `og-image.jpg?v=13`).
- Show the scroll-following comet in compact windows and keep its starting point in view on short screens. Apply changes to reduced-motion preferences while the page is open (`site.css?v=108`, `homepage.js?v=28`).
- Refocus the portfolio on enterprise GTM and revenue operations. Put three cases ahead of Experience and bring the scroll-following comet into the homepage hero. Reorder and correct the case studies, and separate the public n8n demo from Aiseberg lifecycle work. Refresh the share card, metadata, and public résumé (`og-image.jpg?v=12`, `site.css?v=107`, `homepage.js?v=27`, `resume.pdf?v=2026-11b`).
- Return to the editorial design across the site with warm paper, Playfair and Inter, the hexagon hero, and the comet timeline. Move the PMM 2.0 stage photo into the field program write-up. Add a direct route from the hero to Selected work and retain the standalone testimonials and current GTM content (`site.css?v=105`).
- The site reads GTM, not product marketing (Aatif, 2026-11-16). A new first timeline entry, Founding GTM at Lab0, Nov 2026 to Present, San Francisco, CA and Bengaluru, with scope in the present tense and no results yet. Aiseberg is retitled GTM and Product Growth. Titles, meta, social alt text, footers, the contact card, and the structured data (jobTitle Founding GTM, worksFor Lab0) follow. The GTM write-up drops "for product marketing" from its title. The share image is rebuilt with the GTM kicker and new verbs (og-image v=11), and the resume is the new GTM version from the brain (resume.pdf v=2026-11a).
- The homepage takes the "Field report" design (option B, chosen 2026-11-04): Poppins, white and charcoal bands with one blue accent, the PMM 2.0 stage photo as the hero, a stats panel over the hero edge, role cards over the comet, the design partner testimonials in their own band and always open (their text unchanged), and the tagline reveal in the contact band. Every page now loads `home.css?v=2`; the playbook, GTM OS, event, policy, and 404 pages carry the same header, footer, hero band, and accent call to action, with `site.css?v=104` rewritten for their components. Page titles drop their closing period. Poppins and Phosphor icons are self hosted, so the CSP is unchanged. The testimonial arrows now update when the window is resized across 1024 (homepage.js v=25).
- The downloadable resume now follows the gold-standard format from the brain (Aatif's own Word template, approved 2026-10-26): a general product marketing and GTM version, one page, 12 bullets. resume.pdf v=2026-10f.
- Aiseberg / Aisepedia ended in October 2026: the homepage timeline and the resume read Sept 2025 - Oct 2026, and the homepage structured data no longer lists Aiseberg as a current employer (resume.pdf v=2026-10e, built from the brain master in brain PR #245).
- The public resume matches the brain's 2026-10-19 record (resume.pdf v=2026-10d): POLITICO reporting reads as a weekly wallet-retention report, and the migration as AdBook to Placements.io, with the validation rules written in AdBook. Quantum now shows growth in major storage clients in one quarter and the channel-partner quoting. Peepal shows a revenue target, LinkedIn growth from a dormant page, and the gold sponsorship of the TA Leadership Forum, Hyderabad 2019. Titles, employers, and locations are unchanged.
- The homepage timeline and the playbook carry the same corrections: the Wallet Retention Report is weekly (every Monday), the POLITICO migration reads AdBook to Placements.io, the Salesforce toolkit line no longer implies a Salesforce migration, Quantum's 18% is storage-client growth in one quarter with channel-partner quoting, and Peepal's 76% is LinkedIn reach growth with the interns led through the TA Leadership Forum, Hyderabad 2019 sponsorship.
- Faster first paint with no visual change: every page preloads Inter and Playfair, the site scripts load with defer, the toolkit icons lazy-load, and the EnCloudEn and Peepal logos are resized to three times their display size (25 KB to 14 KB). Validator fixes: the labelled divs on the homepage and the GTM page carry role="group", and the GTM page's four collapsible headings are spans with role="heading" (an h3 cannot sit inside a span); they keep balanced wrapping. site.css v=102.
- The POLITICO internship reads "Intern, Business and Product Strategy, Pro Subscriptions" and the resume's research line "Graduate Research Associate", both as on LinkedIn (resume.pdf v=2026-10c).
- The Aiseberg title reads "Product Marketing Manager & GTM", exactly as on LinkedIn, on the role card, in the structured data on every page, and in the resume (resume.pdf v=2026-10b).
- Titles now match the employment records: Product Marketing Manager at Aiseberg, Senior Revenue Operations Analyst at POLITICO, and Business and Product Strategy Intern, Pro Subscriptions for the 2023 internship. Timeline, structured data on four pages, and `resume.pdf?v=2026-10b`.
- Peepal starts Nov 2018 again, matching the employment record (Nov 26, 2018), the brain, and the resume.
- The PMM 2.0 archive links use the 2026-09-04 Wayback Machine capture, which renders with its styles (the April capture showed unstyled text), and every archive link is labelled "Archived page (original site offline)".
- aisepedia.com is offline (TLS handshake fails, checked 2026-10-06), so no page links to it. The Aisepedia logo is no longer a link, the event links point to the Wayback Machine copy of the PMM 2.0 page, and the playbook keeps only its archived copies.
- The public resume (`resume.pdf?v=2026-10a`) now carries the titles on LinkedIn and the timeline: Product Marketing Manager and GTM at Aiseberg, and Associate, then Lead, Business Strategy and Marketing at Peepal. Rebuilt from the brain's GTM master; nothing else on it changed.
- The GTM Systems page is renamed the GTM operating system: the nav chip reads GTM OS, the page title "My GTM operating system for product marketing.", and its kicker "Product marketing and GTM operating system". The address stays gtm-systems.html so existing links keep working.
- Aligned with the live LinkedIn profile (2026-10-03): the kicker, page titles, search descriptions, and share image say Product Marketing and GTM, and the structured data says Product Marketing Manager and GTM; the Aiseberg card reads Product Marketing Manager and GTM, Sept 2025 - Present; Peepal shows Associate (from Dec 2018) and Lead, Business Strategy and Marketing; share image v=10.
- The two-sentence summary under the hero headline is removed; the hero is the kicker, name, headline, and buttons again.
- Positioning moves to product marketing and GTM. The hero kicker reads "Product Marketing and GTM", the headline "I make technical products easy to buy.", and a two-sentence summary sits under it. The Aiseberg card leads with the design partner program and battle cards, then the Splunk deal and pipeline, then PMM 2.0 (now described as run with a colleague on promotion) and the 24% (credited to the PostHog analysis and guided onboarding). Page titles, search descriptions, and the share image (v=9) follow. The unsourced "Top 10% of class" line is removed. The Aiseberg role title stays "GTM and Product Growth" to match the resume and LinkedIn.
- The homepage name glints once: about a second after it appears, a thin, half-strength light streak crosses "Aatif Junaid Mulla" in a fraction of a second and does not return. Reduced motion turns it off. On desktop the hexagon field sits one more step (24px) to the right. The approach section is titled "How I approach problems", and its nav link reads "My approach"; nav labels no longer wrap, and from 769 to 860px the homepage header shows the mark alone so the six links fit.
- The downloadable resume is rebuilt from the professional brain's current record (brain commit 59a4eb6): a first-person summary with the credentials folded in, six Aiseberg bullets, EnCloudEn and Quantum grouped under the acquisition, both Peepal titles on their own lines, and the MBA under Education only. The 24% now credits the PostHog drop-off work and guided onboarding that produced it, PMM 2.0 is described as run with a colleague on promotion, and the unverified 20 program signups are gone. Every Resume link moves to `resume.pdf?v=2026-09e`.
- Phones only: the homepage hero sizes to its content instead of filling three quarters of the screen, and the hero spacing step eases from 24px to 8px, closing the empty bands under the header and above Experience.
- Every page carries the homepage header: the AM mark and the serif name, drawn once, which removes the doubled mark on phones; the Home chip matches the other light chips. Playbook and GTM Systems follow the homepage's frame, gradient title, italic tagline and outline buttons. The hexagon graphic is off on phones.
- The hero's hexagon graphic now shows on tablets and phones: beside the text from 769 to 1024px, and under the buttons at 768px and below, cropped to the triad and its labels. It was hidden at 1024px and below.
- The hero opens out: the kicker moves up 24px and the buttons down 24px, and the hexagon field moves 48px right and 24px down at 108% scale, filling the space the taller hero left.
- The homepage hero fills three quarters of the first screen, content centred, with a larger name and a 48px tagline, so Experience starts one scroll down. The Approach tiles become the site's glass cards with its card type sizes.
- The hero's "How I work" band (Position, Demand, Activate, Convert) is removed, and the Approach section returns after Education with its four tiles and nav link, as it stood before the premium pass.
- The comet carries no glitter. Its bright pinpoint sparks and gold flecks are replaced by soft dust and gas that eases in, floats in no preferred direction, and swells as it thins out. Its tail is drawn with square stroke ends, so the segments meet flush instead of overlapping into a string of beads.
- The homepage section linking to the GTM systems write-up and the Playbook is titled "What I built" instead of "Go deeper".
- Search snippet: the homepage description now says the role, the city, and three proofs in 154 characters. The old case-studies address redirects without a noindex tag so it consolidates into the playbook. The three policy pages are noindex and out of the sitemap; they stay linked and readable.
- From the 2026-09-21 review: the title, social titles, and a regenerated social image say "GTM and Product Growth" and carry the current tagline; the homepage says the design partner program was co-built, recruited, and run; the event page hero button points at the playbook; the three Google Sheets column lists use the site's Show more disclosure; the policy pages carry social tags; a security.txt is published; the sitemap dates are current; links inside phone prose keep their line height; the GTM description fits a search result; the resume text extract is no longer committed.
- The hero tagline is one short line: "I build go-to-market systems."
- The one Experience card without number tiles (EnCloudEn) runs its description and bullets the full card width instead of a 56ch column that left the right half empty.

### Fixed

- The GTM systems page no longer names the self-hosted n8n host. Play 01 and the event page now say one panelist was a design partner and three were industry leaders from outside the program, matching play 03 and the record.
- The 404 page's header linked to a homepage anchor that does not exist ("Go-to-market"); it now carries the same three links as the other utility pages. Inline code on the GTM page rendered at 12.6px and the Decision systems caret at 20.8px; both now sit on the type scale.
- Header links no longer touch on desktops between 900px and 1050px wide. The gap has a 0.6rem floor, and below 1024px the wordmark keeps only its mark.
- The testimonials control on the homepage is clickable again. A later base rule was cancelling its pointer events.
- Experience cards no longer show a dead "Show 0 more" control. The script hid the button, but a `display` declaration overrode the browser's `[hidden]` rule.
- The Playbook hero keeps its colour in the descenders of "playbook". The gradient is clipped to the text box, and the tails of the p and y fell outside it.

### Changed

- Desktop fixes from the owner's review: education rows lose the tile shadow and their points drop to 14px in a wider column; the EnCloudEn card returns to one 56ch column; the Splunk and Peepal metrics put the value over the label like every other metric; the homepage index of the case pages is titled Go deeper; the case-page call to action is left-aligned and the GTM systems one reads "Ask me how I would build this for your team."
- Phone pass: body text 16px instead of 14px, larger section titles, role titles, and metric numbers; no backdrop blur on phones except the header; 12px between neighbouring targets and a 44px header mark; fold rows with short labels; the first play and both GTM tracks open by default; the playbook index as rows, a full-width contact action, inline note labels, shorter metric labels. A frameless treatment and a text-only toolkit shipped briefly the same day and were withdrawn: cards keep their frames and glass, the toolkit its logo groups, fold rows their thumbnails.
- Premium pass: case-page titles are solid deep blue instead of gradient fills; metric tiles, the event strip, the playbook result blocks, and the contact intro lose their boxes; sections fade in without rising; every transition runs 0.2s; case pages use the homepage's 48px rhythm inside a 1040px frame; three blues replace five; serif headings sit at weight 500; role descriptions and footnotes are no longer italic; How I work is four numbered columns without icons and absorbs the Approach section; More is titled Writing; the playbook plays state each fact once; the GTM title reads "Human in the loop."; cards without number tiles split text into two columns.
- The MBA card's research line now says what the study was: leadership hiring through COVID, including hiring bias by gender and race, with a 48-code codebook Aatif wrote. Confirmed by Aatif on 2026-09-16 against the codebook itself.
- The timeline's MBA entry now carries only the degree; it marks the gap between roles and nothing else. The Education cards list their details as short points with the same dot marker as the experience cards. The MBA card's points: the designation and scholarship, the two leadership roles, the research with Prof. Mark Clark, the codebook, and Kogod's feature of Aatif's path to POLITICO with links to its student outcomes hub and the short video (August 2024).
- One left edge on the homepage: the name, sentence, buttons, and How I work sit on the same 1280px edge as every section and page, 60px further right at 1440. The geometry does not move.
- Phone header: the page links only, at 14px on 44px targets in one 68px row. The in-page anchors leave the phone header; desktop is unchanged.
- Stylesheet diet with no visual change: 63 rules for classes no page uses and 68 declarations a later rule for the same selector already overrode are gone. The stylesheet went from 98.7KB to 88.3KB. Verified by hashing every element's geometry and computed styles on five pages at five widths, before against after.
- Motion budget: the name's gradient sweep, the travelling dots on both rails, and the GTM wait node's spin and tick are gone; the comet is the one continuous movement. Experience cards are two columns on desktop, text left and number tiles right.
- One type scale (seven sizes), body text capped near 70 characters, the flat header and a left-aligned hero on every page, two radii and one shadow, two buttons. Case-page titles are 48px instead of 92px; metric tile icons and node-circle glows are gone.
- One design language on every page: section headings are the plain word, the small-capitals labels above and inside blocks are ordinary text, the verb pills under the two diagrams are gone, arrows are off links and chips, and the homepage nav matches the other pages. The hero reads "I build go-to-market for technical products, sold to expert buyers." Dates keep capitals; the Decision systems caret stays.
- Fact-checked against the professional brain (2026-09-14): play 03 credits one design partner on the PMM 2.0 panel; play 01 shows 83 registered and 36 attended; the lifecycle system is described as nine emails on two tracks; the Aiseberg card says first US hire.
- Homepage spacing tightened: the hero sits closer under the header, the rule above How I work is gone, the Core stack no longer draws a second line under Education, and sections sit 96px apart instead of 128px.
- Contact reads "Tell me what you’re building." and "And let’s build it together." The footer line drops the second "real".
- Each play shows its headline number before anything is expanded. The result block and its attribution note moved outside the fold, and play 05 gained the block it never had.
- Play 02 states that the pipeline was generated by Aatif and what the qualified accounts fed into.
- The two build tracks on the GTM systems page show their first two nodes, with the rest behind a See more control.
- The five plays carry shorter titles and collapse on desktop to a header, a control, and their evidence image.
- The footer line is the same on every page: no AI models were trained on this page.
- The Contact heading and lead say what the section is for instead of stating a thesis.
- Serif headings on the Playbook, GTM, and policy pages render at the loaded Playfair 600 instead of a browser-synthesized bold. Badges and small labels have a 0.7rem floor on desktop, and phone metric labels grew from 8.6px to 9.9px. The Field page phone header fits one row, the case-page hero closes at the section rhythm on phones, and a copy pass removed filler words.
- `main` accepts pull requests only; the `protect-main` ruleset requires the `Site integrity` and `TruffleHog secrets` checks.
- `AGENTS.md` is the single rulebook for AI agents and `CLAUDE.md` imports it; the README gained a reader guide and a complete repository map.
- Merged the two phone compaction blocks in `site.css`, removed the `480px` rules that later rules already overrode, and named the eyebrow blue `--blue-ink`. No visual change.
- Consolidated Quantum Corporation and EnCloudEn into one compact resume entry with explicit dates, giving the current Aisepedia work more space without obscuring the earlier chronology.
- Expanded the public resume with verified Aisepedia pipeline, design-partner, field-event, activation, and AI-automation evidence.
- Reconciled every public design-partner reference to 13 participants, including 8 senior participants, and removed stale company references from the public resume.
- Corrected the public resume titles to `Senior Analyst, Revenue and Product` and `Business Strategy`.
- Fixed local TruffleHog executable discovery when the scanner is available through `PATH`.
- Matched the browser theme color to the paper canvas and aligned case-study metadata with the approved GTM and Product Growth positioning.
- Made shared anchor scrolling respect reduced-motion preferences and added the missing keyboard skip link to the 404 page.
- Aligned the Go-to-market and Approach content into consistent two-column editorial grids with shared rails and responsive single-column fallbacks.
- Standardized typography, the 12-column grid, responsive spacing, radii, and shadows while preserving the blue atmosphere, luminous hero treatment, and comet rendering.
- Replaced repeated Education, toolkit, Work, and Approach tiles with flatter editorial groupings and removed the visible comet pause control.
- Smoothed the comet's turns, restored a moderately longer visible trail, and slowed both scroll-follow and ambient drift.
- Rebalanced the comet silhouette with a larger coma, a shorter tapered tail, and a quieter distant wake.
- Unified the comet's inner filament and atmospheric wake on one curved trajectory, added a restrained internal wave, and shortened stale particles after scroll reversals.
- Gave the Experience comet a brighter core, a defined inner trail, sparse breakaway sparks, and a compact opening U-turn without increasing its pace or mobile cost. Removed the Experience card's backdrop blur so those details remain legible behind the content.
- Restored the ambient comet's visibility with full canvas opacity, a soft core, and a moderately denser silky trail while retaining its slower pace.
- Reworked the Experience comet into a slower, softer ambient form with fewer particles and lower rendering cost.
- Defined the Experience comet with a shaded nucleus, controlled bloom, separate ion and dust tails, and granular dissipation.
- Shared CSS moved to `assets/css/site.css`.
- Shared page behavior moved to `assets/js/site.js`.
- CI Actions are pinned to immutable commits.
- Repository automation is streamlined to site-integrity and TruffleHog checks, with direct validated pushes to `main`.
- Dormant AWS backup automation and solo-owner pull-request scaffolding were removed.
- Case Studies is now the homepage hero's primary action, and case-study navigation includes a Resume link.
- Case-study focus effects now use intersection observers, and continuous nonessential animation was removed.
- The experience comet keeps its existing particle treatment and now includes a desktop pause control.
- The original spiraling comet motion and balanced Experience card stack were restored after design review.
- The experience comet now has frame-rate-independent movement, a directional particle plume, a tapered light trail, a more defined nucleus and aura, and localized canvas redraws while retaining its original spiral path.
- The comet now begins beside the first Experience marker, moves more slowly, and uses a compact white nucleus with separate blue ion and warm-white dust tails plus denser particles.
- Public role titles now use `Senior Analyst, Revenue and Product` for POLITICO and `Business Strategy` for Peepal Consulting.

### Removed

- `AI.md` and `docs/ai/`, whose content duplicated the README, `AGENTS.md`, and `docs/development.md` and had gone stale.

## 2026-08-22

### Fixed

- Structured-data date values now use full ISO 8601 datetimes with timezones.

## 2026-08-21

### Changed

- Public GTM metrics and attribution were reconciled with the professional record.
- Public positioning was standardized around GTM and Product Growth.

## 2026-08-20

### Added

- Field-program article, richer structured data, and automated static checks.
