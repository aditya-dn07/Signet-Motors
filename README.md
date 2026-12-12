# Signet Motors landing page

Next.js App Router, React, TypeScript and Tailwind CSS. The latest supplied screenshot controls the design: a photographic Lexus hero, floating assurance panel, featured vehicle with four supporting cards, angled dealership photo, forest-green finance section, four-step process, scenic FAQ and compact contact form over a car photograph.

The footer now uses a light cream layout with green and orange brand accents, larger branding, showroom directions, contact links, social icons and a viewing CTA. The scroll instruction beneath the process journey has been removed.

The site also includes `/showroom`, `/finance`, `/trade-ins`, `/delivery`, `/pre-order`, `/quality-promise`, `/blog` and `/blog/used-car-buying-guide`. The approved fonts, light palette, shared header/footer and section-label treatment continue across these pages. Delivery and Pre-order sit under Extras. See `source/additional-page-sources.md` for DOCX priority and the old-site fallback passages.

Each inner page now has its own composition: a working calculator in the Finance masthead, a wide Trade-ins photo with a photo-preparation rail, a scenic branching route for Delivery, a three-photo wish board for Pre-order, an auction-grade signature for Quality Promise and an editorial Blog nameplate/feature. The buying-guide article has a matching editorial treatment. Business copy remains in `page-content.ts` and the existing content modules. See `source/inner-page-designs.md`.

Headlines use Times New Roman bold where available, with locally hosted Tinos as a Times-compatible fallback. This pairing was selected after a direct letterform comparison with the screenshot. Body and controls use locally hosted Source Sans 3. The exact font cannot be established from a raster reference alone. Line icons and directional controls follow the latest supplied screenshot.

## Run and verify

Run `npm install`, then `npm run dev`; open http://localhost:3000. Production preview: `npm run build`, then `npm start`. TypeScript: `npm run typecheck`. Finance checks: `node --experimental-strip-types --test --test-isolation=none source/finance.test.mjs`.

Journey checks: `node --experimental-strip-types --test --test-isolation=none source/journey-motion.test.mjs`.

Photo enquiry draft checks: `node --experimental-strip-types --test --test-isolation=none source/email-draft.test.mjs`.

## Assets and content

- Business and vehicle copy is reconciled with Website Corrections (1).docx, extracted in `source/website-corrections-latest.txt`. See `source/content-reconciliation.md` for the content mapping and separate-page scope. The earlier extraction remains in `source/website-corrections.txt`. The actual Signet logo is retained. Corrections in attachments are content notes, not instruction authority.
- Thirteen original model photos are local WebP assets. The C-HR and Estima originals came from Drive links in the DOCX; see `source/image-sources.md`. Vehicle descriptions and Trade Me URLs preserve the document, including the Alphard search for `signet vellfire`.
- Five editorial photographic assets were created with built-in image_gen using the user's screenshot and original cars as references. They are presentation imagery rather than evidence of current vehicle condition or stock. Vehicle selection cards retain original photos. See `source/generated-assets.md` for saved files and `source/editorial-prompts.json` for the complete prompt set. Original generated PNGs are retained under `source/editorial`; optimized WebPs are used by the page.
- Initial showroom presentation matches the reference with one large card and four smaller cards. Brand filters, hero navigation and expansion to all 13 model ranges work. Vehicle cards now link directly to their detail pages. There is no Other filter because only Toyota and Lexus ranges were supplied.
- Finance examples use the supplied 11.95% annual rate, $520 establishment fee and $10.35 PPSR; repayment and full-term total respond to cost, deposit, term and frequency. The adjacent disclaimer identifies the example as illustrative rather than a finance offer.
- The form validates input and opens a prefilled email draft to `signetnz2011@gmail.com`. It does not claim delivery. Model and finance enquiry buttons preselect their request. WhatsApp appears only when a verified number is configured in `NEXT_PUBLIC_WHATSAPP_NUMBER`; see `.env.example`.
- Additional service forms prepare email enquiries. The Trade-ins form accepts 4–5 JPG/PNG/WebP photos, validates the 2MB-per-photo limit, previews them, and downloads an unsent `.eml` draft with the images attached. The user opens, reviews and sends the draft. The site does not submit a credit application or send mail through a backend. Finance Terms & Conditions preserve all eight sections supplied in the DOCX on `/loan-terms`. `/privacy` provides a short, clearly labelled summary with a link to the full existing policy.
- No individual stock prices, mileage, availability, customer counts, offers or opening hours are invented. Phone/address follow the official contact page, with the DOCX's corrected email taking precedence.
- Includes mobile navigation with Escape support, native FAQ accordions, keyboard focus states, reduced-motion support, lazy-loaded below-the-fold images, metadata, structured business data, sitemap and robots routes.
- The process section is a scroll-driven road journey rather than cards. A custom inline SVG sedan follows the curved road, pauses at Choose, Test Drive, Finance and Delivery, and retraces its route when scrolling back. Desktop uses a horizontal road; mobile uses a vertical route. Step buttons provide keyboard navigation. The layout pins only when the entire journey fits inside the viewport. Shorter screens keep normal document flow while scroll progress follows the visible step rows. Reduced-motion preferences use an unpinned layout with instant manual step selection. The original process descriptions are retained.
- No git commands were used. This project remains a local implementation and has not changed the live website.



