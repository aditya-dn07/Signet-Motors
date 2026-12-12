# DOCX content reconciliation

Source: `C:/Users/Aditya/Downloads/Website Corrections (1).docx`.
Extracted paragraphs: `website-corrections-latest.txt`. OOXML and relationships are retained alongside the extraction. The file has the same non-empty text as the earlier corrections document. There are no tracked deletions or active strike-through runs; the strike properties in the XML all have value `0`.

The document contains editing notes and alternative layouts as well as website copy. Notes such as “remove”, “replace” and “Option A/B” are interpreted as correction annotations, not displayed as customer-facing text. The current approved landing-page design and imagery are retained.

## Landing page

- Hero: Home of Quality Cars, with the corrected introductory paragraph.
- Showroom: Featured Vehicles heading and the document's selection introduction. All 13 model categories, descriptions and Trade Me destinations are verified against the source. The eight numeric vehicle references supplied with names now appear in the model headings, selector labels and enquiry options. Internal selection keys and general model stock URLs remain stable. Vehicle references are included in prepared email enquiries.
- About and assurances: Toyota/Lexus focus, 4.5 minimum auction grade, dealership warranty and the supplied preparation/support wording. The old 100-day warranty wording is absent.
- Finance: supplied introductory paragraph, NZ$15,000 default vehicle cost and the supplied example disclosure. The total payable remains calculated dynamically.
- Process: existing Choose, Test Drive, Finance and Delivery journey retained; the DOCX marks this section as satisfactory.
- FAQ: corrected Trade Me/viewing answer and supplied warranty/auction wording retained.
- Search CTA: restored the missing “Find the right Japanese car with Signet Motors” heading and the exact replacement paragraph from landing-page section 10.
- Contact: “Your new car with Signet Motors” heading and the supplied replacement paragraph. The form heading uses “Contact our team” to avoid repeating the section title. Correct email and all four supplied social destinations retained.
- Removed sections such as the separate outside-Auckland block and outdated Browse our stock section are absent. The search CTA includes a stock link, as required by its replacement paragraph.

## Scope

The landing-page reconciliation above is retained. Following the user's subsequent request, Finance, Trade-ins, Delivery, Pre-order, Quality Promise and Blog now have separate local routes, plus a buying-guide article. Missing sections use the old website while DOCX corrections take precedence; see `additional-page-sources.md`. Contactless and Brand pages remain absent as requested in the document. No live website has been modified. No prices, savings, current availability or reviews have been invented. The footer links to Google Maps for current opening hours because conflicting schedules appear on the old site.

## Verification

- A source comparison checks every model/reference, category, description and Trade Me URL against extracted DOCX paragraphs.
- Corrected search, contact, FAQ and warranty passages are checked for presence in both the document and page source.
- Outdated 100-day warranty, Say Hello, JAPANESE USED CARS and Thrusday wording is absent.
- Production build and browser checks cover the updated headings, enquiry selection and mobile wrapping.
