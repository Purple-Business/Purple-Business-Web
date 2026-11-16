# Purple Business — Landing Page PRD

## Original problem statement
Build a website in exactly Birdeye's UI theme for Purple Business, using the attached logo, hero image, Gilroy fonts (Bold for headings, Semibold for body, -2% letter spacing), and the full landing-page copy canvas (business owner story → Purple Business story). Interactive wherever possible, big bold text sections. User chose: landing page + working lead form that collects `purplebusiness.in/ <business name>` + email or WhatsApp number and stores leads in a database.

## Architecture
- Frontend: React (CRA/craco) + Tailwind + framer-motion (scroll reveals, masked line reveals) + lenis (smooth scrolling). Single-page landing with anchor nav.
- Backend: FastAPI + MongoDB (motor). Leads endpoints only.
- Fonts: Gilroy TTFs in `/app/frontend/src/fonts/` (bundled via @font-face in index.css). Assets (logo, hero.webp) in `/app/frontend/public/assets/`.

## User personas
- Small business owners (café, salon, boutique, gym, services) who built a business and want their next growth step without learning ad platforms.

## Core requirements (static)
- Birdeye-style theme: white bg, big black Gilroy Bold headings (-2% tracking), black pill CTAs, purple brand accents, generous spacing, rounded cards.
- Full copy journey: recognition → ambition → different way → discovery/ads (Google & Meta chapter) → creation/learning → human support → customer experience → time back → commitment.
- Lead capture: business name (slug preview) + email/WhatsApp → stored in DB, viewable later.
- No invented testimonials, results, or app-store availability; sample creatives labelled as such.

## Implemented (2026-10-13)
- All 22 copy sections: hero (masked line reveal + parallax hero image + live waitlist count), editorial marquee, question/thought bubbles, usual-vs-Purple comparison, starting-point chips, marketing history, customer POV (dark), month-by-month ad story, Google/Meta split, brainstorm chat, creative sample wall, onboarding questions, app demo with cycling notifications, 10-marketer strip, live Purple page preview (shared business-name state), interactive customer journey with planning score, dark "One better thing" big-text section, automation toggles, connected-learning loop, revenue scenario calculator (sliders + 3× button), ₹2,000/month pricing, founders, final CTA lead form, FAQ accordion, footer.
- Backend: `POST /api/leads` (validates email vs WhatsApp, slugifies business name, upserts on slug+contact), `GET /api/leads?key=ADMIN_KEY` (403 without key), `GET /api/leads/count` (public, powers hero waitlist count).
- Favicon: purple SVG triangle mark matching logo.
- Verified: curl tests on all endpoints; screenshots across desktop/tablet/mobile; lead form submitted end-to-end; fixed improvement-section reveal bug.

## Iteration 2 (2026-10-13) — deeper Birdeye theme alignment
- Hero rebuilt to Birdeye's composition: giant rounded photo card with white overlay headline (masked reveal), white pill + outline pill CTAs, floating frosted-glass notification card, and frosted feature chips (Ads, Reviews, Purple Page, Planner, Reports) overlapping the card's bottom edge.
- Black announcement bar above nav ("Purple Business is opening soon — Join the waitlist") that collapses on scroll.
- Attached dark logo (logo-dark.png) now used in nav and footer.
- Alternating sections moved from lavender to Birdeye's warm neutral gray (`paper` #F5F4F1); marquee restyled neutral.
- Customer-journey chips converted to Birdeye-style segmented pill tab control (white track, ink active pill).
- Footer rebuilt as Birdeye-style dark footer with link columns (Explore / The product / Company).
- Verified: desktop + mobile screenshots of hero, comparison, journey, footer.

## Iteration 3 (2026-10-13) — split hero redesign
- Hero rebuilt as clean split layout: left column white background with masked Gilroy Bold headline (ink + purple accent), copy, black pill CTA + text link, live waitlist count; right column the crowd image in a tall rounded card with parallax and two floating frosted glass cards (campaign idea, daily report).
- Feature chips row sits below the split; no more text-over-image contrast issues.
- Verified at 1366/768/375 widths.

