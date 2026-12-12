# Showroom and permanent vehicle detail pages

The Showroom catalogue retains the approved cream, green and orange palette, serif typography, original vehicle photos and all thirteen supplied model ranges. Each model now has a separate `/showroom/[slug]` page. The product popup and its modal/tab implementation have been removed.

## Content and links

`vehicles.ts` is the source for model names, DOCX reference numbers, categories, descriptions and exact Trade Me destinations. The catalogue counts model ranges. No individual vehicle prices, odometer readings or live availability have been inferred. The Alphard's supplied `signet vellfire` search remains unchanged. Slugs are derived from the supplied names; for example Lexus GS/IS 350 uses `/showroom/lexus-gs-is-350`.

The Showroom image/title links open a permanent page. Book a Viewing links to that page's `#vehicle-enquiry`, and Finance estimate links to `#vehicle-finance`. Highlighted external model stock links remain intact. Individual pages include breadcrumbs, an original photograph, the supplied description, known make/body/powertrain/reference information, booking/stock/call actions, Signet assurances, finance, enquiry and related-model links. Only models with supplied hybrid information display a Hybrid powertrain field.

## Finance and enquiry

Each page has one existing finance calculator, using the same supplied example rate, fees, repayment formula and disclosure. The instruction asks users to enter the vehicle cost from its listing. The calculator's enquiry action selects Finance enquiry, retains the vehicle, scrolls to its form and focuses Name. Changing enquiry type preserves a custom message; default messages update with the selected type.

The form validates name, email and contact consent, then opens a reviewable email draft containing the selected vehicle/reference and exact Trade Me URL. There is no automatic sending or new backend. All content is available as a full page with native anchor navigation and reduced-motion support.

## SEO and routing

All thirteen detail pages are statically generated. Unknown slugs return notFound; slugs with punctuation are safe and unique. Pages have individual titles, descriptions, canonical URLs, Open Graph images, breadcrumb and Vehicle structured data. No Offers/price/availability markup is fabricated. The Showroom ItemList points to local detail pages, and the sitemap includes all thirteen routes. Parent navigation remains highlighted on child pages.

## Validation

Fourteen tests pass across model routing, combined catalogue filters, reference lookup, punctuation/multiword search, MPV searches, incompatible filters/reset, non-mutating sort, and finance calculation cases. TypeScript and production build pass, with 27 generated pages including the model routes.

Browser checks: Showroom image link opens `/showroom/lexus-rx`; zero product dialogs; canonical URL matches; all thirteen detail routes render at 320px with the correct model/reference, one calculator and no horizontal overflow; desktop 1448px product composition; selected tablet 1024px and mobile 390px layouts; 60-month weekly estimate $71.74; finance enquiry focuses Name and selects Finance enquiry with the correct model; a custom message survives enquiry-type changes; related navigation updates the form to the new model; the Aqua viewing action opens its own page at `#vehicle-enquiry` with reference 2656; native required-field validity is retained; browser error logs are clear. No email was sent.


Homepage integration: small cards now navigate to their own model pages rather than selecting another featured model. Featured image/title, vehicle-specific viewing, and hero preview image/title/explore links are connected to the same permanent routes. Brand filtering and expansion remain functional. Original stock destinations are unchanged.