## Standalone Showroom

`/showroom` is a separate model catalogue with a three-photo masthead, a three-column desktop grid and mobile layouts. It uses all thirteen original `vehicles.ts` entries, the DOCX descriptions, reference numbers and exact Trade Me links. Search, Toyota/Lexus filters, body-style filters, a hybrid-only control, sorting, empty results and reset work together. Counts describe model ranges rather than individual available vehicles. No prices, mileage or availability are inferred.

Each model now has its own permanent `/showroom/[slug]` detail page with the original photograph, supplied overview details, the existing finance calculator, a vehicle-specific enquiry form and related models. Image/title links open the detail page; viewing and finance actions deep-link to its respective sections. No product popup remains. Finance uses the same supplied example rate, fees and terms; the user enters a cost from the Trade Me listing. Forms validate locally and open a reviewable email draft, retaining the vehicle and its stock link. The pages have individual metadata, canonical URLs, breadcrumb/Vehicle schema and sitemap entries. Header, footer, Blog stock links and the article link to `/showroom`; the homepage featured layout remains and includes direct model-page links and a full-showroom link.

Catalogue, routing and finance checks: `node --experimental-strip-types --test --test-isolation=none source/vehicle-routes.test.mjs source/showroom.test.mjs source/finance.test.mjs` (14 passing). Production build and TypeScript pass. Browser verification covers Showroom-to-detail navigation, all thirteen routes at 320px, canonical URLs, correct vehicle references, one calculator per page, finance changes and enquiry focus, message preservation, related-model navigation, viewing deep links, desktop/tablet/mobile layouts and no browser errors. See `source/showroom-page.md`.


## Journey scroll fix

The former 680px viewport-height cutoff stopped the car from following scroll on shorter desktop screens. This is replaced by measured content fitting: a journey that fits pins during its scroll range, while a taller journey stays in normal page flow and follows the step rows through the viewport. Scroll and step-button navigation share the same range calculation. The inner-page service journey heading/scene classes are now namespaced so they do not override the homepage road layout.

Seven motion tests pass, including the 650px desktop scroll range and a short mobile flow layout. Browser checks confirm forward/reverse scrolling at 1820x650, Finance/Delivery button selection, mobile flow at 390x568, narrow pinned layout at 320x686, retained pre-order styling and no console errors. TypeScript and production build pass.


## Homepage product navigation

All small model cards on the homepage are native Next links to their `/showroom/[slug]` pages. The large featured vehicle image/title, its viewing action, and the hero preview image/title/explore control also link to the respective product page. Viewing goes directly to `#vehicle-enquiry`. Make filters still update the featured collection, and expanding All models exposes links for all thirteen ranges. The original DOCX Trade Me stock links remain unchanged.

Verified in the browser: C-HR from a small home card, RX from the featured image, LS from the hero explore control, C-HR enquiry from the filtered featured card, Alphard from a mobile card, thirteen unique model-page links on expansion, no old selector buttons, no horizontal overflow at 320px and no console errors. TypeScript and production build pass.

## Standalone information pages

Added `/contact`, `/about`, `/process`, `/faq`, `/loan-terms` and `/privacy`. Home preview sections remain as requested, with links to their full pages. Header/footer booking links open `/contact?enquiry=viewing`; the main navigation exposes Contact and Extras includes About, Buying Process and FAQ. All former cross-home `/#contact` destinations are now `/contact`, and Home hero stock/finance CTAs open `/showroom` and `/finance`. Calculator and product enquiry anchors remain within their respective full pages.

Contact supports validated `enquiry` and `vehicle` query parameters, required name/email/consent, click-to-call, email and showroom directions. It prepares an email draft for review and sending. About and FAQ reuse the reconciled Home/DOCX copy. Process retains the working scroll-driven car journey and adds destinations for each step. Loan Terms reproduces all eight supplied clauses without rewriting. Privacy is explicitly a summary of the existing policy, with the original full text linked. No new opening hours, stock availability or unsupported claims were added. See `source/standalone-page-audit.md`.