## Iteration 4 (2026-10-13) — section cut + monochrome + card layout
- Removed 10 sections per user: Question, History, Discovery, MonthStory, AdChannels, Onboarding, AppDemo, Journey, Improvement, WhyPackage. Remaining flow: Hero → Marquee → Compare → StartingPoint → Brainstorm (now #what-you-can-do) → CreativeWall → Experts → PurplePage → TimeBack → Calculator → Pricing → Founders → FinalCTA → FAQ.
- Removed all purple from the UI: brand Tailwind tokens redefined to neutral (brand=ink, soft=paper, mid=silver); selection, CSS vars, shadows, favicon all monochrome. Purple remains only inside the logo/photo assets themselves.
- Every section is now a rounded card (rounded-[3rem]) with left/right gutters on a warm paper page background; footer got rounded top corners.
- Verified via full-page screenshots at desktop.

## Iteration 5 (2026-10-13) — subheaders removed
- All small uppercase eyebrow labels above section headlines removed site-wide (single-point change: Eyebrow component renders null).

## Iteration 6 (2026-10-13) — team section
- New "The people behind Purple." section with photo cards for Mayank Mishra, Animesh Pimparikar, Dinesh Reddy, Anagh Bisht, Bhuvanyu Sharma (photos in /public/assets/team-*.png). Placed directly below the Founders section, above the final CTA.

## Iteration 7 (2026-10-13) — team section absorbs expert-help
- Removed the "And when you need to talk it through…" Experts section (Product.jsx deleted).
- Team section now carries the expert-call wording ("Connect with an expert marketer on a video call…", "shaped with input from 10 performance marketers") plus a "Video call with an expert marketer" card using the Google Meet logo (/public/assets/meet-logo.png).
- Nav and footer "Expert help" links repointed to #team.

## Iteration 8 (2026-10-13) — new wide hero image
- Hero restructured: centered headline/copy/CTAs, feature chips row below, then the new wide crowd photo (hero-wide.webp, converted from the uploaded 2.7MB PNG to 284KB WebP) as a full-bleed, no-padding banner with all corners rounded and parallax; floating glass cards sit on the image.
- Iteration 8b: floating glass cards removed; hero image now has section-matching side gutters (px-3/sm:px-5), full natural height (no crop, parallax removed), all corners rounded.

## Iteration 9 (2026-10-13) — agentic visual edits batch
- Hero: headline → "Manage your Google Profile, run Google & Meta ads, and improve customer experience for your small business — with AI."; subcopy → "Explore a new chapter of growth…"; waitlist count removed; CTA row replaced with inline lead form (purplebusiness.in/ name + email/WhatsApp, shares state with final CTA form; idPrefix prop added to LeadForm); chips now: Google & Meta Ads, AI Video Ads, Collect Google Reviews, Reply to reviews with AI, Purple Page, Planner, Reports.
- Compare h2 → "Become a Purple Business."; StartingPoint h2 → "Is this for you?" + new audience paragraph; its CTA → "Check if Purple Business is for you".
- Brainstorm h2 → "Purple Business comes up with campaigns you can approve."; CreativeWall h2 → "Create search ads, banner ads, video ads, UGC-style content, and Google Business posts."; sample cards now have image headers (crops of hero photography).
- PurplePage CTA → "Create my Purple Business Page"; TimeBack h2 → the "You don't need a marketing team…" full list.
- Calculator h2 → "Tell us your current state of your business…"; founder cards → "Co-Founder"; team photos → aspect-[4/5].
- Footer → light theme (white bg, ink text).
- Verified: hero lead form submitted end-to-end (Kaveri Cafe, whatsapp) and lands in DB; full-page screenshots.

## Iteration 10 (2026-10-13) — hero split + visualized ad mocks
- Hero is now text-left / form-right (two-column), chips row below, wide image last.
- CreativeWall cards: removed photo crops; each card now renders a purpose-built CSS mock of its format — Google search result, dark banner with CTA, vertical video frame with play, UGC quote post with social icons, Google Business post, 3-frame storyboard script.

## Iteration 11 (2026-10-13) — continuous hero headline with inline icons
- Hero headline now: "Manage your Google Profile [GBP icon], run Google & Meta ads [Ads+Meta pill] — with AI." (shortened per user).
- Iteration 11b: hero image wrapped in max-w-[1320px] container to match section gutters; PurplePage phone mockup removed (section now single-column: heading, copy, business-name input, "Create my Purple Business Page" CTA).

## Iteration 12 (2026-10-13) — app screen-recording showcases
- 3 user-uploaded .mov recordings processed with ffmpeg (imageio-ffmpeg binary): black background cropped (crop=720:1504:30:16), scaled to 640w, encoded twice — WebM/VP9 (primary) + MP4/H.264 (fallback), ~0.6–0.9MB each in /public/assets/video-{business,customer,plan}.{webm,mp4}.
- New VideoShowcase component (shared.jsx): autoplay+loop+muted+playsInline, tilted white rounded frame, scroll parallax (useScroll/useTransform), dashed ring + dot-grid decorations, floating "live in the app" label chip.
- Placements: business video → "Become a Purple Business." (Compare); plan video → "Campaigns you can approve" (Brainstorm, overlapping the chat panel); customer video → "Give customers one place" (PurplePage, restored right column).
- Verified: all three videos report readyState 4, playing, advancing currentTime.
- Iteration 12b: re-cropped tighter (crop=696:1480:44:28, measured via pixel luminance scan) to remove the phone's glossy rim highlight that read as a gray sliver on edges; re-encoded all 3 in both WebM and MP4. Edges verified clean in preview.

## Iteration 13 (2026-10-13) — video ads collage
- New VideoAds section above CreativeWall: heading "Make professional and high quality video ads for your business." + Pinterest-style CSS-columns masonry of all 5 uploaded vertical ad videos (ad-1..5, 540w WebM+MP4, autoplay/loop/muted, mixed aspect ratios 9:16 / 3:4 / 4:5, label chips, CTA "Make my first video ad").
- Iteration 13b: TimeBack photo replaced with RolesGraphic — animated "Before Purple" card: 11 role chips (marketing team → in-house team) strike through one by one, arrow, then the black "purple business. — One AI growth partner" card scales in.

## Iteration 14 (2026-10-13) — founders section redesign
- Founders rebuilt to match user's reference: arch portrait cards (founder-b.png = Supreet Venkata, founder-a.png = Likhit Garimella — assets arrive newest-first, verified by face), big two-line names, role (Founder. / Co-Founder.), focus line, bio. Name corrected to "Likhit" (was "Likith").

## Iteration 15 (2026-10-13)
- Removed "Is this for you?" section; its 5 questions now lead the FAQ.
- Comparison cards ("Growing the usual way" / "Growing with Purple") removed; Compare section is heading + copy + business video.
- Order changed: VideoAds → CreativeWall → Brainstorm; nav "What you can do" anchor moved to VideoAds.
- Favicon = user-attached rounded black mark (public/favicon.png).

## Iteration 16 (2026-10-13) — bento grid + new favicon
- Favicon switched to user-attached favicon.webp (black mark with purple accent), PNG kept as fallback.
- "Become a Purple Business." section rebuilt as an Iconly-style bento (soft paper cards, title + visualized mock per card): journey map, app video card (row-span-2), repeat-visit badge, AI review reply chat, complaint bars, video ad (plays ad-1), ads automation toggles, opportunity card with sparkline, roadmap gantt. Grid: lg 6-col dense, single column on mobile. Iteration 16b: section is now ONLY the bento grid — the "Become a Purple Business." heading + copy is the large intro card inside the grid (no header above the grid). Iteration 16c: bento trimmed to 6 cells (journey+repeat merged, reviews+complaints merged, video ads+automation merged, roadmap+opportunities merged), shadows removed, cards made smaller. Iteration 16d: dropped the ads and roadmap cells; added one small cell "Gets new customers by running Google Ads and Meta Ads automatically. Ranks on top of Google search results." (Google Ads + Meta pill + "#1 on Google search" chip). Grid now 5 cells.

## Iteration 17 (2026-10-15) — hero centered
- Hero back to fully centered single column (headline, one-line description, form card, chips, wide image); top padding increased (pt-36/sm:pt-48); description is only "Explore a new chapter of growth with Purple Business."; "See what your next chapter could look like" link removed.

## Iteration 18 (2026-10-15) — large polish batch
- Hero headline → "Simplest app to manage your Google Profile [icon], run Google & Meta ads [icon] and create stunning AI ads."
- Mobile horizontal scroll fixed: overflow-x clip on html/body + video collage moved from CSS columns (broke with reveal transforms) to a 2/3-col grid with aspect classes; no more black overflowing cards (cards bg-neutral-100, LazyVideo pauses offscreen).
- "Choose an idea → Make your version → Review and launch" strip left-aligned on mobile.
- Removed sections: Brainstorm ("campaigns you can approve") and PurplePage ("Give customers one place").
- Scroll friction: Lenis lerp 0.09→0.13; new LazyVideo component (IntersectionObserver play/pause) used for all videos.
- Nav redesigned as Birdeye-style floating pill (logo+links pill, separate dark CTA pill, blurred, collapsible announcement bar above).
- Bento section now has full purple #7A60E2 background (intro text white on purple, cards white); "One app for all of it" card uses the new iPhone mockup video (video-app.webm/mp4).
- Calculator redesigned: 3 sliders (customers/month, revenue/month, high-performing ads/month) → right dark card "Once you become a Purple Business" showing each metric at ×3.0–×10.0 growth. Verified slider math live (₹4,00,000 → ₹23,20,000 at ×5.8). Inline images: /public/assets/icon-gbp.png, icon-ads.png (sized 1.35em inline).
- Old portrait hero.webp still used in PurplePage phone mockup and TimeBack section.

## Iteration 19 (2026-10-15) — bento visualizations + scroll-highlight manifesto
- "One app for all of it" video card: container white + brightness(1.25) filter so the baked-in grey (#CCC) video backdrop renders pure white.
- Bento card 1 → "Purple Business focuses on every part of the customer journey": dotted timeline replaced by auto-looping animated stickman (SVG, animated limbs) cycling 6 scenes every 2.1s — discovers business (storefront), searches Google (real G logo + search bar), ranks #1 (SERP mock), sees Instagram ad, walks into store, scans Purple QR + posts 5★ review.
- Bento card 2 → "Reply with reviews with AI and rank higher in Google Search": Google Business Profile style review mock (avatar, gold stars, review) + owner reply box (#F0F4F9) with SEO keywords highlighted in purple (best salon in Indiranagar, hair spa, bridal makeup) + "ranks #1" strip.
- Bento card 3 → "Run high quality Ads on Google and Meta platforms": stack of 4 CSS mock ads (Google sponsored link, Instagram video ad, carousel ad, Google remarketing banner) fanned with rotation, auto-cycling front-to-back every 2.4s.
- TimeBack ("You don't need a marketing team…") rebuilt: role-pill graphic, supporting copy and routine toggles removed; now a 340vh pinned sticky section on the paper background where each word fills light grey (#D9D5CC) → full black (#0B0812) progressively on scroll (framer-motion useScroll + per-word useTransform).
- Verified by testing agent: backend 7/7 pytest, all new testids, journey/ads cycling confirmed, scroll-highlight confirmed at 60% scroll, no horizontal overflow at 375px, lead form e2e pass. Fixed residual SVG x2 console warnings.

## Iteration 20 (2026-11-08) — Books section ("Slow days and quiet weeks")
- User uploaded 143-page PDF book "Slow days and quiet weeks" by Supreet. Extracted with PyMuPDF: full text → /app/frontend/src/data/bookData.js (12 chapters, ~598 paragraphs, ~230k chars, indexable HTML), cover → /assets/book/cover.webp, 10 interior illustrations → /assets/book/illus-p*.webp (auto-cropped, explicit dims to prevent layout shift). Letter page (text baked in image) transcribed manually.
- Routing added (react-router-dom, lazy routes): "/" landing, "/books" BooksIndex, "/books/:slug" BookReader. ScrollManager resets scroll on route change; Landing honours location.state.scrollTo for cross-page anchor nav (reader CTA → #become).
- Navbar (desktop + mobile) and footer now have "Books" links. Footer links support route hrefs (startsWith "/").
- /books: "The Purple Business library" + CSS 3D book mockup (Book3D.jsx: cover, spine w/ vertical title, page-edge stripes, back, floor shadow, hover tilt) + read-time meta + Start reading CTA.
- Reader: fixed top bar (back link + purple scroll progress bar via useScroll/useSpring), Caveat script title, tagline + owner-type chips, parchment letter card (Caveat), Contents with anchor jumps (jumpToChapter retries until target settles at 72px — font/layout shift fix), chapters in Lora serif with drop caps, inline illustrations, closing CTA to waitlist. document.title + meta description set on mount.
- Fonts added via Google Fonts import in index.css: Lora (reader body), Caveat (handwritten). Tailwind fontFamily: reader, hand.
- Fixed pre-existing SVG x2-undefined console errors: Stickman limbs moved from framer-motion x2 keyframes to CSS rotate keyframes (stickman-swing-a/b, transform-box: fill-box).
- Tested (iteration_2.json): 9/10 pass; contents-jump landing short — fixed with explicit image dims + retry scroll (verified lands at 72px); SVG console errors fixed (verified clean console).

## Backlog
- P0: none outstanding.
- P1: Real app store badges when apps launch; real expert portraits/names (with permission); real founder photos; real waitlist/pilot proof numbers where copy allows.
- P2: Waitlist notification email to owner on new lead; admin page UI for viewing leads (currently JSON endpoint); i18n.

## Next tasks
1. Confirm plan tiers/entitlements before taking payment.
2. Replace sample creative concepts with real product outputs when available.
3. Add App Store / Google Play links when live.
