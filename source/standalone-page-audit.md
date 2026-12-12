# Standalone page audit

User decision: keep existing Home preview sections; open separate pages from navigation and related CTAs.

| Destination | Previous state | Completed route |
| --- | --- | --- |
| Contact | Home contact section | `/contact` |
| About | Home overview section | `/about` |
| Buying Process | Home road journey | `/process` |
| FAQ | Home accordion | `/faq` |
| Loan Terms | Section on Finance | `/loan-terms` |
| Privacy | External policy link | `/privacy` summary and full original policy link |

Already separate: Home, Showroom, 13 model detail pages, Finance, Trade-ins, Delivery, Pre-order, Quality Promise, Blog and the supplied buying-guide article.

Contactless, standalone Toyota/Lexus landing pages and Happy Customers were marked for deletion/replacement in the corrections document; they have not been reinstated.

## Content priority

- `Website Corrections (1).docx` takes precedence. About, contact, warranty, auction-grade and FAQ passages reuse the reconciled text in `site-information.ts` and Home. The process uses its original four descriptions.
- Loan Terms uses the unchanged eight sections in `app/loan-terms.json`, supplied by the DOCX. UDC provider text uses `page-content.ts`.
- Privacy fallback: <https://signetmotors.co.nz/privacy/>, checked 12 December 2026. New page explicitly summarises the existing policy in fewer than 200 words and links to its complete text. No new privacy policy or tracking behaviour is asserted.
- Contact address/phone and Google directions/hours links reuse the existing verified site data. The corrected DOCX email remains `signetnz2011@gmail.com`.

## Navigation and behaviour

- Contact appears in desktop/mobile primary navigation. About, Buying Process and FAQ are in Extras. All routes appear in the footer and sitemap.
- Header/footer booking links use `/contact?enquiry=viewing`. Home stock and calculator CTAs open full Showroom/Finance pages. Home previews link to About, Process, FAQ and Contact.
- Former cross-home `/#contact` and `/#showroom` links were replaced. Finance links to `/loan-terms`; forms link to `/privacy`.
- Same-page step markers, calculator-to-enquiry controls, product enquiry anchors, legal contents and Back to top retain appropriate in-page navigation.
- Contact query values are restricted to supported enquiry types and existing vehicles. Unknown values fall back safely. Changing a query updates the form defaults.
- Contact name, email and consent are required. Submission opens an unsent email draft for the visitor to review and send, matching the other forms.

## Verification

Production build/TypeScript passed. All 25 existing routing, catalogue, finance, journey and email-draft tests passed. Browser checks covered Home booking to Contact, enquiry preselection, required-field validation, desktop Extras navigation, About imagery, FAQ expansion, standalone journey step selection, all eight legal clauses, legal contents anchors, privacy source link, all six pages at 320px and tablet navigation at 1024px. One h1 per new page and no horizontal overflow were observed. Query-change preselection was corrected following browser verification.
