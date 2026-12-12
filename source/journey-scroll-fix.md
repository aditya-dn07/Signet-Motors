# Homepage road journey repair

Observed issues:

- Both the component and CSS disabled scroll-driven movement below 680px viewport height. At 1820x650 the section was only 709px high, the car stayed at the selected position during PageDown, and the section was no longer pinned.
- Generic `.journey-heading` and `.journey-scene` selectors in the later inner-page stylesheet overrode the homepage composition. The service component now uses `.service-journey-heading` and `.service-journey-scene` (including its photo variants).

The homepage now measures its content and padding rather than using a fixed minimum viewport height. Fitting content uses the existing pinned scroll range. Taller content remains in normal flow, with the visible mobile step rows determining progress. Very short horizontal layouts use the section range. Scrolling and step buttons use `getJourneyScrollRange`, including inverse target positions. Reduced-motion users retain immediate manual selection without scroll animation. A ResizeObserver updates the layout when content dimensions change.

Verification: seven motion tests; TypeScript; production build; browser reproduction and fix at 1820x650; car movement from x150 to x646 after PageDown; Finance at x750 and Delivery at x1050 from step buttons; reverse scroll retraces the route; 390x568 flow mode scrolls from Choose to Delivery; 320x686 pins with content fitting and no horizontal overflow; Pre-order retains its sticky service scene; browser error logs are empty.
