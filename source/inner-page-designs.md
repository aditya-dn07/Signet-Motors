# Individual inner-page layouts

The user's request is to bring the other pages up to the Home page's visual quality while giving them their own layouts. All compositions retain the approved light cream, green and orange palette, Times/Tinos display typography, Source Sans body type and original Signet logo.

- Finance: the working finance calculator is in the first screen, with a vehicle photo ribbon and a pale angled background. The enquiry action scrolls to and focuses the finance enquiry form. There is one calculator on the page.
- Trade-ins: a wide typographic header, large RX photo and three-part preparation rail explain the valuation requirements. The form introduction stays visible alongside the form on wide screens. The retained process uses open numbered columns.
- Delivery: a panoramic Harrier/landscape composition contains a schematic route from Auckland to the three example destinations already named in the document. This is a service illustration, not a geographic map or a carrier itinerary. The road trace follows scrolling in browsers with CSS view-timeline support; reduced-motion users see a static line. The process is a vertical numbered timeline and the quote form has a joined cost-introduction panel.
- Pre-order: a centered headline and an overlapping three-photo wish board show the C-HR with NX and Alphard examples. The primary C-HR image is the supplied DOCX image. The supporting vehicles are original supplied photos. The wish-list field labels, long enquiry form and open process layout preserve the supplied content.
- Quality Promise: a statement headline, large Harrier photo and a 4.5+ auction-grade signature lead into the quality factors and auction-grade table. The grade is labelled as an auction grade, not a customer rating.
- Blog: an editorial nameplate, ruled heading and overlapping feature-story panel replace the generic hero. The article keeps its existing source text and has a matching larger title, image treatment and contents rail.

No new generated images or marketing claims have been added. Captions and preparation labels use known vehicles and existing form fields. The DOCX and old-site fallback content priority remains unchanged. `page-mastheads.tsx` contains the page-specific compositions; `page-designs.css` contains styles scoped to these page elements and `.experience-*` containers. The Home page layout is not part of this stylesheet's scope.

Checked: one h1 per page, all in-page CTA destinations, calculator changes and enquiry focus, desktop visual composition at 1448px, responsive layouts at 390px and 320px, calculator/table/form overflow, selected 1024px tablet layouts and browser error logs. TypeScript and production build pass. Existing form, attachment and finance calculation implementations are retained.


## Body sections and Blog refinement

The screenshot-targeted sections now use `editorial-sections.css`. Trade-in and pre-order processes are open photographic spreads with a sticky vehicle dossier/wish list and four readable steps. IntersectionObserver updates the current marker and visual status as the reader scrolls. Delivery uses a schematic route illustration and landscape panorama with the same readable step text. The illustration is not a geographic map or a carrier itinerary. Animation transitions are disabled for reduced-motion preferences and all content remains available without client JavaScript.

Delivery's introduction now pairs the existing copy with the approved Alphard road image. The targeted pre-order section has a Lexus LS photographic spread, existing introductory paragraph as the lead, and three numbered editorial notes containing the remaining original paragraphs. The NZ import section pairs its retained text with a New Zealand landscape. Quality's service directory now pairs a dealership photograph with four linked services, purpose-specific icons and concise descriptions drawn from the existing DOCX/source material.

The Blog index presents the real buying guide as an editorial cover and links three chapters of that same guide. No additional posts or publication dates were invented. The article has a photo-led cover, live chapter navigation, an inline NX photograph, a finance link and an interactive seven-item checklist containing the original questions. The counter is local UI state and does not submit data.

Verified in the production preview at desktop 1448px and mobile 390px/320px: no horizontal overflow, one h1 per route, four process steps per service, chapter anchor navigation, checked state and 2/7 checklist count, scroll-driven delivery progress, and no browser console errors. TypeScript and production build pass. Forms, homepage, approved mastheads, typography and colour palette are retained.


## Blog journal art direction

The Blog index now has its own compact masthead, an overlapping typographic cover using the original Lexus RX image, an editorial reading seal, a three-part contents rail, an interactive chapter spread with layered original vehicle photographs, and a showroom image composition. `blog-journal.tsx`, `journal-chapters.tsx` and `blog-journal.css` own this page. This replaces the previous feature-row/index layout; the article and other page designs are unchanged.

The chapter control follows the vertical tabs pattern with selected state, labelled panels, Up/Down, Home/End and a single tab stop. Modified browser shortcuts are retained. Its chapter links open the existing guide sections. No new posts, publication dates or claims were created. The lower heading reuses the DOCX phrase “buy used cars online in NZ”.

Verified: chapter selection and corresponding photographs, keyboard focus/selection, article chapter link and seven-item checklist destination, one h1, desktop composition at 1448px and responsive overflow at 320px, 390px, 768px and 1024px. The layout stacks below 950px to preserve headline contrast. Reduced-motion preferences disable panel transitions. TypeScript and production build pass.
